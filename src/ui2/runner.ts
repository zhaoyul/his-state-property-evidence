import fc from "fast-check";
import { PATIENTS, type Impl, type Snapshot } from "./App";
import { argOf, kindOf, label, opArb, seqArb, type Op } from "./ops";
import { checkSequence } from "./model";
import { labelStyle, styleSeqArb, type StyleOp } from "./style-ops";
import { BOOKING_PROPERTIES, SCHEDULE_IDS, checkBooking, type BookingOp } from "./booking";
import { bookingSeqArb, labelBooking } from "./booking-ops";
import { FLOW_STEPS, type FlowAction, type FlowStepDef } from "./flow";

type Api = {
  setKeyword(v: string): void;
  setPage(n: number): void;
  select(id: string): void;
  setView(v: string): void;
  setSubtab(v: string): void;
  setDepartment(v: string): void;
  setSchedule(id: string): void;
  trigger403(): void;
  switchIdentity(): void;
  getFieldRef(key: string): { value: unknown };
  canLeave(): Promise<boolean>;
  snapshot(): Snapshot;
  setStylePreference(key: string, value: unknown): unknown;
  pickSchedule(id: string): void;
  applyBookingOp(op: BookingOp): unknown;
  setImpl(impl: Impl): void;
};
const api = () => (window as unknown as { __UI2__: Api }).__UI2__;
const wait = (ms: number) => new Promise(resolve => window.setTimeout(resolve, ms));

export type Check = { name: string; ok: boolean; detail: string };
export type Step = {
  index: number;
  op: string;
  checks: Check[];
  ok: boolean;
  keyword: string;
  fields: Record<string, unknown>;
};
export type NormalSummary = {
  total: number; passed: number; failed: number; seed: number; properties: string[];
};
export type StyleSummary = NormalSummary;
export type BookingSummary = NormalSummary;
export type ShrinkReport = {
  failed: boolean;
  numRuns: number;
  numShrinks: number;
  counterexample: Op[];
  path: string;
};
export type ReplayReport = {
  impl: Impl;
  keyword: string;
  ok: boolean;
};

const PROPERTIES = [
  "P1 State 字段 ↔ DOM 控件恒等",
  "P2 表格行 = State 筛选分页结果",
  "P3 重进视图不覆盖已有字段值",
  "P4 清理后旧引用写入不回显",
  "P5 权限锁定时按钮禁用且可离开",
  "P6 跨视图 key 契约与前缀隔离",
];

const STYLE_PROPERTIES = [
  "S1 CSS token 与主题偏好一致",
  "S2 一处 token 变化，三块面板全局联动",
  "S3 visualStyle 驱动 html.dark / theme-dark-sidebar",
  "S4 字号偏好驱动控件实际字号",
  "S5 侧栏折叠驱动宽度与标签可见性",
  "S6 样式属性不改变业务 State",
];

function computedVar(name: string, property: "background-color" | "color"): string {
  const probe = document.createElement("div");
  if (property === "background-color") probe.style.backgroundColor = `var(${name})`;
  else probe.style.color = `var(${name})`;
  document.body.appendChild(probe);
  const value = property === "background-color"
    ? getComputedStyle(probe).backgroundColor
    : getComputedStyle(probe).color;
  probe.remove();
  return value;
}

function apply(op: Op, staleRef?: { value: unknown }) {
  const kind = kindOf(op);
  const arg = argOf(op);
  const a = api();
  if (kind === "keyword") a.setKeyword(String(arg));
  else if (kind === "page") a.setPage(Number(arg));
  else if (kind === "select") a.select(String(arg));
  else if (kind === "view") a.setView(String(arg));
  else if (kind === "subtab") a.setSubtab(String(arg));
  else if (kind === "department") a.setDepartment(String(arg));
  else if (kind === "schedule") a.setSchedule(String(arg));
  else if (kind === "403") a.trigger403();
  else if (kind === "identity") a.switchIdentity();
  else if (kind === "pending") {
    const btn = document.querySelector<HTMLButtonElement>("#act-pending");
    btn?.click();
  } else if (kind === "resolve") {
    const dialog = document.querySelector<HTMLButtonElement>("#pending-dialog .btn");
    dialog?.click();
  } else if (kind === "staleWrite") {
    (staleRef ?? a.getFieldRef("records.keyword")).value = "LATE-WRITE";
  }
}

