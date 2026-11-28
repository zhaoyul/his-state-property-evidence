# 挂号工作台 State · 属性驱动回归与界面取证

针对 iAMOS/HIS 前端 **2026-11-28 挂号工作台状态抽取改动** 的属性测试、真实界面驱动录屏与可复现仓库。

## 评估范围

依据快照中 `packages/app-his/src/registration/docs/agent-decisions.md:10`：挂号工作台把工作台级筛选、页码和对象引用交给 Pinia Store；受理页办理状态随页面实例释放；授权或机构变化清理旧状态；患者资料和提交载荷不持久化。

仓库包含从快照逐字复制的两个状态源码文件：

- `src/stores/registration/workspace.ts`
- `src/stores/registration/workflow-state.ts`

唯一适配是把 `@portal/platform-api/pinia` 通过 vitest alias 映射到 `src/under-test/platform-pinia.ts`（等价导出 `defineStore`）；源码文件本身未改动。

## 运行

```bash
npm install
npm test
```

`npm test` 运行 18 组属性测试（4 个文件），全部通过：

- `workflow-state.property.test.ts`（seed `20261128`，每组 40 条随机用例）：
  1. `field(key, initial)` 首值语义、实例隔离、`clear()` 后迟到写入无效。
  2. 阻断器/离页守卫随组件注册与卸载；权限失效时允许离开且不调用旧守卫。
  3. Pinia `open/close` 按身份隔离，关闭后重开为空。
  4. 重复 `clear()` 幂等，旧引用永久脱离当前状态。
- `ui-properties.property.test.ts`：把取证视频的 P3/P4/P6 固化为回归，包含“真实实现通过 / 变异实现必然失败且被 shrink”的敏感性对照（seed `20261131`–`20261133`）。
- `style-preferences.property.test.ts`（seed `20261135`–`20261137`）：镜像正式版 `main-app/src/stores/app.ts` 的 preferences，断言 token 名、root 类名、字号/侧栏宽度与样式操作不改业务 State。这是取证扩展，不属于 2026-11-28 的 State 抽取改动。
- `booking-properties.property.test.ts`（seed `20261139`–`20261144`）：HIS 号源业务属性 B1–B6，含"去掉重复预约校验"的缺陷实现敏感性对照。业务语义锚在快照源码：`domain/reception.ts:168-214`（号源已满/停诊硬阻断）、`scheduling/domain/domain.ts:377-399`（余量计算）、`tests/fixtures/mock.ts:653-666`（同患者同排班重复办理拒绝）、`tests/fixtures/mock.ts:753-773,800-818`（成功后 `used+1`，退号 `used-1`）、`APIdoc/registration/scheduling.md:13,100`（正式规则以服务端为准）。容量为取证数据；生产前端只读服务端返回的库存事实。这是取证扩展，不属于 2026-11-28 的 State 抽取改动。

CI 在 push / PR 时自动运行 `.github/workflows/property-tests.yml`，已实测通过。

## 旗舰视频：业务流程在前 + 属性变化驱动界面 + 主题样式 + 号源业务 + 变异缩小

`evidence/ui2/evidence-video.mp4` —— 141.22 秒，1920×1080，25fps，H.264/AAC，6 章，21 条字幕，MiMo 中文旁白 + 同步字幕。这是最终版，前两版保留作对照。

### 第 1 章：一条真实的挂号业务流程（放在最前面，便于讲解）

`src/ui2/flow.ts` + `runBusinessFlow()` 重放 7 步完整流程。讲解面板每一步同时给出**业务意义**、**snapshot 实测的 before → after 数据变化**、**界面联动点**和**源码锚点**；State Inspector 同步展开号源与全院余号。7 / 7 步按业务规则执行：

| 步骤 | 业务动作与意义 | 驱动的数据变化 | 界面变化 |
|---|---|---|---|
| F1 检索就诊人 | 检索词属于工作台上下文，不是输入框局部状态 | `records.keyword: 空 → 张伟` | 表格 8 行 → 1 行，KPI/分页同步 |
| F2 办理预约 | 张伟占用王医生 SCH-1 一个号；一次操作写三类数据 | `records.selectedPatientId`、`suspensions.scheduleId`、`booked`、余号 3→2 | 详情栏、号源条、接诊台选中、全院余号 5→4 |
| F3 重复挂号 | 同患者同排班至多一条有效挂号，防重复占号/收费 | 库存不变，仅回显"不重复占号" | 号源条保持 1/3 |
| F4 满号拒绝 | 医生单位时间接诊量有硬上限，不可超卖 | 1/3→3/3，余号 2→0，满号回显 | 进度条填满、余号归零 |
| F5 停诊阻断 | 新增预约硬阻断，但既有挂号与费用关联保留 | `suspended: false→true`，`booked` 仍为 3 人 | 停诊标记、号源条变灰、新增被拒 |
| F6 退号回补 | 释放号源让其他患者可约；重复退号不二次回补 | 3/3→2/3，余号 0→1，全院余号 4→5 | 进度条回退、Header 同步 |
| F7 换排班接诊 | 工作台级引用集中存放，一处变化多处一致 | `ReceptionPage.department→外科`、`suspensions.scheduleId→SCH-2`、`reception→SCH-2/BK-2` | 接诊台、排班面板、号源看板同步切换 |

