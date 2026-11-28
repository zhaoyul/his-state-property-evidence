// @vitest-environment jsdom
/**
 * 界面流程对应的属性回归：把取证视频里的 P1/P3/P4/P6 固化进 vitest。
 * 真实源码未改；变异实现只用于验证属性确实具备发现缺陷的能力。
 */
import { describe, expect, it } from "vitest";
import fc from "fast-check";
import { createWorkflowState } from "../../stores/registration/workflow-state";
import { createRegistrationWorkspaceState } from "../../stores/registration/workspace";
import { checkSequence } from "../../ui2/model";
import { opArb, type Op } from "../../ui2/ops";

const focused = fc.array(
  fc.oneof(
    { weight: 1, arbitrary: fc.constant("403") },
    { weight: 1, arbitrary: fc.constant("staleWrite") },
    { weight: 8, arbitrary: opArb },
  ),
  { minLength: 3, maxLength: 10 },
);

describe("挂号工作台界面流程属性", () => {
  it("P4 真实实现：清理后旧引用写入永不回显", () => {
    fc.assert(
      fc.property(focused, (ops: Op[]) => checkSequence(ops, "real")),
      { numRuns: 200, seed: 20261131 },
    );
  });

  it("P4敏感性：同一属性在变异实现上必然失败并被缩小", () => {
    const result = fc.check(
      fc.property(focused, (ops: Op[]) => checkSequence(ops, "mutant")),
      { numRuns: 120, seed: 20261131 },
    );
    expect(result.failed).toBe(true);
    expect(result.numShrinks).toBeGreaterThan(0);
    expect((result.counterexample?.[0] as Op[]).length).toBeGreaterThan(0);
  });

  it("P3 任意字段写入序列：重复 field() 不覆盖已有值", () => {
    fc.assert(
      fc.property(
        fc.array(fc.tuple(fc.constantFrom("records.keyword", "ReceptionPage.department", "suspensions.scheduleId"), fc.string({ maxLength: 6 })), { maxLength: 8 }),
        writes => {
          const state = createWorkflowState(createRegistrationWorkspaceState());
          const first = new Map<string, string>();
          for (const [key, value] of writes) {
            state.field(key, value);
            if (!first.has(key)) first.set(key, value);
          }
          for (const [key, expected] of first) {
            expect(state.field(key, "__OVERWRITE__").value).toBe(expected);
          }
        },
      ),
      { numRuns: 100, seed: 20261132 },
    );
  });

  it("P6 跨视图 key 契约：同名共享 key 保留，其他前缀互不串", () => {
    fc.assert(
      fc.property(fc.string({ minLength: 1, maxLength: 6 }), scheduleId => {
        const workspace = createRegistrationWorkspaceState();
        const actual = createWorkflowState(workspace);
        actual.field("suspensions.scheduleId", "").value = scheduleId;
        actual.field("records.keyword", "张").value = "张";
        // 模拟排班停诊子页重挂载：新状态对象、同一 workspace。
        const substitution = createWorkflowState(workspace);
        expect(substitution.field("suspensions.scheduleId", "").value).toBe(scheduleId);
        expect(substitution.field("ReceptionPage.department", "").value).toBe("");
        expect(substitution.workspace.fields["records.keyword"]).toBe("张");
      }),
      { numRuns: 100, seed: 20261133 },
    );
  });
});
