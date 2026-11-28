// @vitest-environment jsdom
/**
 * 属性驱动回归：挂号工作台 State 抽取改动（2026-11-28）。
 * 用 fast-check 生成随机操作序列，断言状态隔离、生命周期与迟到写入失效。
 * 依赖：fast-check（需加入真实工作区的 devDependencies）。
 */
import { describe, expect, it } from "vitest";
import fc from "fast-check";
import { createApp, h, ref } from "vue";
import { createPinia } from "pinia";
import {
  createWorkflowState,
  workflowStateKey,
  useWorkflowBlocker,
  useWorkflowLeaveGuard,
} from "../../stores/registration/workflow-state";
import {
  createRegistrationWorkspaceState,
  useRegistrationWorkspaceStore,
} from "../../stores/registration/workspace";

const keyArb = fc.constantFrom(
  "records.keyword",
  "records.pageNo",
  "ReceptionPage.department",
  "scheduling/Actual.view",
);
const valueArb = fc.oneof(
  fc.string({ maxLength: 8 }),
  fc.integer({ min: 1, max: 99 }),
  fc.boolean(),
);
const writesArb = fc.array(fc.tuple(keyArb, valueArb), {
  minLength: 1,
  maxLength: 10,
});
const idsArb = fc.array(fc.string({ minLength: 1, maxLength: 4 }), {
  minLength: 1,
  maxLength: 4,
});
const flagsArb = fc.tuple(fc.boolean(), fc.boolean());
const params = { numRuns: 40, seed: 20261128 } as const;

describe("挂号工作台 State 属性测试", () => {
  it("字段首值语义、实例隔离、clear 后迟到写入无效", () => {
    fc.assert(
      fc.property(writesArb, writes => {
        const a = createWorkflowState(createRegistrationWorkspaceState());
        const b = createWorkflowState(createRegistrationWorkspaceState());
        const refs: Array<{ value: unknown }> = [];
        const lastWrites = new Map<string, unknown>();
        for (const [key, value] of writes) {
          const current = a.field(key, value);
          current.value = value;
          refs.push(current);
          lastWrites.set(key, value);
          expect(b.workspace.fields).toEqual({});
        }
        for (const [key, expected] of lastWrites) {
          expect(a.workspace.fields[key]).toBe(expected);
          expect(a.field(key, "__OVERWRITE__").value).toBe(expected);
        }
        a.clear();
        refs.forEach(ref => { ref.value = "LATE-WRITE"; });
        expect(a.workspace.fields).toEqual({});
        expect(a.workspace.reception).toBeNull();
        expect(a.workspace.activities).toEqual({});
      }),
      params,
    );
  });

  it("阻断器与离页守卫随组件注册和卸载，权限失效时允许离开", async () => {
    await fc.assert(
      fc.asyncProperty(flagsArb, async ([blockerOn, guardAllow]) => {
        const state = createWorkflowState();
        const busy = ref(blockerOn);
        const allow = ref(guardAllow);
        let guardCalls = 0;
        const root = document.createElement("div");
        document.body.append(root);
        const app = createApp({
          setup() {
            useWorkflowBlocker(() => busy.value);
            useWorkflowLeaveGuard(() => {
              guardCalls++;
              return allow.value;
            });
            return () => h("div");
          },
        });
        app.provide(workflowStateKey, state);
        app.mount(root);
        state.blocked.value = false;
        expect(await state.canLeave()).toBe(blockerOn ? false : guardAllow);
        expect(state.blockers.size).toBe(1);
        expect(state.leaveGuards.size).toBe(1);
        app.unmount();
        root.remove();
        expect(state.blockers.size).toBe(0);
        expect(state.leaveGuards.size).toBe(0);
        busy.value = true;
        expect(await state.canLeave()).toBe(true);
        state.blocked.value = true;
        expect(state.isBlocked()).toBe(true);
        expect(await state.canLeave()).toBe(true);
        expect(guardCalls).toBe(blockerOn ? 0 : 1);
      }),
      params,
    );
  });

  it("Pinia 工作台 open / close 按身份隔离", () => {
    fc.assert(
      fc.property(idsArb, ids => {
        const store = useRegistrationWorkspaceStore(createPinia());
        const states = ids.map(id => createWorkflowState(store.open(id)));
        states.forEach((state, index) => {
          state.field("records.keyword", `筛选-${index}`).value = `筛选-${index}`;
        });
        states.forEach((state, index) => {
          expect(state.workspace.fields["records.keyword"]).toBe(`筛选-${index}`);
        });
        store.close(ids[0]);
        expect(store.$state.workspaces[ids[0]]).toBeUndefined();
        states.slice(1).forEach((state, index) => {
          expect(state.workspace.fields["records.keyword"]).toBe(`筛选-${index + 1}`);
        });
        expect(Object.keys(createWorkflowState(store.open(ids[0])).workspace.fields)).toEqual([]);
      }),
      params,
    );
  });

  it("重复 clear 幂等，旧引用永久脱离当前状态", () => {
    fc.assert(
      fc.property(keyArb, key => {
        const state = createWorkflowState();
        const stale = state.field(key, "初始值");
        state.clear();
        state.clear();
        stale.value = "迟到写入";
        expect(state.workspace.fields).toEqual({});
        expect(state.field(key, "重置").value).toBe("重置");
        expect(stale.value).toBe("迟到写入");
      }),
      params,
    );
  });
});