源码锚点：`domain/reception.ts:168-214`、`tests/fixtures/mock.ts:653-666,800-818`、`suspensions.scheduleId` 跨排班子页共享（`Actual.vue:42`、`Substitution.vue:36`）。号源容量是取证数据，正式扣减/回补以服务端批准规则为准。

布局是**宏观 HIS 总览**，不是单组件演示：完整应用外壳（医院抬头 + 业务导航栏 + 三个标签页），主区域同时铺开三块业务面板——挂号记录（KPI 卡 + 8 列就诊人表格 + 分页 + 详情）、接诊台（科室筛选 + 接诊队列）、排班管理（实际/停诊子页 + 周历槽位）。焦点面板会高亮，但三块面板始终同屏，一次属性变化能同时看到多处联动。顶部 Header 显示六条属性实时计数，State Inspector 与讲解是半透明浮层。

三块面板共享一个 `WorkflowState`，页面 key 与源码一致（`records.keyword`、`records.pageNo`、`records.selectedPatientId`、`ReceptionPage.department`、`suspensions.scheduleId`）。例如 401/403 清理后，挂号表格、详情栏、接诊科室、排班槽位、全局错误提示同时变化：

- **P1** State 字段 ↔ DOM 控件恒等
- **P2** 表格行 = State 筛选分页结果
- **P3** 重进视图不覆盖已有字段值（`field()` 首值语义）
- **P4** 清理/撤权后旧引用写入不回显
- **P5** 权限锁定时按钮禁用且仍可离开
- **P6** 跨视图 key 契约与前缀隔离

fast-check 用 seed `20261130` 生成 **104 步**操作，浏览器内逐步断言：**104 / 104 通过，0 失败**。随后在取证副本 `src/ui2/state-mutant.ts` 中把 `clear()` 改为原地 `delete`（真实源码未改），`fc.check` 只探索 10 次、shrink 4 次，就把反例缩小到 4 步：`["403", ["page", 1], "staleWrite", "staleWrite"]`。在界面上重放该反例：变异实现把失效筛选 `LATE-WRITE` 回显，真实实现同序列保持为空。

### 为什么样式和正式版不一样，以及样式如何成为属性

差异根因有证据、不是猜测：正式版走 **Element Plus + `@iamos/theme` 的 `--el-*` / `--his-*` token + `@iamos/his-ui`** 样式链（`main-app/src/main.ts:3-13`、`src/styles/index.scss:1-23`、`registration/pages/Workspace.vue:65-73`、`registration/pages/RecordsPage.vue:249-327`）；而取证页是自建深色 CSS + 原生 `<table>/<button>/<input>`，只复制了两个状态源码，依赖里没有 Element Plus / 主题包（`package.json:16-28`、`public-ui2/index.html`）。共享包源码不在快照内（`main-app/vite.config.ts:54-58` 指向的目录不存在）。

正式版本身就有样式 State：`app.ts:47-65` 的 `preferences`（风格 light / dark-sidebar / dark、主题色、字号 12/14/16/18、布局、侧栏折叠、色弱、多标签）经 `applyPreferences` 写成同名 token 并广播给子应用。取证页把这份偏好作为**样式属性**接入（`src/ui2/style-state.ts` / `style-ops.ts`），token 名对齐正式版，色值因共享包缺失而采用代表性镜像。新增六条样式不变式，fast-check seed `20261134` 生成 **21 步**：

- **S1** CSS token 与主题偏好一致
- **S2** 一处 token 变化，三块面板全局联动
- **S3** visualStyle 驱动 `html.dark` / `theme-dark-sidebar`
- **S4** 字号偏好驱动控件实际字号
- **S5** 侧栏折叠驱动宽度与标签可见性
- **S6** 样式属性不改变业务 State

结果 **21 / 21 通过**。视频里能直接看到：主题色切换、字号 14→16→18px、侧栏 168px↔64px、暗色菜单与全暗黑（顶栏/侧栏/面板/表格/按钮一起变暗）、多标签栏显隐、色弱滤镜。像素抽样复核：亮色页背景 `rgb(245,247,250)` → 暗色 `rgb(13,13,13)`，面板 `rgb(255,255,255)` → `rgb(20,20,20)`，按钮 `rgb(255,255,255)` → `rgb(32,32,32)`。