async function evaluate(snap: Snapshot, before: Snapshot, kind: string, authCleared: boolean, staleInvalid: boolean): Promise<Check[]> {
  const fields = snap.fields;
  const dom = snap.dom;
  const checks: Check[] = [];

  const keyword = String(fields["records.keyword"] ?? "");
  const pageNo = Math.max(1, Number(fields["records.pageNo"] ?? 1));
  const p1 =
    snap.view !== "records" || (dom.keyword === keyword && dom.pager.includes(`第 ${pageNo} 页`));
  const p1b = snap.view !== "reception" || dom.department === String(fields["ReceptionPage.department"] ?? "");
  const p1c = snap.view !== "scheduling" || dom.schedState.includes(String(fields["suspensions.scheduleId"] ?? ""));
  checks.push({
    name: "P1",
    ok: p1 && p1b && p1c,
    detail: `State keyword=${keyword} / DOM=${dom.keyword}；部门=${String(fields["ReceptionPage.department"] ?? "")} / ${dom.department}`,
  });

  let p2 = true;
  let p2Detail = "非记录视图";
  if (snap.view === "records") {
    const filtered = keyword ? PATIENTS.filter(row => row.name.includes(keyword)) : PATIENTS;
    const start = (pageNo - 1) * 5;
    const expected = filtered.slice(start, start + 5).map(row =>
      `${row.id}${row.name}${row.gender}${row.age}${row.dept}${row.doctor}${row.type}${row.status}${row.time}`,
    );
    p2 = JSON.stringify(dom.rows) === JSON.stringify(expected);
    p2Detail = `期望 ${expected.length} 行 / 实际 ${dom.rows.length} 行`;
  }
  checks.push({ name: "P2", ok: p2, detail: p2Detail });

  let p3 = true;
  if (kind === "view" && !authCleared) {
    for (const [key, value] of Object.entries(before.fields)) {
      if (Object.hasOwn(fields, key) && fields[key] !== value) {
        p3 = false;
        checks.push({ name: "P3", ok: false, detail: `${key} 被默认值覆盖` });
        break;
      }
    }
  }
  if (p3) checks.push({ name: "P3", ok: true, detail: kind === "view" ? "视图切换保留已有字段值" : "本步不涉及视图重进" });

  const hasLateWrite = Object.values(fields).includes("LATE-WRITE");
  const resetOk = !authCleared || (snap.view !== "records" || (keyword === "" && pageNo === 1));
  checks.push({
    name: "P4",
    ok: !(hasLateWrite && staleInvalid) && resetOk,
    detail: hasLateWrite && staleInvalid ? "旧引用把值写回了当前状态" : authCleared ? "清理后字段回到默认值" : "本步为当前有效写入",
  });

  let p5 = true;
  let p5Detail = "无权限锁";
  if (dom.error) {
    const canLeave = await api().canLeave();
    p5 = dom.actionDisabled && dom.keywordDisabled && canLeave;
    p5Detail = `按钮禁用=${dom.actionDisabled} 输入框禁用=${dom.keywordDisabled} 可离开=${canLeave}`;
  }
  checks.push({ name: "P5", ok: p5, detail: p5Detail });

  let p6 = true;
  let p6Detail = "本步不涉及跨视图契约";
  if (kind === "subtab" && before.view === "scheduling" && snap.view === "scheduling") {
    p6 = fields["suspensions.scheduleId"] === before.fields["suspensions.scheduleId"];
    p6Detail = `suspensions.scheduleId=${String(fields["suspensions.scheduleId"] ?? "空")}（跨子页保持）`;
  } else if (kind === "keyword") {
    p6 = fields["ReceptionPage.department"] === before.fields["ReceptionPage.department"];
    p6Detail = `records.keyword 未影响 ReceptionPage.department`;
  }
  checks.push({ name: "P6", ok: p6, detail: p6Detail });
  return checks;
}

export async function runNormal(onStep: (step: Step) => void): Promise<NormalSummary> {
  const seed = 20261130;
  const ops = fc.sample(seqArb, { seed, numRuns: 30 }).flat() as Op[];
  const initialStaleRef = api().getFieldRef("records.keyword");
  let passed = 0, failed = 0, staleInvalid = false;
  for (let index = 0; index < ops.length; index++) {
    const op = ops[index];
    const kind = kindOf(op);
    const before = api().snapshot();
    apply(op, initialStaleRef);
    await wait(120);
    const snap = api().snapshot();
    const authCleared = kind === "403" || kind === "identity";
    if (authCleared) staleInvalid = true;
    if (kind === "keyword") staleInvalid = false;
    const checks = await evaluate(snap, before, kind, authCleared, staleInvalid);
    const ok = checks.every(c => c.ok);
    ok ? passed++ : failed++;
    onStep({ index, op: label(op), checks, ok, keyword: String(snap.fields["records.keyword"] ?? ""), fields: snap.fields });
  }
  return { total: ops.length, passed, failed, seed, properties: PROPERTIES };
}

