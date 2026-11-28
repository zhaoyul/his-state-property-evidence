/**
 * HIS 号源业务属性回归（取证扩展，不属于 2026-11-28 的 State 抽取改动）。
 *
 * 业务语义锚点（快照源码）：
 * - domain/reception.ts:168-214  remaining<=0 → 号源已满；停诊/时段结束等硬阻断
 * - scheduling/domain/domain.ts:377-399  scheduleRemaining / allocatedRemaining / windowRemaining
 * - scheduling/domain/segment-quotas.ts:20-24  segmentRemaining
 * - tests/fixtures/mock.ts:653-666  同 patientId + scheduleId 重复办理拒绝
 * - tests/fixtures/mock.ts:753-773,800-818  成功后 used/channelUsed +1；退号 -1（结束后转未回补）
 * - APIdoc/registration/scheduling.md:13,100  并发约束由服务端批准规则保证
 *
 * 容量数字是取证数据；真实生产前端只读服务端返回的库存事实。
 */
import { describe, expect, it } from "vitest";
import fc from "fast-check";
import {
  applyBookingOp,
  bookedCount,
  CAPACITY,
  createBookingState,
  PATIENT_IDS,
  remaining,
  SCHEDULE_IDS,
  slotSummary,
  type BookingOp,
  type BookingState,
} from "../../ui2/booking";
import { bookingOpArb, bookingSeqArb } from "../../ui2/booking-ops";

function runAll(ops: readonly BookingOp[], apply = applyBookingOp): BookingState {
  return ops.reduce((state, op) => apply(state, op), createBookingState());
}

describe("HIS 号源业务属性", () => {
  it("B1/B2 任意操作序列：号源不超卖，剩余 = 总量 − 已约", () => {
    fc.assert(
      fc.property(bookingSeqArb, ops => {
        const state = runAll(ops);
        for (const id of SCHEDULE_IDS) {
          const slot = state.slots[id];
          expect(bookedCount(slot)).toBeGreaterThanOrEqual(0);
          expect(bookedCount(slot)).toBeLessThanOrEqual(slot.total);
          expect(remaining(slot)).toBe(slot.total - bookedCount(slot));
          expect(new Set(slot.booked).size).toBe(slot.booked.length);
        }
      }),
      { numRuns: 200, seed: 20261139 },
    );
  });

  it("B3 同一患者同一排班至多一个有效预约（重复办理被拒绝）", () => {
    fc.assert(
      fc.property(
        fc.constantFrom(...SCHEDULE_IDS),
        fc.constantFrom(...PATIENT_IDS),
        (id, patient) => {
          const first = applyBookingOp(createBookingState(), ["book", id, patient]);
          const again = applyBookingOp(first, ["book", id, patient]);
          expect(bookedCount(again.slots[id])).toBe(bookedCount(first.slots[id]));
          expect(again.message).toContain("不重复占号");
          expect(again.slots[id].booked.filter(p => p === patient)).toHaveLength(1);
        },
      ),
      { numRuns: 100, seed: 20261140 },
    );
  });

  it("B4 停诊是新增预约的硬阻断，且复诊后恢复", () => {
    fc.assert(
      fc.property(fc.constantFrom(...SCHEDULE_IDS), fc.constantFrom(...PATIENT_IDS), (id, patient) => {
        const stopped = applyBookingOp(createBookingState(), ["suspend", id]);
        const blocked = applyBookingOp(stopped, ["book", id, patient]);
        expect(bookedCount(blocked.slots[id])).toBe(0);
        expect(blocked.message).toContain("停诊");
        const resumed = applyBookingOp(blocked, ["unsuspend", id]);
        const booked = applyBookingOp(resumed, ["book", id, patient]);
        expect(bookedCount(booked.slots[id])).toBe(1);
      }),
      { numRuns: 100, seed: 20261141 },
    );
  });

  it("B5 退号释放号源；未约退号幂等", () => {
    fc.assert(
      fc.property(fc.constantFrom(...SCHEDULE_IDS), fc.constantFrom(...PATIENT_IDS), (id, patient) => {
        const booked = applyBookingOp(createBookingState(), ["book", id, patient]);
        const canceled = applyBookingOp(booked, ["cancel", id, patient]);
        expect(bookedCount(canceled.slots[id])).toBe(0);
        expect(canceled.message).toContain("释放");
        expect(remaining(canceled.slots[id])).toBe(CAPACITY[id]);
        const again = applyBookingOp(canceled, ["cancel", id, patient]);
        expect(bookedCount(again.slots[id])).toBe(0);
        expect(again.message).toContain("无需退号");
      }),
      { numRuns: 100, seed: 20261142 },
    );
  });

  it("B6 满号拒绝预约，界面摘要与库存一致", () => {
    for (const id of SCHEDULE_IDS) {
      let state = createBookingState();
      for (let i = 0; i < CAPACITY[id]; i++) {
        state = applyBookingOp(state, ["book", id, PATIENT_IDS[i]]);
      }
      const full = state;
      expect(bookedCount(full.slots[id])).toBe(CAPACITY[id]);
      const extra = applyBookingOp(full, ["book", id, "P010"]);
      expect(bookedCount(extra.slots[id])).toBe(CAPACITY[id]);
      expect(extra.message).toContain("号源已满");
      expect(extra.message).toContain(id);
      expect(slotSummary(extra)).toContain(`${id} 已约 ${CAPACITY[id]}/${CAPACITY[id]} 剩余 0`);
    }
  });

  it("敏感性对照：去掉重复预约校验的缺陷实现必然被属性撞出反例并缩小", () => {
    const mutant = (state: BookingState, op: BookingOp): BookingState => {
      if (op[0] !== "book") return applyBookingOp(state, op);
      const id = op[1];
      // 缺陷：跳过"同患者同排班已有预约"校验，直接再占一个号。
      const base = applyBookingOp(state, ["unsuspend", id]);
      return {
        ...base,
        slots: {
          ...base.slots,
          [id]: { ...base.slots[id], booked: [...base.slots[id].booked, op[2]] },
        },
        message: `${op[2]} 预约成功（缺陷实现）`,
      };
    };
    const property = fc.property(bookingOpArb, op => {
      // 若抽到 SCH-1 预约，先用同一患者占位，使缺陷实现必然重复占号。
      const seeded = op[0] === "book" && op[1] === "SCH-1" ? op[2] : "P001";
      const state = applyBookingOp(createBookingState(), ["book", "SCH-1", seeded]);
      const after = mutant(state, op);
      for (const id of SCHEDULE_IDS) {
        const s = after.slots[id];
        expect(new Set(s.booked).size).toBe(s.booked.length);
      }
    });
    const result = fc.check(property, { numRuns: 40, seed: 20261143 });
    expect(result.failed).toBe(true);
    const ce = result.counterexample?.[0] as BookingOp | undefined;
    expect(ce).toBeDefined();
    expect(ce![0]).toBe("book");
    expect(ce![1]).toBe("SCH-1");
    const seeded = String(ce![2]);
    const replay = mutant(applyBookingOp(createBookingState(), ["book", "SCH-1", seeded]), ce!);
    expect(replay.slots["SCH-1"].booked.filter(p => p === seeded).length).toBeGreaterThan(1);
  });
});