### 再添一层 HIS 业务属性：号源守恒驱动界面

为了让 HIS 团队用日常业务语言理解属性测试，新增号源业务属性（`src/ui2/booking.ts` / `booking-ops.ts`），fast-check seed `20261138` 生成 **17 步**预约/退号/停诊/复诊操作，界面上三处同时联动：排班管理面板的已约/余号条与操作回显、接诊台队列的余号与选中排班、全院余号 Header。规则与源码锚点一一对应：

- **B1** 号源不超卖：`0 ≤ 已约 ≤ 总量`
- **B2** 剩余号源守恒：`剩余 = 总量 − 已约`，且 DOM 摘要与 State 一致
- **B3** 同一患者同一排班重复预约幂等（`mock.ts:653-666` 的重复办理拒绝）
- **B4** 停诊排班禁止预约，已约号源不变（`reception.ts:177-181` 的校验顺序）
- **B5** 退号释放号源，未约退号幂等（`mock.ts:800-818`）
- **B6** 满号拒绝预约，且操作排班与共享键 `suspensions.scheduleId` 一致（`reception.ts:177` 号源已满）

结果 **17 / 17 通过**。视频第 4 章可看到号源条、余号数字、业务回显随每次属性操作变化。边界：号源容量是取证数据；正式规则由服务端批准（`APIdoc/registration/scheduling.md:13,100`），生产前端只读服务端库存事实；`suspensions.scheduleId` 是排班子页共享键，不是受理页的停诊判断依据。

配套文件：`evidence/ui2/subtitles.srt`、`evidence/ui2/chapters.ffmeta`、`evidence/ui2/ui2-evidence.json`。已做 ffprobe、完整解码和 10 个时间点抽帧 MD5 校验，画面均不同。

复现命令：

```bash
npm run build:ui2
npm run record:ui2
```

## 主视频：State 驱动真实界面变化（上一版）

`evidence/ui/evidence-video.mp4` —— 56.24 秒，1920×1080，25fps，H.264/AAC，3 章，MiMo 中文旁白 + 同步字幕。

这一版不是测试日志：页面把 `createWorkflowState` 通过 `provide/inject` 注入真实 Vue 组件，`useWorkflowRef` 把 State 字段绑定到检索框、表格行、分页和详情栏，`useWorkflowActivity` 绑定办理弹窗与页签锁定。fast-check 生成 35 步界面操作，浏览器里直接观察 DOM 随 State 变化：

- 输入关键字 → 表格行实时筛选，输入框与 `records.keyword` 同步
- 翻页 / 选行 → 页码、详情栏与 `records.pageNo`、`records.selectedPatientId` 同步
- 发起办理 / 查证完成 → 待确认弹窗出现与关闭、页签锁定与恢复
- 401/403 → 错误提示出现，旧筛选清空，权限锁保留
- 身份切换 → Pinia `close/open`，新工作台状态归零

结果：**35 / 35 步 DOM 断言通过，0 失败**（seed `20261129`）。已抽取第 19/22/25/28/31/34/37 秒画面，MD5 各不相同，确认画面确实在变化。

配套文件：`evidence/ui/subtitles.srt`、`evidence/ui/chapters.ffmeta`、`evidence/ui/ui-evidence.json`、`manifest-ui.json`。

复现命令：

```bash
npm run build:ui
npm run record:ui
```

`record:ui` 需要本机 Chromium（脚本使用 `/usr/bin/chromium`）和 Playwright ffmpeg。

## 旧版视频：状态层属性测试

`evidence/evidence-video.mp4` —— 46.62 秒，3 章，展示 40/40 条状态层属性用例在浏览器中真实执行。保留作为对照，说明“只有状态断言”与“State 驱动界面变化”的区别。

## 设计点评

**通过项**：状态边界清晰（跨页筛选进 Pinia、页面内状态进 provide/inject、患者资料不持久化）；`clear()` 通过替换容器让旧引用失效；组件卸载清理 activity/reception/blocker/guard；401/403 允许逃离且阻止业务动作；State 变化确实驱动可见界面变化。

**缺口**：状态键是无类型字符串；`clear()` 不清 blockers/guards，依赖卸载钩子；`useWorkflowRef` 缺少 provider 时静默降级为局部 `ref()`；本界面是绑定真实状态模块的取证页，不是完整 HIS 生产页面验收，未接业务接口与真实患者数据。

## 限制

原始快照无 `.git`、无 `node_modules`，无法提供行级 diff；范围以上述 2026-11-28 决定记录为准。MiMo 密钥仅通过环境变量 `MIMO_API_KEY` 使用，未写入仓库。
