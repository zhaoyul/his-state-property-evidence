import { inject, onBeforeUnmount, reactive, ref, shallowReactive, toRef, toRefs, useId, type InjectionKey, type Ref } from 'vue';
import { createReceptionSelection, createRegistrationActivity, createRegistrationWorkspaceState } from './workspace';
import type { PageKey } from '../../registration/domain/catalog';

/** 仅存活于同一授权工作台实例，不持久化患者资料或业务快照。 */
export function createWorkflowState(workspace = createRegistrationWorkspaceState()) {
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
      // 已卸载或撤权的组件可能尚持有原引用。替换容器，使其迟到写入无法进入当前状态。
      workspace.fields = {};
      workspace.activities = {};
      workspace.reception = null;
    },
    async canLeave() {
      // 权限失效后清理旧上下文，仍允许用户进入其他授权工作台。
      if (blocked.value) return true;
      if ([...blockers].some(test => test())) return false;
      for (const guard of leaveGuards) if (!(await guard())) return false;
      return ![...blockers].some(test => test());
    },
    isBlocked() { return blocked.value || [...blockers].some(test => test()); },
  };
}
export type WorkflowState = ReturnType<typeof createWorkflowState>;
export const workflowStateKey: InjectionKey<WorkflowState> = Symbol('registration-workflow-state');
export function useWorkflowRef<T>(key: string, initial: T): Ref<T> {
  const state = inject(workflowStateKey, undefined);
  return state ? state.field(key, initial) : ref(initial) as Ref<T>;
}

export function useWorkflowActivity(page: PageKey) {
  const workflow = inject(workflowStateKey, undefined);
  const id = useId();
  const state = reactive(createRegistrationActivity());
  if (workflow) workflow.workspace.activities[id] = { page, state };
  onBeforeUnmount(() => {
    if (workflow) delete workflow.workspace.activities[id];
  });
  return toRefs(state);
}

export function useReceptionSelection() {
  const workflow = inject(workflowStateKey, undefined);
  const selection = reactive(createReceptionSelection());
  if (workflow) workflow.workspace.reception = selection;
  onBeforeUnmount(() => {
    if (workflow && workflow.workspace.reception === selection) workflow.workspace.reception = null;
  });
  return toRefs(selection);
}
export function useWorkflowBlocker(test: () => boolean) {
  const state = inject(workflowStateKey, undefined);
  state?.blockers.add(test);
  onBeforeUnmount(() => state?.blockers.delete(test));
}

/** 视图被路由或业务页签卸载前，复用其原有的未保存确认。 */
export function useWorkflowLeaveGuard(guard: () => boolean | Promise<boolean>) {
  const state = inject(workflowStateKey, undefined);
  state?.leaveGuards.add(guard);
  onBeforeUnmount(() => state?.leaveGuards.delete(guard));
}
