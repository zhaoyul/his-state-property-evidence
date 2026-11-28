import {
  computed,
  createApp,
  defineComponent,
  h,
  inject,
  provide,
  ref,
  type Ref,
} from "vue";
import { createPinia, setActivePinia } from "pinia";
import {
  createWorkflowState,
  useReceptionSelection,
  useWorkflowActivity,
  useWorkflowBlocker,
  workflowStateKey,
  type WorkflowState,
} from "../stores/registration/workflow-state";
import { createMutantWorkflowState } from "./state-mutant";
import {
  applyStyleToRoot,
  DEFAULT_STYLE_PREFERENCES,
  deriveTokens,
  type StylePreferences,
  type StyleSnapshot,
} from "./style-state";
import { applyStyleOp, type StyleOp } from "./style-ops";
import {
  applyBookingOp,
  createBookingState,
  slotSummary,
  slotViews,
  type BookingOp,
  type BookingState,
  type ScheduleId,
} from "./booking";
import {
  useRegistrationWorkspaceStore,
  type RegistrationWorkspaceState,
} from "../stores/registration/workspace";

export type Patient = {
  id: string;
  name: string;
  gender: string;
  age: number;
  dept: string;
  doctor: string;
  type: string;
  status: string;
  time: string;
};

export const PATIENTS: Patient[] = [
  { id: "P001", name: "张伟", gender: "男", age: 34, dept: "内科", doctor: "王医生", type: "普通号", status: "已挂号", time: "08:12" },
  { id: "P002", name: "李娜", gender: "女", age: 28, dept: "外科", doctor: "陈医生", type: "专家号", status: "待接诊", time: "08:19" },
  { id: "P003", name: "王强", gender: "男", age: 45, dept: "内科", doctor: "王医生", type: "普通号", status: "已完成", time: "08:31" },
  { id: "P004", name: "刘敏", gender: "女", age: 37, dept: "儿科", doctor: "赵医生", type: "专家号", status: "已挂号", time: "08:44" },
  { id: "P005", name: "陈静", gender: "女", age: 52, dept: "外科", doctor: "陈医生", type: "普通号", status: "待接诊", time: "09:02" },
  { id: "P006", name: "赵磊", gender: "男", age: 61, dept: "内科", doctor: "孙医生", type: "专家号", status: "已完成", time: "09:15" },
  { id: "P007", name: "孙丽", gender: "女", age: 26, dept: "儿科", doctor: "赵医生", type: "普通号", status: "已挂号", time: "09:27" },
  { id: "P008", name: "周杰", gender: "男", age: 40, dept: "外科", doctor: "陈医生", type: "专家号", status: "待接诊", time: "09:41" },
  { id: "P009", name: "吴芳", gender: "女", age: 33, dept: "内科", doctor: "王医生", type: "普通号", status: "已完成", time: "09:55" },
  { id: "P010", name: "郑浩", gender: "男", age: 49, dept: "儿科", doctor: "赵医生", type: "专家号", status: "已挂号", time: "10:08" },
];

export type Impl = "real" | "mutant";
type View = "records" | "reception" | "scheduling";
type Subtab = "actual" | "substitution";

export type Snapshot = {
  identity: string;
  view: View;
  subtab: Subtab;
  impl: Impl;
  blocked: boolean;
  fields: Record<string, unknown>;
  reception: { scheduleId: string; bookingId: string; quoting: boolean } | null;
  activities: number;
  booking: BookingState;
  style: StyleSnapshot;
  dom: {
    keyword: string;
    keywordDisabled: boolean;
    pager: string;
    rows: string[];
    detail: string;
    department: string;
    schedule: string;
    subtab: string;
    schedState: string;
    error: string;
    actionDisabled: boolean;
    navActive: string;
    kpi: string;
    slotText: string;
    slotMsg: string;
    slotActive: string;
    receptionSchedule: string;
  };
};

