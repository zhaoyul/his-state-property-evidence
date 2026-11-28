/**
 * 挂号号源业务模型（取证镜像，不属于 2026-11-28 的 State 抽取改动）。
 * 目的：把"号源不能超卖 / 停诊不可约 / 退号释放 / 重复预约幂等"这些 HIS
 * 团队日常语言中的业务规则，变成 fast-check 可驱动的属性。
 * 号源容量是取证数据；共享排班引用 suspensions.scheduleId 来自真实 State 源码。
 */
export type ScheduleId = "SCH-1" | "SCH-2";
export const SCHEDULE_IDS: readonly ScheduleId[] = ["SCH-1", "SCH-2"];
export const PATIENT_IDS: readonly string[] = [
  "P001", "P002", "P003", "P004", "P005", "P006", "P007", "P008", "P009", "P010",
];
export const CAPACITY: Record<ScheduleId, number> = { "SCH-1": 3, "SCH-2": 2 };

export type Slot = {
  id: ScheduleId;
  total: number;
  /** 已占用号源的就诊人编号，用集合语义保证幂等。 */
  booked: string[];
  suspended: boolean;
};

export type BookingState = {
  slots: Record<ScheduleId, Slot>;
  /** 最近一次业务操作的结果提示，界面直接回显。 */
  message: string;
  /** 最近一次操作的排班，与共享 suspensions.scheduleId 对齐。 */
  lastScheduleId: ScheduleId;
};

export type BookingOp =
  | readonly ["book", ScheduleId, string]
  | readonly ["cancel", ScheduleId, string]
  | readonly ["suspend", ScheduleId]
  | readonly ["unsuspend", ScheduleId];

export function createBookingState(): BookingState {
  return {
    slots: {
      "SCH-1": { id: "SCH-1", total: CAPACITY["SCH-1"], booked: [], suspended: false },
      "SCH-2": { id: "SCH-2", total: CAPACITY["SCH-2"], booked: [], suspended: false },
    },
    message: "尚未办理预约",
    lastScheduleId: "SCH-1",
  };
}

/** 纯函数：所有业务拒绝路径都不改变号源集合，只改变提示。 */
export function applyBookingOp(state: BookingState, op: BookingOp): BookingState {
  const kind = op[0];
  const id = op[1];
  const before = state.slots[id];
  const slot: Slot = { ...before, booked: [...before.booked] };
  let message: string;

  if (kind === "suspend") {
    slot.suspended = true;
    message = `${id} 已停诊，停止预约`;
  } else if (kind === "unsuspend") {
    slot.suspended = false;
    message = `${id} 已复诊，恢复预约`;
  } else if (kind === "book") {
    const patient = op[2];
    if (slot.suspended) {
      message = `${id} 已停诊，不能预约`;
    } else if (slot.booked.includes(patient)) {
      message = `${patient} 在本排班已有预约，不重复占号`;
    } else if (slot.booked.length >= slot.total) {
      message = `${id} 号源已满，不能预约`;
    } else {
      slot.booked = [...slot.booked, patient];
      message = `${patient} 预约成功，${id} 占用 1 个号源`;
    }
  } else {
    const patient = op[2];
    if (!slot.booked.includes(patient)) {
      message = `${patient} 在本排班无预约，无需退号`;
    } else {
      slot.booked = slot.booked.filter(p => p !== patient);
      message = `${patient} 退号成功，${id} 释放 1 个号源`;
    }
  }

  return {
    slots: { ...state.slots, [id]: slot },
    message,
    lastScheduleId: id,
  };
}

export const bookedCount = (slot: Slot): number => slot.booked.length;
export const remaining = (slot: Slot): number => Math.max(0, slot.total - bookedCount(slot));

export type SlotView = {
  id: ScheduleId;
  total: number;
  booked: number;
  remaining: number;
  suspended: boolean;
};

export function slotViews(state: BookingState): SlotView[] {
  return SCHEDULE_IDS.map(id => {
    const slot = state.slots[id];
    return {
      id,
      total: slot.total,
      booked: bookedCount(slot),
      remaining: remaining(slot),
      suspended: slot.suspended,
    };
  });
}

