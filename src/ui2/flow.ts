/**
 * HIS 挂号业务全流程（取证脚本，不属于 2026-11-28 的 State 抽取改动）。
 *
 * 这条流程回答三个问题：
 * 1. 业务上发生了什么：检索 → 预约 → 去重 → 满号 → 停诊 → 退号 → 换排班接诊
 * 2. 驱动它的数据是什么：State 字段 records.*、共享键 suspensions.scheduleId、
 *    接诊对象引用 reception、号源集合 booking.slots[id].booked
 * 3. 界面哪里跟着变：挂号记录表 / 接诊台 / 排班面板 / 号源看板 / 全院余号 Header
 *
 * 每一步的真实 before → after 数据差异由 runner.ts 从 snapshot 自动计算，
 * 这里的 business / ui / source 是讲解文案与源码锚点。
 */
import type { BookingOp } from "./booking";

export type FlowAction =
  | { kind: "setKeyword"; value: string }
  | { kind: "select"; id: string }
  | { kind: "setDepartment"; value: string }
  | { kind: "pickSchedule"; id: string }
  | { kind: "booking"; op: BookingOp };

export type FlowStepDef = {
  id: string;
  title: string;
  /** 业务意义：为什么要这么做，违反了会怎样。 */
  business: string;
  /** 这一步驱动的具体 State 数据（讲解用，真实 diff 由 runner 计算）。 */
  data: string[];
  /** 界面联动点，视频里可以逐条对照。 */
  ui: string[];
  /** 快照源码锚点。 */
  source: string;
  /** 期望的业务回显，用于断言该步确实按规则执行。 */
  expectMessage?: string;
  actions: FlowAction[];
};