function call(name: string, ...args: unknown[]): unknown {
  return (window as unknown as { __UI2__: Record<string, (...a: unknown[]) => unknown> }).__UI2__[name](...args);
}

const RecordsView = defineComponent({
  setup() {
    const state = inject(workflowStateKey)!;
    const keyword = state.field("records.keyword", "");
    const pageNo = state.field("records.pageNo", 1);
    const selected = state.field("records.selectedPatientId", "");
    const blocked = computed(() => state.isBlocked());
    const filtered = computed(() => {
      const v = String(keyword.value || "");
      return v ? PATIENTS.filter(row => row.name.includes(v)) : PATIENTS;
    });
    const paged = computed(() => {
      const size = 5;
      const start = (Math.max(1, Number(pageNo.value)) - 1) * size;
      return filtered.value.slice(start, start + size);
    });
    return {
      keyword, pageNo, filtered, paged, blocked,
      kpi: computed(() => `今日挂号 ${filtered.value.length} · 待接诊 ${filtered.value.filter(r => r.status === "待接诊").length} · 已完成 ${filtered.value.filter(r => r.status === "已完成").length}`),
      detail: computed(() => {
        const id = String(selected.value || "");
        const row = PATIENTS.find(p => p.id === id);
        return row ? `${row.name} / ${row.id} / ${row.dept} / ${row.doctor} / ${row.status}` : "未选择就诊人";
      }),
      setKeyword: (v: string) => { keyword.value = v; pageNo.value = 1; },
      setPage: (n: number) => { pageNo.value = Math.max(1, Number(n) || 1); },
      select: (id: string) => { selected.value = id; },
    };
  },
  template: `
    <div class="records-view">
      <div class="kpi-row"><span id="kpi">{{ kpi }}</span><span class="kpi-tag">实时随 State 变化</span></div>
      <div class="filters">
        <label class="field">检索就诊人
          <input id="f-keyword" :value="keyword" :disabled="blocked" placeholder="输入姓名" @input="setKeyword($event.target.value)" />
        </label>
        <button class="btn" :disabled="blocked" @click="setPage(pageNo - 1)">上一页</button>
        <span id="pager">第 {{ pageNo }} 页 · 共 {{ filtered.length }} 条</span>
        <button class="btn" :disabled="blocked" @click="setPage(pageNo + 1)">下一页</button>
      </div>
      <table id="rows">
        <thead><tr><th>业务编号</th><th>就诊人</th><th>性别/年龄</th><th>科室</th><th>医生</th><th>号别</th><th>状态</th><th>挂号时间</th></tr></thead>
        <tbody>
          <tr v-for="row in paged" :key="row.id" @click="select(row.id)" :class="{ sel: detail.includes(row.id) }">
            <td>{{ row.id }}</td><td>{{ row.name }}</td><td>{{ row.gender }}{{ row.age }}</td>
            <td>{{ row.dept }}</td><td>{{ row.doctor }}</td><td>{{ row.type }}</td><td>{{ row.status }}</td><td>{{ row.time }}</td>
          </tr>
          <tr v-if="paged.length === 0"><td colspan="8" class="empty">没有符合当前筛选的记录</td></tr>
        </tbody>
      </table>
      <div id="detail">当前选择：{{ detail }}</div>
    </div>`,
});

