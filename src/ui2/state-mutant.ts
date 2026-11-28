/**
 * 故意注入的变异版本，仅用于取证演示，真实源码 src/stores/registration/workflow-state.ts 未改。
 * 变异点：clear() 原地 delete 字段，而不是替换容器。
 * 后果：卸载前捕获的旧 ref 仍指向同一个 fields 对象，清理后写入会重新出现。
 */
import { onBeforeUnmount, reactive, ref, shallowReactive, toRef, type InjectionKey, type Ref } from "vue";
import { createRegistrationActivity, createRegistrationWorkspaceState, createReceptionSelection } from "../stores/registration/workspace";
import type { PageKey } from "../registration/domain/catalog";
import type { WorkflowState } from "../stores/registration/workflow-state";

export function createMutantWorkflowState(workspace = createRegistrationWorkspaceState()): WorkflowState {
  const blockers = shallowReactive(new Set<() => boolean>());
  const blocked = ref(false);
  const leaveGuards = new Set<() => boolean | Promise<boolean>>();
  return {
    workspace, blockers, blocked, leaveGuards,
    field<T>(key: string, initial: T): Ref<T> {
      if (!Object.hasOwn(workspace.fields, key)) workspace.fields[key] = initial;
      return toRef(workspace.fields, key) as Ref<T>;
    },
    clear() {
      // 变异：原地删除，容器引用保持不变。
      for (const key of Object.keys(workspace.fields)) delete workspace.fields[key];
      workspace.activities = {} as WorkflowState["workspace"]["activities"];
      workspace.reception = null;
    },
    async canLeave() {
      if (blocked.value) return true;
      if ([...blockers].some(test => test())) return false;
      for (const guard of leaveGuards) if (!(await guard())) return false;
      return ![...blockers].some(test => test());
    },
    isBlocked() { return blocked.value || [...blockers].some(test => test()); },
  };
}

export const mutantInjectionKey: InjectionKey<WorkflowState> = Symbol("mutant-registration-workflow-state");
export { createRegistrationActivity, createReceptionSelection, reactive, onBeforeUnmount };
export type { PageKey };