export const FLOW_STEPS: readonly FlowStepDef[] = [
  {
    id: "F1",
    title: "检索就诊人",
    business: "挂号第一步是找到就诊人。检索词不是输入框的局部状态，而是写进工作台的 records.keyword。这样从接诊台切回来，检索上下文还在；表格行和分页统计都从同一个字段派生，不需要各自缓存一份。",
    data: ["records.keyword: 空 → 张伟", "records.pageNo: 1（重置到首页）"],
    ui: ["挂号记录表格 8 行 → 1 行", "KPI 与分页统计同步", "检索框回显 State 值"],
    source: "workflow-state.ts field() 首值语义 / workspace.ts records",
    actions: [{ kind: "setKeyword", value: "张伟" }],
  },
  {
    id: "F2",
    title: "办理预约：张伟 → 王医生普通号",
    business: "选中张伟办理预约。一次业务操作同时写入三类数据：选中患者引用 records.selectedPatientId、排班共享键 suspensions.scheduleId、号源集合 booked。业务含义是张伟占用王医生 SCH-1 的一个号；后续接诊和排班面板都以这个排班为准。",
    data: [
      "records.selectedPatientId: 空 → P001",
      "suspensions.scheduleId: 空 → SCH-1",
      "booking.slots.SCH-1.booked: [] → [P001]，余号 3 → 2",
      "reception: SCH-1 / BK-1",
    ],
    ui: ["详情栏显示张伟", "排班面板 0/3 → 1/3，余号 3 → 2", "接诊台选中 SCH-1，余号 2", "全院余号 5 → 4"],
    source: "reception.ts:197-202 余量计算 / suspensions.scheduleId 跨排班子页共享",
    expectMessage: "预约成功",
    actions: [
      { kind: "select", id: "P001" },
      { kind: "booking", op: ["book", "SCH-1", "P001"] },
    ],
  },
  {
    id: "F3",
    title: "重复挂号被拦截",
    business: "张伟已经在 SCH-1 有有效挂号，再点预约必须被拒绝。否则同一患者会重复占号、产生重复收费。规则是同一 patientId + scheduleId 至多一条有效挂号，对应属性 B3 的幂等不变式。",
    data: [
      "booking.slots.SCH-1.booked: 仍为 [P001]",
      "message: 不重复占号（只改提示，不改库存）",
    ],
    ui: ["号源条与余号保持不变", "业务回显提示重复预约被拒"],
    source: "tests/fixtures/mock.ts:653-666 重复办理拒绝",
    expectMessage: "不重复占号",
    actions: [{ kind: "booking", op: ["book", "SCH-1", "P001"] }],
  },
  {
    id: "F4",
    title: "满号拒绝：号源不可超卖",
    business: "SCH-1 容量 3。李娜和王强预约后号源已满，刘敏再预约必须被拒绝。业务上意味着医生单位时间的接诊量有硬上限；数据上约束 0 ≤ 已约 ≤ 总量，剩余 = 总量 − 已约，对应属性 B1/B2。",
    data: [
      "booking.slots.SCH-1.booked: [P001] → [P001,P002,P003]",
      "已约 1/3 → 3/3，余号 2 → 0",
      "满号预约被拒，已约保持 3/3",
    ],
    ui: ["号源进度条填满，余号归零", "全院余号只剩 SCH-2 的 2 个", "满号回显号源已满"],
    source: "domain/reception.ts:168-214 remaining <= 0 → 号源已满",
    expectMessage: "号源已满",
    actions: [
      { kind: "booking", op: ["book", "SCH-1", "P002"] },
      { kind: "booking", op: ["book", "SCH-1", "P003"] },
      { kind: "booking", op: ["book", "SCH-1", "P004"] },
    ],
  },
  {
    id: "F5",
    title: "停诊阻断新增业务",
    business: "王医生临时停诊。停诊是新增预约的硬阻断：陈静不能再约 SCH-1；但张伟、李娜、王强已经挂上的号必须保留，不能因为停诊被抹掉。这正是 HIS 里'停诊后暂停新增预约，现有就诊人业务及费用关联保留'的规则。",
    data: [
      "booking.slots.SCH-1.suspended: false → true",
      "booked 仍为 [P001,P002,P003]（既有业务保留）",
      "message: 已停诊，不能预约",
    ],
    ui: ["排班面板出现停诊标记，号源条变灰", "新增预约被拒并回显停诊", "已约 3/3 不变"],
    source: "domain/reception.ts:177-181 / scheduling/Substitution.vue:450-452",
    expectMessage: "停诊",
    actions: [
      { kind: "booking", op: ["suspend", "SCH-1"] },
      { kind: "booking", op: ["book", "SCH-1", "P005"] },
    ],
  },
  {
    id: "F6",
    title: "退号释放号源",
    business: "张伟退号后释放 1 个号源，已约 3 → 2、余号 0 → 1，其他患者可以重新预约。退号回补是号源守恒的另一半；对未预约的人重复退号也不会多回补一次，对应属性 B5 的幂等不变式。",
    data: [
      "booking.slots.SCH-1.booked: [P001,P002,P003] → [P002,P003]",
      "已约 3/3 → 2/3，余号 0 → 1",
      "全院余号 4 → 5",
    ],
    ui: ["号源进度条回退，余号 +1", "Header 全院余号同步 +1", "回显退号释放"],
    source: "tests/fixtures/mock.ts:800-818 退号 used-1 / unreturned",
    expectMessage: "释放",
    actions: [{ kind: "booking", op: ["cancel", "SCH-1", "P001"] }],
  },
  {
    id: "F7",
    title: "切换排班接诊：一处 State，多处联动",
    business: "最后切到陈医生的外科排班接诊。工作台只改共享排班键和接诊对象引用，接诊台的选中行、排班面板的当前排班、号源看板的高亮就一起切换。这就是把工作台级引用抽到 State 的价值：业务变化集中在一处，界面各处自动一致。",
    data: [
      "ReceptionPage.department: 空 → 外科",
      "suspensions.scheduleId: SCH-1 → SCH-2",
      "reception: SCH-1 / BK-1 → SCH-2 / BK-2",
    ],
    ui: ["接诊台选中 SCH-2 与余号 2", "排班面板 suspensions.scheduleId = SCH-2", "号源看板高亮 SCH-2", "详情栏切到李娜"],
    source: "workflow-state.ts useReceptionSelection / Actual.vue:42、Substitution.vue:36 共享键",
    actions: [
      { kind: "setDepartment", value: "外科" },
      { kind: "pickSchedule", id: "SCH-2" },
      { kind: "select", id: "P002" },
    ],
  },
];

export const FLOW_SUMMARY = "一条挂号全流程：检索 → 预约 → 去重 → 满号 → 停诊 → 退号 → 换排班接诊";