const ReceptionView = defineComponent({
  props: { booking: { type: Object as () => BookingState, required: true } },
  setup(props) {
    const state = inject(workflowStateKey)!;
    const department = state.field("ReceptionPage.department", "");
    const selection = useReceptionSelection();
    const blocked = computed(() => state.isBlocked());
    return {
      department, blocked,
      scheduleId: selection.scheduleId,
      bookingId: selection.bookingId,
      slotRemaining: (id: string) => slotViews(props.booking).find(v => v.id === id)?.remaining ?? 0,
      pick: (id: string) => { selection.scheduleId.value = id; selection.bookingId.value = `BK-${id.slice(-1)}`; },
    };
  },
  template: `
    <div class="reception-view">
      <div class="filters">
        <label class="field">接诊科室
          <select id="department" :value="department" :disabled="blocked" @change="department = $event.target.value">
            <option value="">全部科室</option><option value="内科">内科</option><option value="外科">外科</option><option value="儿科">儿科</option>
          </select>
        </label>
        <span class="hint">排班对象由 useReceptionSelection 共享 · 当前接诊排班 <b id="reception-active">{{ scheduleId || 'SCH-1' }}</b></span>
      </div>
      <div class="queue">
        <div class="queue-row" :class="{ on: scheduleId === s }" v-for="s in ['SCH-1','SCH-2']" :key="s">
          <span class="queue-id">{{ s }}</span>
          <span class="queue-name">{{ s === 'SCH-1' ? '王医生 · 内科' : '陈医生 · 外科' }}</span>
          <span class="queue-seats">余号 {{ slotRemaining(s) }}</span>
          <button class="btn" :disabled="blocked" @click="pick(s)">选为接诊</button>
        </div>
      </div>
      <div id="schedule">排班：{{ scheduleId || '未选择' }} · 预约号：{{ bookingId || '无' }}</div>
      <div class="mono">ReceptionPage.department = {{ department || '空' }}</div>
    </div>`,
});

const SchedulingView = defineComponent({
  props: {
    subtab: { type: String, default: "actual" },
    booking: { type: Object as () => BookingState, required: true },
  },
  setup(props) {
    const state = inject(workflowStateKey)!;
    const shared = state.field("suspensions.scheduleId", "");
    const keyword = state.field(
      props.subtab === "actual" ? "scheduling/Actual.keyword" : "scheduling/Substitution.keyword",
      "",
    );
    const viewMode = state.field("scheduling/Actual.view", "week");
    const blocked = computed(() => state.isBlocked());
    const patient = ref("P001");
    const activeId = computed(() => String(shared.value || "SCH-1") as ScheduleId);
    return {
      shared, keyword, viewMode, blocked, patient,
      activeId,
      slots: computed(() => slotViews(props.booking)),
      summary: computed(() => slotSummary(props.booking)),
      lastMessage: computed(() => props.booking.message),
      applyOp: (kind: "book" | "cancel" | "suspend" | "unsuspend") => {
        const id = activeId.value;
        const op: BookingOp = kind === "book" || kind === "cancel"
          ? [kind, id, patient.value]
          : [kind, id];
        call("applyBookingOp", op);
      },
      pick: (id: string) => { shared.value = id; },
    };
  },
  template: `
    <div class="scheduling-view">
      <div class="filters">
        <span id="subtab" class="tab active">排班{{ subtab === 'actual' ? '实际' : '停诊' }}</span>
        <span class="hint">suspensions.scheduleId 跨子页共享</span>
        <label class="field">视图
          <select :value="viewMode" :disabled="blocked" @change="viewMode = $event.target.value">
            <option value="week">周视图</option><option value="list">列表视图</option>
          </select>
        </label>
        <label class="field">关键字
          <input :value="keyword" :disabled="blocked" @input="keyword = $event.target.value" />
        </label>
      </div>
      <div class="calendar">
        <div class="cal-cell" v-for="d in ['周一','周二','周三','周四','周五']" :key="d">
          <div class="cal-day">{{ d }}</div>
          <div class="cal-slot" :class="{ on: shared === 'SCH-1' }">SCH-1</div>
          <div class="cal-slot" :class="{ on: shared === 'SCH-2' }">SCH-2</div>
        </div>
      </div>
      <div class="picks">
        <button class="btn" v-for="s in ['SCH-1','SCH-2']" :key="s" :disabled="blocked" @click="pick(s)">选 {{ s }}</button>
      </div>
      <div id="sched-state" class="mono">suspensions.scheduleId = {{ shared || '空' }} · scheduling/Actual.view = {{ viewMode }}</div>
      <div class="slot-head">号源看板 · 当前操作排班 <b id="slot-active">{{ activeId }}</b></div>
      <div id="slot-board" class="mono">{{ summary }}</div>
      <div class="slot-bars">
        <div class="slot-row" v-for="v in slots" :key="v.id" :class="{ on: activeId === v.id, muted: v.suspended }">
          <span class="slot-id">{{ v.id }}</span>
          <span class="slot-count">{{ v.booked }}/{{ v.total }}</span>
          <span class="slot-bar"><i :style="{ width: (v.booked / v.total * 100) + '%' }"></i></span>
          <span class="slot-left">余 {{ v.remaining }}</span>
          <span v-if="v.suspended" class="slot-suspend">停诊</span>
        </div>
      </div>
      <div id="slot-msg" class="slot-msg">{{ lastMessage }}</div>
      <div class="slot-controls">
        <select v-model="patient" aria-label="就诊人">
          <option v-for="p in ['P001','P002','P003','P004','P005']" :key="p" :value="p">{{ p }}</option>
        </select>
        <button class="btn primary" @click="applyOp('book')">预约</button>
        <button class="btn" @click="applyOp('cancel')">退号</button>
        <button class="btn warn" @click="applyOp('suspend')">停诊</button>
        <button class="btn" @click="applyOp('unsuspend')">复诊</button>
      </div>
    </div>`,
});

