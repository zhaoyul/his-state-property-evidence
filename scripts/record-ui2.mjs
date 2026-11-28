import { chromium } from "@playwright/test";
import { rename, readdir, writeFile, mkdir, stat, rm } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(".");
const privateDir = resolve(root, "private-ui2");
await mkdir(privateDir, { recursive: true });
const url = "file://" + resolve(root, "public-ui2/index.html");
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

async function capture(name, fragment, holdMs, extraQuery = "") {
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    recordVideo: { dir: privateDir, size: { width: 1920, height: 1080 } },
  });
  const page = await context.newPage();
  page.on("pageerror", error => console.error(`[${name}] pageerror`, error.message));
  await page.goto(url + fragment + extraQuery);
  await page.waitForFunction(
    () => window.__UI2_EVIDENCE__ && window.__UI2_EVIDENCE__.ready === true,
    null,
    { timeout: 120000 },
  );
  const evidence = await page.evaluate(() => window.__UI2_EVIDENCE__);
  await page.screenshot({ path: resolve(privateDir, `${name}.png`) });
  await page.waitForTimeout(holdMs);
  await context.close();
  const files = await readdir(privateDir);
  const videos = await Promise.all(
    files.filter(f => f.endsWith(".webm")).map(async f => ({
      name: f, mtime: (await stat(resolve(privateDir, f))).mtimeMs,
    })),
  );
  videos.sort((a, b) => b.mtime - a.mtime);
  const video = videos[0]?.name;
  if (!video) throw new Error("未找到录屏文件");
  const target = resolve(privateDir, `${name}.webm`);
  await rm(target, { force: true });
  await rename(resolve(privateDir, video), target);
  return { evidence, video: `${name}.webm` };
}

const scene1 = await capture("scene-01", "#flow", 5000);
const flow = scene1.evidence.summary;
if (!flow || flow.failed !== 0 || flow.total !== 7) {
  throw new Error(`业务流程演示失败：${JSON.stringify(flow)}`);
}
const scene2 = await capture("scene-02", "#run", 6000);
const summary = scene2.evidence.summary;
if (!summary || summary.failed !== 0) throw new Error(`业务属性运行失败：${JSON.stringify(summary)}`);
const scene3 = await capture("scene-03", "#style", 8000);
const style = scene3.evidence.summary;
if (!style || style.failed !== 0) throw new Error(`样式属性运行失败：${JSON.stringify(style)}`);
const scene4 = await capture("scene-04", "#booking", 10000);
const booking = scene4.evidence.summary;
if (!booking || booking.failed !== 0) throw new Error(`号源业务属性运行失败：${JSON.stringify(booking)}`);
const scene5 = await capture("scene-05", "#mutant", 8000);
const mutant = scene5.evidence.result;
if (!mutant || !mutant.shrink.failed || mutant.mutant.ok || !mutant.real.ok) {
  throw new Error(`变异演示未达预期：${JSON.stringify(mutant)}`);
}
const query = "?summary=" + encodeURIComponent(JSON.stringify(summary))
  + "&style=" + encodeURIComponent(JSON.stringify(style))
  + "&booking=" + encodeURIComponent(JSON.stringify(booking))
  + "&mutant=" + encodeURIComponent(JSON.stringify(mutant));
const scene6 = await capture("scene-06", "#verdict", 12000, query);
await browser.close();

const report = {
  scope: "挂号工作台 State：挂号全流程 → 字段/样式/号源三层属性驱动宏观界面 + 变异缩小",
  runner: "先重放检索→预约→去重→满号→停诊→退号→换排班 7 步业务流；再以 fast-check 随机操作驱动真实 DOM，字段 P1–P6、样式 S1–S6、号源 B1–B6 逐条断言",
  flow: {
    total: flow.total,
    passed: flow.passed,
    failed: flow.failed,
    steps: flow.steps.map(s => ({
      id: s.id,
      title: s.title,
      actions: s.actions,
      changes: s.changes,
      ui: s.ui,
      source: s.source,
      ok: s.ok,
    })),
  },
  seed: summary.seed,
  total: summary.total,
  passed: summary.passed,
  failed: summary.failed,
  properties: summary.properties,
  style: {
    seed: style.seed,
    total: style.total,
    passed: style.passed,
    failed: style.failed,
    properties: style.properties,
    reason: "取证页自建深色 CSS 与原生 DOM；正式版走 Element Plus + @iamos/theme 的 --el-*/--his-* token + @iamos/his-ui",
    mirror: "token 名对齐正式版；@iamos/theme 共享包不在快照内，色值为代表性镜像",
  },
  booking: {
    seed: booking.seed,
    total: booking.total,
    passed: booking.passed,
    failed: booking.failed,
    properties: booking.properties,
    anchors: [
      "domain/reception.ts:168-214 remaining<=0 → 号源已满；停诊硬阻断",
      "tests/fixtures/mock.ts:653-666 同 patientId+scheduleId 重复办理拒绝",
      "tests/fixtures/mock.ts:753-773,800-818 成功后 used+1；退号 used-1",
      "APIdoc/registration/scheduling.md:13,100 正式规则以服务端为准",
    ],
    mirror: "号源容量为取证数据；生产前端只读服务端库存事实",
  },
  mutant: {
    numRuns: mutant.shrink.numRuns,
    numShrinks: mutant.shrink.numShrinks,
    counterexample: mutant.shrink.counterexample,
    mutantKeyword: mutant.mutant.keyword,
    realKeyword: mutant.real.keyword,
  },
  scenes: [scene1.video, scene2.video, scene3.video, scene4.video, scene5.video, scene6.video],
  note: "变异只存在于取证副本；真实源码未改。界面依据源码绑定关系复刻，非 HIS 生产页面",
};
await writeFile(resolve(root, "evidence/ui2-evidence.json"), JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify(report, null, 2));