/** 面板上给人看的紧凑摘要，供 DOM 断言核对。 */
export function slotSummary(state: BookingState): string {
  return slotViews(state)
    .map(v => `${v.id} 已约 ${v.booked}/${v.total} 剩余 ${v.remaining}${v.suspended ? " 停诊" : ""}`)
    .join(" · ");
}

export const BOOKING_PROPERTIES = [
  "B1 号源不超卖：0 ≤ 已约 ≤ 总量",
  "B2 剩余号源守恒：剩余 = 总量 − 已约，且界面一致",
  "B3 同一患者同一排班重复预约幂等",
  "B4 停诊排班禁止预约，已约号源不变",
  "B5 退号释放号源，未约退号幂等",
  "B6 满号拒绝预约，且操作排班与共享引用一致",
] as const;

export type BookingCheck = { name: string; ok: boolean; detail: string };
export type BookingDom = {
  activeSchedule: string;
  slotText: string;
  message: string;
  /** 真实 State 字段 suspensions.scheduleId（排班实际/停诊子页共享）。 */
  sharedField: unknown;
  /** 排班面板对该共享字段的 DOM 回显。 */
  schedState: string;
};

/** 对一次业务操作前后做六条不变式断言，同时核对界面回显。 */
export function checkBooking(
  before: BookingState,
  after: BookingState,
  op: BookingOp,
  dom: BookingDom,
): BookingCheck[] {
  const kind = op[0];
  const id = op[1];
  const b = before.slots[id];
  const a = after.slots[id];
  const checks: BookingCheck[] = [];

  const notOversold = SCHEDULE_IDS.every(sid => {
    const s = after.slots[sid];
    return bookedCount(s) >= 0 && bookedCount(s) <= s.total;
  });
  checks.push({
    name: "B1",
    ok: notOversold,
    detail: slotViews(after).map(v => `${v.id}=${v.booked}/${v.total}`).join(" "),
  });

  const conserved = SCHEDULE_IDS.every(sid => remaining(after.slots[sid]) === after.slots[sid].total - bookedCount(after.slots[sid]));
  const domConsistent = dom.slotText.includes(slotSummary(after));
  checks.push({
    name: "B2",
    ok: conserved && domConsistent,
    detail: `State ${slotSummary(after)} / 界面 ${dom.slotText}`,
  });

  // 停诊优先于重复判断：与真实 reception.ts 的校验顺序一致。
  const duplicate = kind === "book" && !b.suspended && b.booked.includes(op[2]);
  checks.push({
    name: "B3",
    ok: !duplicate || (bookedCount(a) === bookedCount(b) && dom.message.includes("不重复占号")),
    detail: duplicate ? `${op[2]} 重复预约：已约 ${bookedCount(b)} → ${bookedCount(a)}` : "本步非重复预约",
  });

  const suspendedBook = kind === "book" && b.suspended;
  checks.push({
    name: "B4",
    ok: !suspendedBook || (bookedCount(a) === bookedCount(b) && dom.message.includes("停诊")),
    detail: suspendedBook ? `${id} 停诊预约：已约 ${bookedCount(b)} → ${bookedCount(a)}` : "本步非停诊预约",
  });

  let cancelOk = true;
  let cancelDetail = "本步非退号";
  if (kind === "cancel") {
    const had = b.booked.includes(op[2]);
    cancelOk = had
      ? bookedCount(a) === bookedCount(b) - 1 && dom.message.includes("释放")
      : bookedCount(a) === bookedCount(b);
    cancelDetail = `${op[2]} ${had ? "退号" : "未约退号"}：已约 ${bookedCount(b)} → ${bookedCount(a)}`;
  }
  checks.push({ name: "B5", ok: cancelOk, detail: cancelDetail });

  const fullBook = kind === "book" && !b.suspended && !b.booked.includes(op[2]) && bookedCount(b) >= b.total;
  const refConsistent = dom.activeSchedule === id
    && String(dom.sharedField ?? "") === id
    && dom.schedState.includes(`suspensions.scheduleId = ${id}`);
  checks.push({
    name: "B6",
    ok: (!fullBook || (bookedCount(a) === bookedCount(b) && dom.message.includes("号源已满"))) && refConsistent,
    detail: `共享键 suspensions.scheduleId：State=${String(dom.sharedField ?? "空")} 面板回显=${dom.activeSchedule} 操作=${id}${fullBook ? " · 满号预约" : ""}`,
  });

  return checks;
}