const Workbench = defineComponent({
  components: { RecordsView, ReceptionView, SchedulingView },
  props: {
    state: { type: Object as () => WorkflowState, required: true },
    identity: { type: String, required: true },
    view: { type: String, required: true },
    subtab: { type: String, required: true },
    authError: { type: Boolean, required: true },
    stylePrefs: { type: Object as () => StylePreferences, required: true },
    booking: { type: Object as () => BookingState, required: true },
  },
  setup(props) {
    const { busy, pending } = useWorkflowActivity("toolbar");
    useWorkflowBlocker(() => busy.value || !!pending.value);
    const blocked = computed(() => props.state.isBlocked());
    const viewLabel = computed(() => (
      props.view === "reception" ? "接诊台" : props.view === "scheduling" ? "排班管理" : "挂号记录"
    ));
    const styleChips = computed(() => {
      const p = props.stylePrefs;
      return [
        `风格 ${p.visualStyle === "light" ? "亮色" : p.visualStyle === "dark" ? "暗黑" : "暗色菜单"}`,
        `主题色 ${p.primaryColor}`,
        `字号 ${p.fontSize}px`,
        `布局 ${p.layout}`,
        `侧栏 ${p.sidebarCollapsed ? "折叠" : "展开"}`,
        `多标签 ${p.multiTab ? "开" : "关"}`,
      ];
    });
    function startPending() {
      busy.value = true;
      window.setTimeout(() => {
        busy.value = false;
        pending.value = { id: "OP-20261128", status: "PENDING", message: "挂号操作结果待查证" };
      }, 220);
    }
    return {
      blocked, busy, pending, viewLabel, styleChips, startPending,
      totalRemaining: computed(() => slotViews(props.booking).reduce((sum, v) => sum + v.remaining, 0)),
      resolvePending: () => { pending.value = null; },
      trigger403: () => call("trigger403"),
      switchIdentity: () => call("switchIdentity"),
      setView: (v: string) => call("setView", v),
      setSubtab: (v: string) => call("setSubtab", v),
    };
  },
  template: `
    <div class="his-shell">
      <div class="his-top">
        <div class="his-brand">市第一人民医院 · HIS 挂号工作台</div>
        <div class="his-top-actions">
          <span class="identity">当前机构 {{ identity }}</span>
          <span class="identity">全院余号 {{ totalRemaining }}</span>
          <button id="act-pending" class="btn primary" :disabled="blocked" @click="startPending">发起办理</button>
          <button class="btn" :disabled="blocked" @click="resolvePending">查证完成</button>
          <button class="btn" @click="switchIdentity">切换机构</button>
          <button class="btn warn" @click="trigger403">模拟 401/403</button>
          <span v-if="busy" class="warntext">提交中…</span>
        </div>
      </div>
      <div class="style-status">
        <span class="style-title">外观设置 · 镜像正式版 preferences</span>
        <span class="style-chip" v-for="chip in styleChips" :key="chip">{{ chip }}</span>
      </div>
      <div class="his-body">
        <nav class="his-nav">
          <div class="nav-title">业务导航</div>
          <div class="nav-item" :class="{ active: view === 'records' }" @click="setView('records')"><span class="nav-label">挂号记录</span></div>
          <div class="nav-item" :class="{ active: view === 'reception' }" @click="setView('reception')"><span class="nav-label">接诊台</span></div>
          <div class="nav-item" :class="{ active: view === 'scheduling' }" @click="setView('scheduling')"><span class="nav-label">排班管理</span></div>
          <div class="nav-sep"></div>
          <div class="nav-item muted">患者档案</div>
          <div class="nav-item muted">收费管理</div>
          <div class="nav-item muted">药房管理</div>
          <div class="nav-item muted">统计报表</div>
          <div class="nav-foot">当前模块：{{ viewLabel }}</div>
        </nav>
        <div class="his-main">
          <div class="his-tabs">
            <div class="tab-item" :class="{ active: view === 'records' }" @click="setView('records')">挂号记录</div>
            <div class="tab-item" :class="{ active: view === 'reception' }" @click="setView('reception')">接诊台</div>
            <div class="tab-item" :class="{ active: view === 'scheduling' }" @click="setView('scheduling')">排班管理</div>
            <div class="tab-spacer"></div>
            <span class="crumb">工作台 / {{ viewLabel }}</span>
          </div>
          <div class="dashboard">
            <section class="panel panel-records" :class="{ focus: view === 'records' }">
              <div class="panel-head"><b>挂号记录</b><span class="badge">共享 State</span></div>
              <RecordsView :key="'r-' + view + '-' + subtab" />
            </section>
            <section class="panel panel-reception" :class="{ focus: view === 'reception' }">
              <div class="panel-head"><b>接诊台</b><span class="badge">共享 State</span></div>
              <ReceptionView :key="'c-' + view + '-' + subtab" :booking="booking" />
            </section>
            <section class="panel panel-scheduling" :class="{ focus: view === 'scheduling' }">
              <div class="panel-head"><b>排班管理</b><span class="badge" @click="setSubtab(subtab === 'actual' ? 'substitution' : 'actual')">切换停诊/实际</span></div>
              <SchedulingView :key="'s-' + view + '-' + subtab" :subtab="subtab" :booking="booking" />
            </section>
          </div>
        </div>
      </div>
      <div id="error" v-if="authError" class="global-error">401/403：登录或权限已变化，旧业务状态已清理；全工作台锁定操作但可离开</div>
      <div id="pending-dialog" v-if="pending" class="dialog">
        <div class="dialog-card">
          <h3>操作结果待确认</h3>
          <p>{{ pending.message }}</p>
          <p class="mono">操作编号 {{ pending.id }}</p>
          <button class="btn primary" @click="resolvePending">查证完成</button>
        </div>
      </div>
    </div>`,
});

