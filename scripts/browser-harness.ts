/* Property-driven harness. It imports the real source files from the sandbox snapshot. */
import fc from 'fast-check';
import { createApp, h, ref } from 'vue';
import { createPinia } from 'pinia';
import {
  createWorkflowState,
  workflowStateKey,
  useWorkflowBlocker,
  useWorkflowLeaveGuard,
} from '/home/kevin/sandbox/apps/apps/web/packages/app-his/src/stores/registration/workflow-state.ts';
import {
  createRegistrationWorkspaceState,
  useRegistrationWorkspaceStore,
} from '/home/kevin/sandbox/apps/apps/web/packages/app-his/src/stores/registration/workspace.ts';

const keyArb = fc.oneof(
  fc.constantFrom(
    'records.keyword',
    'records.pageNo',
    'ReceptionPage.department',
    'scheduling/Actual.view',
  ),
);
const valueArb = fc.oneof(fc.string({ maxLength: 8 }), fc.integer({ min: 1, max: 99 }), fc.boolean());
const writesArb = fc.array(fc.tuple(keyArb, valueArb), { minLength: 1, maxLength: 10 });
const idsArb = fc.array(fc.string({ minLength: 1, maxLength: 4 }), { minLength: 1, maxLength: 4 });
const flagsArb = fc.tuple(fc.boolean(), fc.boolean());

type Op = [string, string | number | boolean];
type Check = { name: string; ok: boolean; detail: string };
export type CaseResult = { index: number; seed: number; checks: Check[]; ok: boolean };
export type Summary = { total: number; passed: number; failed: number; seed: number; properties: string[] };

function delay(ms: number) { return new Promise(resolve => setTimeout(resolve, ms)); }

function assertFieldBoundary(writes: Op[]): Check {
  const name = '字段首值 / 实例隔离 / clear 后迟到写入无效';
  try {
    const a = createWorkflowState(createRegistrationWorkspaceState());
    const b = createWorkflowState(createRegistrationWorkspaceState());
    const refs: Array<{ ref: { value: unknown }; key: string }> = [];
    const lastWrites = new Map<string, unknown>();
    for (const [key, value] of writes) {
      const r = a.field(key, value);
      r.value = value;
      lastWrites.set(key, value);
      refs.push({ ref: r as { value: unknown }, key });
      if (Object.keys(b.workspace.fields).length !== 0) throw new Error('另一实例被写入');
    }
    for (const [key, expected] of lastWrites) {
      if (a.workspace.fields[key] !== expected) throw new Error(`${key} 当前值与最后写入不一致`);
      if (a.field(key, '__OVERWRITE__').value !== expected) throw new Error(`${key} 重复 field() 覆盖了已有值`);
    }
    a.clear();
    for (const item of refs) item.ref.value = 'LATE-WRITE';
    if (Object.keys(a.workspace.fields).length !== 0) throw new Error('clear 后迟到写入进入当前状态');
    if (a.workspace.reception !== null || Object.keys(a.workspace.activities).length !== 0) {
      throw new Error('clear 未释放页面实例状态');
    }
    return { name, ok: true, detail: `${writes.length} 次写入，${lastWrites.size} 个键` };
  } catch (error) {
    return { name, ok: false, detail: (error as Error).message };
  }
}

async function assertGuardLifecycle(blockerOn: boolean, guardAllow: boolean): Promise<Check> {
  const name = '阻断器 / 离页守卫随组件注册与卸载';
  try {
    const state = createWorkflowState();
    const busy = ref(blockerOn);
    const allow = ref(guardAllow);
    let guardCalls = 0;
    const root = document.createElement('div');
    document.body.append(root);
    const app = createApp({
      setup() {
        useWorkflowBlocker(() => busy.value);
        useWorkflowLeaveGuard(() => { guardCalls++; return allow.value; });
        return () => h('div');
      },
    });
    app.provide(workflowStateKey, state);
    app.mount(root);
    state.blocked.value = false;
    const expected = blockerOn ? false : guardAllow;
    const actual = await state.canLeave();
    if (actual !== expected) throw new Error(`canLeave=${actual}, 期望 ${expected}`);
    if (state.blockers.size !== 1 || state.leaveGuards.size !== 1) throw new Error('注册数量错误');
    app.unmount();
    root.remove();
    if (state.blockers.size !== 0 || state.leaveGuards.size !== 0) throw new Error('卸载后仍残留守卫');
    busy.value = true;
    if (!(await state.canLeave())) throw new Error('卸载后旧阻断器仍生效');
    state.blocked.value = true;
    if (!(await state.canLeave())) throw new Error('权限失效时未允许离开');
    const expectedCalls = blockerOn ? 0 : 1;
    if (guardCalls !== expectedCalls) throw new Error(`守卫调用 ${guardCalls} 次，期望 ${expectedCalls}`);
    return { name, ok: true, detail: `阻断=${blockerOn} 守卫=${guardAllow} 调用=${guardCalls}` };
  } catch (error) {
    return { name, ok: false, detail: (error as Error).message };
  }
}

function assertStoreLifecycle(ids: string[]): Check {
  const name = 'Pinia 工作台 open / close 身份隔离';
  try {
    const store = useRegistrationWorkspaceStore(createPinia());
    const states = ids.map(id => createWorkflowState(store.open(id)));
    states.forEach((state, i) => state.field('records.keyword', `筛选-${i}`).value = `筛选-${i}`);
    for (let i = 0; i < states.length; i++) {
      if (states[i].workspace.fields['records.keyword'] !== `筛选-${i}`) throw new Error(`身份 ${ids[i]} 状态被覆盖`);
    }
    const victim = 0;
    store.close(ids[victim]);
    if (store.$state.workspaces[ids[victim]] !== undefined) throw new Error('close 未删除工作台');
    for (let i = 1; i < states.length; i++) {
      if (states[i].workspace.fields['records.keyword'] !== `筛选-${i}`) throw new Error('close 误伤其他身份');
    }
    const reopened = createWorkflowState(store.open(ids[victim]));
    if (Object.keys(reopened.workspace.fields).length !== 0) throw new Error('重开身份未清空');
    return { name, ok: true, detail: `${ids.length} 个身份，关闭后重开为空` };
  } catch (error) {
    return { name, ok: false, detail: (error as Error).message };
  }
}

async function executeCase(index: number, seed: number, writes: Op[], ids: string[], flags: [boolean, boolean]): Promise<CaseResult> {
  const checks = [
    assertFieldBoundary(writes),
    await assertGuardLifecycle(flags[0], flags[1]),
    assertStoreLifecycle(ids),
  ];
  return { index, seed, checks, ok: checks.every(c => c.ok) };
}

export async function runAll(onCase: (r: CaseResult) => void, fast = false): Promise<Summary> {
  const properties = [
    '字段首值 / 实例隔离 / clear 后迟到写入无效',
    '阻断器 / 离页守卫随组件注册与卸载',
    'Pinia 工作台 open / close 身份隔离',
  ];
  const base = 20261128;
  let passed = 0, failed = 0;
  const total = 40;
  for (let i = 0; i < total; i++) {
    const seed = base + i;
    const writes = fc.sample(writesArb, { seed, numRuns: 1 })[0];
    const ids = fc.sample(idsArb, { seed: base + 1000 + i, numRuns: 1 })[0];
    const flags = fc.sample(flagsArb, { seed: base + 2000 + i, numRuns: 1 })[0];
    const result = await executeCase(i, seed, writes, ids, flags);
    result.ok ? passed++ : failed++;
    onCase(result);
    if (!fast) await delay(170);
  }
  return { total, passed, failed, seed: base, properties };
}