export async function runMutant(onEvent: (event: unknown) => void): Promise<{
  shrink: ShrinkReport; mutant: ReplayReport; real: ReplayReport;
}> {
  const focused = fc.array(
    fc.oneof(
      { weight: 1, arbitrary: fc.constant("403") },
      { weight: 1, arbitrary: fc.constant("staleWrite") },
      { weight: 8, arbitrary: opArb },
    ),
    { minLength: 3, maxLength: 10 },
  );
  const result = fc.check(
    fc.property(focused, (ops: Op[]) => checkSequence(ops, "mutant")),
    { numRuns: 120, seed: 20261131 },
  );
  const counterexample = (result.counterexample?.[0] as Op[] | undefined) ?? [];
  const shrink: ShrinkReport = {
    failed: result.failed,
    numRuns: result.numRuns,
    numShrinks: result.numShrinks,
    counterexample,
    path: result.counterexamplePath ?? "",
  };
  onEvent({ phase: "shrink", ...shrink });

  async function replay(impl: Impl): Promise<ReplayReport> {
    api().setImpl(impl);
    await wait(260);
    api().switchIdentity();
    await wait(220);
    api().setView("records");
    await wait(220);
    const staleRef = api().getFieldRef("records.keyword");
    for (const op of counterexample) {
      apply(op, staleRef);
      await wait(620);
    }
    const snap = api().snapshot();
    return {
      impl,
      keyword: snap.dom.keyword,
      ok: snap.fields["records.keyword"] !== "LATE-WRITE" && snap.dom.keyword !== "LATE-WRITE",
    };
  }

  const mutant = await replay("mutant");
  onEvent({ phase: "replay", ...mutant });
  const real = await replay("real");
  onEvent({ phase: "replay", ...real });
  return { shrink, mutant, real };
}

function evaluateStyle(before: Snapshot, snap: Snapshot, op: StyleOp): Check[] {
  const p = snap.style.preferences;
  const t = snap.style.tokens;
  const c = snap.style.computed;
  const checks: Check[] = [];

  checks.push({
    name: "S1",
    ok: c.rootPrimary.toLowerCase() === p.primaryColor.toLowerCase() && c.rootFontSize === `${p.fontSize}px`,
    detail: `--el-color-primary=${c.rootPrimary}/${p.primaryColor} · --his-font-size-body=${c.rootFontSize}`,
  });

  const panelExpected = computedVar("--el-bg-color", "background-color");
  const pageExpected = computedVar("--el-bg-color-page", "background-color");
  const textExpected = computedVar("--el-text-color-primary", "color");
  checks.push({
    name: "S2",
    ok: c.panelBg === panelExpected && c.pageBg === pageExpected && c.panelText === textExpected,
    detail: `面板=${c.panelBg} 页面=${c.pageBg} 文字=${c.panelText}（均来自同名 token）`,
  });

  const wantDark = p.visualStyle === "dark";
  const wantDarkSidebar = p.visualStyle === "dark-sidebar";
  checks.push({
    name: "S3",
    ok: c.htmlClasses.includes("dark") === wantDark && c.htmlClasses.includes("theme-dark-sidebar") === wantDarkSidebar,
    detail: `html classes=[${c.htmlClasses.join(",")}] · visualStyle=${p.visualStyle}`,
  });

  checks.push({
    name: "S4",
    ok: c.cellFontSize === `${p.fontSize}px`,
    detail: `表格单元格实际字号=${c.cellFontSize} · 偏好=${p.fontSize}px`,
  });

  checks.push({
    name: "S5",
    ok: c.sidebarWidth === t["--his-sidebar-width"] && c.navLabelVisible === !p.sidebarCollapsed,
    detail: `侧栏宽=${c.sidebarWidth} 标签可见=${c.navLabelVisible} · 折叠=${p.sidebarCollapsed}`,
  });

  const businessUnchanged = JSON.stringify(before.fields) === JSON.stringify(snap.fields)
    && before.view === snap.view && before.subtab === snap.subtab;
  checks.push({
    name: "S6",
    ok: businessUnchanged,
    detail: businessUnchanged ? "样式操作未触碰业务字段/视图" : "样式操作改变了业务 State",
  });

  return checks;
}

export async function runStyle(onStep: (step: Step) => void): Promise<StyleSummary> {
  const seed = 20261134;
  const ops = fc.sample(styleSeqArb, { seed, numRuns: 6 }).flat() as StyleOp[];
  let passed = 0, failed = 0;
  for (let index = 0; index < ops.length; index++) {
    const op = ops[index];
    const before = api().snapshot();
    api().setStylePreference(op[0], op[1]);
    await wait(420);
    const snap = api().snapshot();
    const checks = evaluateStyle(before, snap, op);
    const ok = checks.every(c => c.ok);
    ok ? passed++ : failed++;
    onStep({
      index,
      op: labelStyle(op),
      checks,
      ok,
      keyword: String(snap.fields["records.keyword"] ?? ""),
      fields: snap.style.tokens,
    });
  }
  return { total: ops.length, passed, failed, seed, properties: STYLE_PROPERTIES };
}

