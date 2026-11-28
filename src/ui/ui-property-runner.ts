import fc from "fast-check";

type UI = {
  setKeyword: (v: string) => void;
  setPageNo: (n: number) => void;
  selectRow: (id: string) => void;
  startPending: () => void;
  resolvePending: () => void;
  simulate403: () => void;
  switchIdentity: () => void;
  snapshot: () => {
    identity: string;
    keyword: string;
    pageNo: number;
    input: string;
    rows: string[];
    selected: string;
    pendingDialog: boolean;
    blocked: boolean;
    error: string;
    fields: Record<string, unknown>;
    activities: number;
    busy: boolean;
  };
};

type Step = {
  index: number;
  op: string;
  ok: boolean;
  detail: string;
  visible: string;
};

const opArb = fc.oneof(
  fc.tuple(fc.constant("keyword"), fc.constantFrom("", "张", "李", "王", "刘", "无")),
  fc.tuple(fc.constant("page"), fc.integer({ min: 1, max: 2 })),
  fc.tuple(fc.constant("select"), fc.constantFrom("P001", "P003", "P007")),
  fc.constant(["pending"]),
  fc.constant(["resolve"]),
  fc.constant(["403"]),
  fc.constant(["identity"]),
);

const wait = (ms: number) => new Promise(resolve => window.setTimeout(resolve, ms));

function ui(): UI {
  return (window as unknown as { __UI__: UI }).__UI__;
}

async function apply(op: readonly unknown[]): Promise<{ ok: boolean; detail: string; visible: string }> {
  const api = ui();
  const kind = op[0];
  const before = api.snapshot();

  if (kind === "keyword") {
    const value = String(op[1]);
    api.setKeyword(value);
    await wait(90);
    const after = ui().snapshot();
    const rowsOk = after.rows.every(row => !value || row.includes(value));
    return {
      ok: after.input === value && after.keyword === value && rowsOk,
      detail: `State records.keyword=${value || "空"} → 输入框=${after.input} / 可见 ${after.rows.length} 行`,
      visible: `筛选「${value || "全部"}」：${after.rows.length} 行`,
    };
  }
  if (kind === "page") {
    const value = Number(op[1]);
    api.setPageNo(value);
    await wait(90);
    const after = ui().snapshot();
    return {
      ok: after.pageNo === value && after.rows.length > 0,
      detail: `State records.pageNo=${value} → 第 ${after.pageNo} 页 / ${after.rows.length} 行`,
      visible: `翻到第 ${after.pageNo} 页`,
    };
  }
  if (kind === "select") {
    const id = String(op[1]);
    api.selectRow(id);
    await wait(90);
    const after = ui().snapshot();
    return {
      ok: after.selected.includes(id) && String(after.fields["records.selectedPatientId"]) === id,
      detail: `State selectedPatientId=${id} → ${after.selected}`,
      visible: after.selected,
    };
  }
  if (kind === "pending") {
    api.startPending();
    await wait(520);
    const after = ui().snapshot();
    return {
      ok: after.pendingDialog && after.blocked && after.activities === 1,
      detail: `办理未决 → 弹窗=${after.pendingDialog} / 页签锁定=${after.blocked}`,
      visible: "待确认弹窗出现，页签锁定",
    };
  }
  if (kind === "resolve") {
    api.resolvePending();
    await wait(90);
    const after = ui().snapshot();
    return {
      ok: !after.pendingDialog && (!after.blocked || !!after.error),
      detail: `查证完成 → 弹窗=${after.pendingDialog} / 权限锁=${!!after.error}`,
      visible: after.error ? "弹窗关闭，权限锁保留" : "弹窗关闭，页签恢复",
    };
  }
  if (kind === "403") {
    api.simulate403();
    await wait(180);
    const after = ui().snapshot();
    return {
      ok: after.error.includes("401/403") && after.keyword === "" && after.blocked,
      detail: `401/403 → 错误提示=${after.error.slice(0, 12)} / 旧筛选重置=${after.keyword === ""} / 权限锁=${after.blocked}`,
      visible: "权限失效提示出现，旧筛选清空",
    };
  }
  if (kind === "identity") {
    api.switchIdentity();
    await wait(180);
    const after = ui().snapshot();
    return {
      ok: after.identity !== before.identity && after.keyword === "" && after.pageNo === 1,
      detail: `身份 ${before.identity} → ${after.identity} → 新工作台筛选=${after.keyword || "空"} / 页码=${after.pageNo}`,
      visible: `身份切换为 ${after.identity}`,
    };
  }
  return { ok: false, detail: `未知操作 ${String(kind)}`, visible: "" };
}

export type UISummary = { total: number; passed: number; failed: number; seed: number };

export async function runUI(onStep: (step: Step) => void): Promise<UISummary> {
  const seed = 20261129;
  let index = 0, passed = 0, failed = 0;
  for (let sequence = 0; sequence < 8; sequence++) {
    const ops = fc.sample(fc.array(opArb, { minLength: 3, maxLength: 6 }), {
      seed: seed + sequence,
      numRuns: 1,
    })[0];
    for (const op of ops) {
      const result = await apply(op);
      result.ok ? passed++ : failed++;
      onStep({ index: index++, op: JSON.stringify(op), ...result });
      await wait(230);
    }
  }
  return { total: index, passed, failed, seed };
}
