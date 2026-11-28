import {
  computed,
  createApp,
  defineComponent,
  h,
  provide,
  ref,
  type Ref,
} from "vue";
import { createPinia, setActivePinia } from "pinia";
import {
  createWorkflowState,
  workflowStateKey,
  useWorkflowRef,
  useWorkflowActivity,
  useWorkflowBlocker,
} from "../stores/registration/workflow-state";
import {
  useRegistrationWorkspaceStore,
  type RegistrationWorkspaceState,
} from "../stores/registration/workspace";

const rows = [
  { id: "P001", name: "张伟", status: "已挂号" },
  { id: "P002", name: "李娜", status: "待接诊" },
  { id: "P003", name: "王强", status: "已完成" },
  { id: "P004", name: "刘敏", status: "已挂号" },
  { id: "P005", name: "陈静", status: "待接诊" },
  { id: "P006", name: "赵磊", status: "已完成" },
  { id: "P007", name: "孙丽", status: "已挂号" },
  { id: "P008", name: "周杰", status: "待接诊" },
  { id: "P009", name: "吴芳", status: "已完成" },
  { id: "P010", name: "郑浩", status: "已挂号" },
  { id: "P011", name: "冯婷", status: "待接诊" },
  { id: "P012", name: "何俊", status: "已完成" },
];

type UI = {
  setKeyword: (v: string) => void;
  setPageNo: (n: number) => void;
  selectRow: (id: string) => void;
  startPending: () => void;
  resolvePending: () => void;
  simulate403: () => void;
  switchIdentity: () => void;
  snapshot: () => Record<string, unknown>;
};

const Workbench = defineComponent({
  props: {
    state: { type: Object as () => ReturnType<typeof createWorkflowState>, required: true },
    identity: { type: String, required: true },
    error: { type: String, default: "" },
  },
  setup(props) {
    const state = props.state;

    const keyword = useWorkflowRef("records.keyword", "");
    const pageNo = useWorkflowRef("records.pageNo", 1);
    const pageSize = useWorkflowRef("records.pageSize", 5);
    const selectedId = useWorkflowRef("records.selectedPatientId", "");
    const activity = useWorkflowActivity("records");
    const { busy, pending } = activity;
    useWorkflowBlocker(() => busy.value || !!pending.value);

    const blocked = computed(() => state.isBlocked());
    const filtered = computed(() => {
      const value = String(keyword.value || "");
      return value ? rows.filter(row => row.name.includes(value)) : rows;
    });
    const paged = computed(() => {
      const size = Number(pageSize.value) || 5;
      const start = (Number(pageNo.value) - 1) * size;
      return filtered.value.slice(start, start + size);
    });
    const selected = computed(() => rows.find(row => row.id === selectedId.value) || null);

    function setKeyword(value: string) {
      keyword.value = value;
      pageNo.value = 1;
    }
    function setPageNo(value: number) {
      pageNo.value = Math.max(1, Number(value) || 1);
    }
    function selectRow(id: string) {
      selectedId.value = id;
    }
    function startPending() {
      busy.value = true;
      window.setTimeout(() => {
        busy.value = false;
        pending.value = {
          id: `OP-${Math.floor(Math.random() * 9000) + 1000}`,
          status: "PENDING",
          message: "挂号操作结果待查证",
        };
      }, 260);
    }
    function resolvePending() {
      pending.value = null;
    }
    function simulate403() {
      (window as unknown as { __UI_ROOT__: { simulate403: () => void } }).__UI_ROOT__.simulate403();
    }
    function switchIdentity() {
      (window as unknown as { __UI_ROOT__: { switchIdentity: () => void } }).__UI_ROOT__.switchIdentity();
    }

    const snapshot = () => ({
      identity: props.identity,
      keyword: String(keyword.value || ""),
      pageNo: Number(pageNo.value),
      input: document.querySelector<HTMLInputElement>("#keyword")?.value ?? "",
      rows: [...document.querySelectorAll<HTMLElement>("#row-table tbody tr")]
        .map(row => row.textContent?.replace(/\s+/g, " ").trim() || ""),
      selected: document.querySelector<HTMLElement>("#selected")?.textContent?.replace(/\s+/g, " ").trim() || "",
      pendingDialog: !!document.querySelector("#pending-dialog"),
      blocked: blocked.value,
      error: props.error,
      fields: { ...state.workspace.fields },
      activities: Object.keys(state.workspace.activities).length,
      busy: busy.value,
    });

    (window as unknown as { __UI__: UI }).__UI__ = {
      setKeyword, setPageNo, selectRow, startPending, resolvePending,
      simulate403, switchIdentity, snapshot,
    };

    return {
      keyword, pageNo, pageSize, paged, filtered, selected, blocked,
      busy, pending, error: props.error,
      setKeyword, setPageNo, selectRow, startPending, resolvePending,
      simulate403, switchIdentity,
    };
  },
  template: `
    <div class="workbench">
      <div class="tabs">
        <button class="tab active" :disabled="blocked">门诊退号</button>
        <button class="tab" :disabled="blocked">渠道</button>
        <span class="tab-note" v-if="blocked">办理未决 / 权限失效，页签锁定</span>
        <span class="identity">当前身份：{{ identity }}</span>
      </div>
      <div id="error" class="error" v-if="error">{{ error }}</div>
      <div class="filters">
        <label class="field">检索就诊人
          <input id="keyword" :value="keyword" placeholder="输入姓名" @input="setKeyword($event.target.value)" />
        </label>
        <button class="btn" @click="setPageNo(pageNo - 1)" :disabled="blocked">上一页</button>
        <span class="pager">第 {{ pageNo }} 页 · 共 {{ filtered.length }} 条</span>
        <button class="btn" @click="setPageNo(pageNo + 1)" :disabled="blocked">下一页</button>
        <button class="btn primary" @click="startPending" :disabled="blocked">发起办理</button>
        <button class="btn" @click="switchIdentity">切换身份</button>
        <button class="btn warn" @click="simulate403">模拟 401/403</button>
      </div>
      <table id="row-table">
        <thead><tr><th>业务编号</th><th>就诊人</th><th>状态</th></tr></thead>
        <tbody>
          <tr v-for="row in paged" :key="row.id" @click="selectRow(row.id)" :class="{ selected: selected && selected.id === row.id }">
            <td>{{ row.id }}</td><td>{{ row.name }}</td><td>{{ row.status }}</td>
          </tr>
          <tr v-if="paged.length === 0"><td colspan="3" class="empty">没有符合当前筛选的记录</td></tr>
        </tbody>
      </table>
      <div id="selected" class="selected-bar">当前选择：{{ selected ? selected.name + ' / ' + selected.id : '未选择' }}</div>
      <div id="busy" class="busy" v-if="busy">正在提交办理…</div>
      <div id="pending-dialog" class="dialog" v-if="pending">
        <div class="dialog-card">
          <h3>操作结果待确认</h3>
          <p>{{ pending.message }}</p>
          <p class="mono">操作编号：{{ pending.id }}</p>
          <button class="btn primary" @click="resolvePending">查证完成</button>
        </div>
      </div>
    </div>
  `,
});

