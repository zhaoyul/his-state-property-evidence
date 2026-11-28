/**
 * 纯状态模型：不含 DOM，供 fast-check 快速探索与 shrink。
 * 与 UI 使用同一套生成器 src/ui2/ops.ts，同一套 createWorkflowState / 变异实现。
 */
import { createRegistrationWorkspaceState } from "../stores/registration/workspace";
import { createWorkflowState, type WorkflowState } from "../stores/registration/workflow-state";
import { createMutantWorkflowState } from "./state-mutant";
import { argOf, kindOf, type Op } from "./ops";

export type Impl = "real" | "mutant";

const CAPTURED: Record<string, unknown> = {
  "records.keyword": "",
  "records.pageNo": 1,
  "ReceptionPage.department": "",
  "suspensions.scheduleId": "",
};

/** 返回 true 表示不变式成立：清理/撤权后，旧引用不得把值写回当前状态。 */
export function checkSequence(ops: readonly Op[], impl: Impl): boolean {
  const make = impl === "mutant" ? createMutantWorkflowState : createWorkflowState;
  let workspace = createRegistrationWorkspaceState();
  let state: WorkflowState = make(workspace);
  const stale: Record<string, { value: unknown }> = {};
  for (const [key, initial] of Object.entries(CAPTURED)) {
    stale[key] = state.field(key, initial) as { value: unknown };
  }
  let cleared = false;

  for (const op of ops) {
    const kind = kindOf(op);
    const arg = argOf(op);
    switch (kind) {
      case "keyword": state.field("records.keyword", "").value = String(arg); break;
      case "page": state.field("records.pageNo", 1).value = Number(arg); break;
      case "select": state.field("records.selectedPatientId", "").value = String(arg); break;
      case "department": state.field("ReceptionPage.department", "").value = String(arg); break;
      case "schedule": state.field("suspensions.scheduleId", "").value = String(arg); break;
      case "403":
        state.blocked.value = true;
        state.clear();
        cleared = true;
        break;
      case "identity":
        workspace = createRegistrationWorkspaceState();
        state = make(workspace);
        cleared = true;
        break;
      case "staleWrite":
        stale["records.keyword"].value = "LATE-WRITE";
        break;
      default:
        break;
    }
  }
  if (!cleared) return true;
  return !Object.values(state.workspace.fields).includes("LATE-WRITE");
}