export async function runBooking(onStep: (step: Step) => void): Promise<BookingSummary> {
  const seed = 20261138;
  const ops = fc.sample(bookingSeqArb, { seed, numRuns: 6 }).flat() as BookingOp[];
  let passed = 0, failed = 0;
  for (let index = 0; index < ops.length; index++) {
    const op = ops[index];
    const before = api().snapshot();
    api().applyBookingOp(op);
    await wait(420);
    const snap = api().snapshot();
    const checks = checkBooking(before.booking, snap.booking, op, {
      activeSchedule: snap.dom.slotActive,
      slotText: snap.dom.slotText,
      message: snap.dom.slotMsg,
      sharedField: snap.fields["suspensions.scheduleId"],
      schedState: snap.dom.schedState,
    });
    const ok = checks.every(c => c.ok);
    ok ? passed++ : failed++;
    onStep({
      index,
      op: labelBooking(op),
      checks,
      ok,
      keyword: snap.dom.slotMsg,
      fields: { ...snap.booking.slots },
    });
  }
  return { total: ops.length, passed, failed, seed, properties: [...BOOKING_PROPERTIES] };
}

export type FlowStepEvent = {
  index: number;
  id: string;
  title: string;
  business: string;
  /** 讲解用的预期数据变化。 */
  data: string[];
  /** 本步真正发生的 before → after 差异，从 snapshot 自动计算。 */
  changes: string[];
  ui: string[];
  source: string;
  actions: string[];
  ok: boolean;
};
export type FlowSummary = {
  total: number;
  passed: number;
  failed: number;
  steps: FlowStepEvent[];
};

function labelFlowAction(action: FlowAction): string {
  if (action.kind === "setKeyword") return `检索「${action.value}」`;
  if (action.kind === "select") return `选中 ${action.id}`;
  if (action.kind === "setDepartment") return `科室 → ${action.value}`;
  if (action.kind === "pickSchedule") return `接诊排班 → ${action.id}`;
  return labelBooking(action.op);
}

function flowDiff(before: Snapshot, after: Snapshot): string[] {
  const changes: string[] = [];
  const keys = new Set([...Object.keys(before.fields), ...Object.keys(after.fields)]);
  for (const key of [...keys].sort()) {
    const b = JSON.stringify(before.fields[key]);
    const a = JSON.stringify(after.fields[key]);
    if (b !== a) changes.push(`${key}: ${b} → ${a}`);
  }
  const reception = (s: Snapshot) => s.reception ? `${s.reception.scheduleId}/${s.reception.bookingId}` : "无";
  if (reception(before) !== reception(after)) changes.push(`reception: ${reception(before)} → ${reception(after)}`);
  for (const id of SCHEDULE_IDS) {
    const b = before.booking.slots[id];
    const a = after.booking.slots[id];
    if (b.booked.length !== a.booked.length || b.suspended !== a.suspended) {
      changes.push(`${id}: 已约 ${b.booked.length}/${b.total} → ${a.booked.length}/${a.total}，余 ${Math.max(0, b.total - b.booked.length)} → ${Math.max(0, a.total - a.booked.length)}${a.suspended ? "，停诊" : ""}`);
    }
  }
  if (before.booking.message !== after.booking.message) {
    changes.push(`业务回显: ${before.booking.message} → ${after.booking.message}`);
  }
  return changes;
}

function applyFlowAction(action: FlowAction): void {
  if (action.kind === "setKeyword") api().setKeyword(action.value);
  else if (action.kind === "select") api().select(action.id);
  else if (action.kind === "setDepartment") api().setDepartment(action.value);
  else if (action.kind === "pickSchedule") api().pickSchedule(action.id);
  else api().applyBookingOp(action.op);
}

/** 视频第 1 章：一条完整挂号流程，逐步展示 State 数据变化与界面联动。 */
export async function runBusinessFlow(onStep: (step: FlowStepEvent) => void): Promise<FlowSummary> {
  let passed = 0, failed = 0;
  const steps: FlowStepEvent[] = [];
  for (let index = 0; index < FLOW_STEPS.length; index++) {
    const def: FlowStepDef = FLOW_STEPS[index];
    const before = api().snapshot();
    for (const action of def.actions) applyFlowAction(action);
    await wait(7600);
    const snap = api().snapshot();
    const changes = flowDiff(before, snap);
    const ok = changes.length > 0
      && (!def.expectMessage || snap.booking.message.includes(def.expectMessage));
    if (ok) passed++; else failed++;
    const event: FlowStepEvent = {
      index,
      id: def.id,
      title: def.title,
      business: def.business,
      data: [...def.data],
      changes,
      ui: [...def.ui],
      source: def.source,
      actions: def.actions.map(labelFlowAction),
      ok,
    };
    steps.push(event);
    onStep(event);
  }
  return { total: steps.length, passed, failed, steps };
}