const WorkspaceHost = defineComponent({
  props: {
    workspace: { type: Object as () => RegistrationWorkspaceState, required: true },
    identity: { type: String, required: true },
    error: { type: String, default: "" },
  },
  setup(props) {
    const state = createWorkflowState(props.workspace);
    provide(workflowStateKey, state);
    if (props.error) state.blocked.value = true;
    return () => h(Workbench, {
      state,
      identity: props.identity,
      error: props.error,
    });
  },
});

export function mountUI(element: HTMLElement) {
  const pinia = createPinia();
  setActivePinia(pinia);
  const store = useRegistrationWorkspaceStore(pinia);
  let counter = 1;
  const identity = ref("org-A");
  const error = ref("");
  const workspace: Ref<RegistrationWorkspaceState> = ref(store.open(identity.value)) as Ref<RegistrationWorkspaceState>;
  const revision = ref(0);

  const rootApi = {
    switchIdentity() {
      store.close(identity.value);
      identity.value = `org-${String.fromCharCode(65 + counter++)}`;
      error.value = "";
      workspace.value = store.open(identity.value);
      revision.value++;
    },
    simulate403() {
      store.close(identity.value);
      workspace.value = store.open(identity.value);
      error.value = "401/403：登录或权限已变化，旧业务状态已清理";
      revision.value++;
    },
  };
  (window as unknown as { __UI_ROOT__: typeof rootApi }).__UI_ROOT__ = rootApi;

  const Root = defineComponent({
    setup() {
      return () => h(WorkspaceHost, {
        key: revision.value,
        workspace: workspace.value,
        identity: identity.value,
        error: error.value,
      });
    },
  });

  const app = createApp(Root);
  app.use(pinia);
  app.mount(element);
  return app;
}
