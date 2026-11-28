import { chromium } from "@playwright/test";
import { rename, readdir, writeFile, mkdir, stat, rm } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(".");
const privateDir = resolve(root, "private-ui");
await mkdir(privateDir, { recursive: true });
const url = "file://" + resolve(root, "public-ui/index.html");
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

async function capture(name, fragment, holdMs, extraQuery = "") {
  const context = await browser.newContext({
    viewport: { width: 1560, height: 1080 },
    recordVideo: { dir: privateDir, size: { width: 1560, height: 1080 } },
  });
  const page = await context.newPage();
  page.on("pageerror", error => console.error(`[${name}] pageerror`, error.message));
  await page.goto(url + fragment + extraQuery);
  await page.waitForFunction(
    () => window.__UI_EVIDENCE__ && window.__UI_EVIDENCE__.ready === true,
    null,
    { timeout: 90000 },
  );
  const evidence = await page.evaluate(() => window.__UI_EVIDENCE__);
  await page.screenshot({ path: resolve(privateDir, `${name}.png`) });
  await page.waitForTimeout(holdMs);
  await context.close();
  const files = await readdir(privateDir);
  const videos = await Promise.all(
    files.filter(f => f.endsWith(".webm")).map(async f => ({
      name: f,
      mtime: (await stat(resolve(privateDir, f))).mtimeMs,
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

const scene1 = await capture("scene-01", "#intro", 18000);
const scene2 = await capture("scene-02", "#run", 7000);
const summary = scene2.evidence.summary;
if (!summary || summary.failed !== 0) {
  throw new Error(`界面属性运行未全部通过：${JSON.stringify(summary)}`);
}
const query = "?summary=" + encodeURIComponent(JSON.stringify(summary));
const scene3 = await capture("scene-03", "#verdict", 16000, query);
await browser.close();

const report = {
  scope: "挂号工作台 State 抽取改动：State 驱动真实界面变化的属性测试",
  sources: [
    "src/stores/registration/workspace.ts",
    "src/stores/registration/workflow-state.ts",
    "src/ui/App.ts",
    "src/ui/ui-property-runner.ts",
  ],
  runner: "fast-check 生成界面操作序列，浏览器内真实 DOM 断言",
  seed: summary.seed,
  total: summary.total,
  passed: summary.passed,
  failed: summary.failed,
  scenes: [scene1.video, scene2.video, scene3.video],
  note: "界面绑定真实状态模块；非 HIS 生产页面验收",
};
await writeFile(resolve(root, "evidence/ui-evidence.json"), JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify(report, null, 2));