const WorkspaceHost = defineComponent({
  props: {
    workspace: { type: Object as () => RegistrationWorkspaceState, required: true },
    identity: { type: String, required: true },
    blocked: { type: Boolean, required: true },
    view: { type: String, required: true },
    subtab: { type: String, required: true },
    impl: { type: String, required: true },
    stylePrefs: { type: Object as () => StylePreferences, required: true },
    booking: { type: Object as () => BookingState, required: true },
  },
  setup(props, { expose }) {
    const make = props.impl === "mutant" ? createMutantWorkflowState : createWorkflowState;
    const state = make(props.workspace);
    provide(workflowStateKey, state);
    state.blocked.value = props.blocked;
    expose({ state });
    return () => h(Workbench, {
      state,
      identity: props.identity,
      view: props.view,
      subtab: props.subtab,
      authError: props.blocked,
      stylePrefs: props.stylePrefs,
      booking: props.booking,
    });
  },
});

export function mountUI2(element: HTMLElement, initialImpl: Impl = "real") {
  const pinia = createPinia();
  setActivePinia(pinia);
  const store = useRegistrationWorkspaceStore(pinia);
  const identity = ref("org-A");
  const authBlocked = ref(false);
  const workspace: Ref<RegistrationWorkspaceState> = ref(store.open(identity.value)) as Ref<RegistrationWorkspaceState>;
  const revision = ref(0);
  const view: Ref<View> = ref("records");
  const subtab: Ref<Subtab> = ref("actual");
  const impl: Ref<Impl> = ref(initialImpl);
  const stylePrefs = ref<StylePreferences>({ ...DEFAULT_STYLE_PREFERENCES });
  const booking = ref<BookingState>(createBookingState());
  applyStyleToRoot(document.documentElement, stylePrefs.value);
  let current!: WorkflowState;
  let identityCounter = 1;

  const Root = defineComponent({
    setup() {
      return () => h(WorkspaceHost, {
        key: `${revision.value}:${impl.value}`,
        workspace: workspace.value,
        identity: identity.value,
        blocked: authBlocked.value,
        view: view.value,
        subtab: subtab.value,
        impl: impl.value,
        stylePrefs: stylePrefs.value,
        booking: booking.value,
        onVnodeMounted: (vnode: unknown) => {
          const exposed = (vnode as { component?: { exposed?: { state?: WorkflowState } } | null })
            .component?.exposed;
          if (exposed?.state) current = exposed.state;
        },
      });
    },
  });

  const app = createApp(Root);
  app.use(pinia);
  app.mount(element);

  const q = (selector: string) => document.querySelector(selector);
  const snapshot = (): Snapshot => {
    const rows = [...document.querySelectorAll<HTMLElement>("#rows tbody tr")]
      .map(row => row.textContent?.replace(/\s+/g, " ").trim() || "")
      .filter(row => !row.includes("没有符合当前筛选的记录"));
    return {
      identity: identity.value,
      view: view.value,
      subtab: subtab.value,
      impl: impl.value,
      blocked: current.isBlocked(),
      fields: { ...current.workspace.fields },
      reception: current.workspace.reception
        ? {
            scheduleId: String(current.workspace.reception.scheduleId || ""),
            bookingId: String(current.workspace.reception.bookingId || ""),
            quoting: Boolean(current.workspace.reception.quoting),
          }
        : null,
      activities: Object.keys(current.workspace.activities).length,
      booking: JSON.parse(JSON.stringify(booking.value)) as BookingState,
      style: (() => {
        const root = document.documentElement;
        const rootStyle = getComputedStyle(root);
        const panel = q(".panel");
        const cell = q("#rows tbody td");
        const nav = q(".his-nav");
        const navLabel = q(".nav-item .nav-label");
        return {
          preferences: { ...stylePrefs.value },
          tokens: deriveTokens(stylePrefs.value),
          computed: {
            rootPrimary: rootStyle.getPropertyValue("--el-color-primary").trim(),
            rootFontSize: rootStyle.getPropertyValue("--his-font-size-body").trim(),
            pageBg: getComputedStyle(document.body).backgroundColor,
            panelBg: panel ? getComputedStyle(panel).backgroundColor : "",
            panelText: panel ? getComputedStyle(panel).color : "",
            cellFontSize: cell ? getComputedStyle(cell).fontSize : "",
            sidebarWidth: nav ? getComputedStyle(nav).width : "",
            navLabelVisible: navLabel ? getComputedStyle(navLabel).display !== "none" : false,
            htmlClasses: [...root.classList],
            layout: root.dataset.layout || "",
          },
        };
      })(),
      dom: {
        keyword: (q("#f-keyword") as HTMLInputElement | null)?.value ?? "",
        keywordDisabled: (q("#f-keyword") as HTMLInputElement | null)?.disabled ?? true,
        pager: q("#pager")?.textContent?.replace(/\s+/g, " ").trim() ?? "",
        rows,
        detail: q("#detail")?.textContent?.replace(/\s+/g, " ").trim() ?? "",
        department: (q("#department") as HTMLSelectElement | null)?.value ?? "",
        schedule: q("#schedule")?.textContent?.replace(/\s+/g, " ").trim() ?? "",
        subtab: q("#subtab")?.textContent?.replace(/\s+/g, " ").trim() ?? "",
        schedState: q("#sched-state")?.textContent?.replace(/\s+/g, " ").trim() ?? "",
        error: q("#error")?.textContent?.replace(/\s+/g, " ").trim() ?? "",
        actionDisabled: (q("#act-pending") as HTMLButtonElement | null)?.disabled ?? true,
        navActive: q(".nav-item.active")?.textContent?.replace(/\s+/g, " ").trim() ?? "",
        kpi: q("#kpi")?.textContent?.replace(/\s+/g, " ").trim() ?? "",
        slotText: q("#slot-board")?.textContent?.replace(/\s+/g, " ").trim() ?? "",
        slotMsg: q("#slot-msg")?.textContent?.replace(/\s+/g, " ").trim() ?? "",
        slotActive: q("#slot-active")?.textContent?.replace(/\s+/g, " ").trim() ?? "",
        receptionSchedule: q("#reception-active")?.textContent?.replace(/\s+/g, " ").trim() ?? "",
      },
    };
  };

  const api2 = {
    setKeyword(v: string) { current.field("records.keyword", "").value = v; current.field("records.pageNo", 1).value = 1; },
    setPage(n: number) { current.field("records.pageNo", 1).value = Math.max(1, Number(n) || 1); },
    select(id: string) { current.field("records.selectedPatientId", "").value = id; },
    setView(v: View) { view.value = v; },
    setSubtab(v: Subtab) { subtab.value = v; },
    setDepartment(v: string) { current.field("ReceptionPage.department", "").value = v; },
    setSchedule(id: string) { current.field("suspensions.scheduleId", "").value = id; },
    trigger403() {
      current.clear();
      authBlocked.value = true;
      view.value = "records";
      revision.value++;
    },
    switchIdentity() {
      store.close(identity.value);
      identity.value = `org-${String.fromCharCode(65 + identityCounter++)}`;
      authBlocked.value = false;
      workspace.value = store.open(identity.value);
      view.value = "records";
      revision.value++;
    },
    getFieldRef(key: string) { return current.field(key, ""); },
    canLeave() { return current.canLeave(); },
    pickSchedule(id: string) {
      // 工作台级共享排班键：排班实际/停诊子页与接诊对象都引用它。
      current.field("suspensions.scheduleId", "").value = id;
      if (current.workspace.reception) {
        current.workspace.reception.scheduleId = id;
        current.workspace.reception.bookingId = `BK-${id.slice(-1)}`;
      }
    },
    applyBookingOp(op: BookingOp) {
      booking.value = applyBookingOp(booking.value, op);
      // 业务操作目标同步到真实 State 源码里的共享排班引用，驱动接诊台与排班面板同屏联动。
      api2.pickSchedule(op[1]);
      return JSON.parse(JSON.stringify(booking.value)) as BookingState;
    },
    snapshot,
    setStylePreference(key: string, value: unknown) {
      stylePrefs.value = applyStyleOp(stylePrefs.value, [key, value] as unknown as StyleOp);
      applyStyleToRoot(document.documentElement, stylePrefs.value);
      return { ...stylePrefs.value };
    },
    setImpl(next: Impl) { impl.value = next; revision.value++; },
  };
  (window as unknown as { __UI2__: typeof api2 }).__UI2__ = api2;
  return { app, api: api2 };
}
