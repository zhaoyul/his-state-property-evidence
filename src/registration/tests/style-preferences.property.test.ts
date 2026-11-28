// @vitest-environment jsdom
/**
 * 样式属性回归（取证扩展，不属于 2026-11-28 的 State 抽取改动）。
 * 镜像正式版 main-app/src/stores/app.ts 的 preferences 与 @iamos/theme 的 token 名。
 */
import { describe, expect, it } from "vitest";
import fc from "fast-check";
import {
  applyStyleToRoot,
  DEFAULT_STYLE_PREFERENCES,
  deriveTokens,
  rootClasses,
  type StylePreferences,
} from "../../ui2/style-state";
import { applyStyleOp, styleOpArb } from "../../ui2/style-ops";

describe("正式版主题偏好 → 样式 token 属性", () => {
  it("deriveTokens 始终产出正式版同名 token，且随偏好确定性变化", () => {
    fc.assert(
      fc.property(
        fc.constantFrom("light", "dark-sidebar", "dark") as fc.Arbitrary<StylePreferences["visualStyle"]>,
        fc.constantFrom("#409EFF", "#F56C6C", "#16A34A"),
        fc.constantFrom(12, 14, 16, 18) as fc.Arbitrary<StylePreferences["fontSize"]>,
        fc.boolean(),
        (visualStyle, primaryColor, fontSize, sidebarCollapsed) => {
          const p: StylePreferences = {
            ...DEFAULT_STYLE_PREFERENCES, visualStyle, primaryColor, fontSize, sidebarCollapsed,
          };
          const tokens = deriveTokens(p);
          expect(tokens["--el-color-primary"]).toBe(primaryColor);
          expect(tokens["--his-font-size-body"]).toBe(`${fontSize}px`);
          expect(tokens["--his-sidebar-width"]).toBe(sidebarCollapsed ? "64px" : "168px");
          expect(Object.keys(tokens)).toEqual(expect.arrayContaining([
            "--el-bg-color", "--el-bg-color-page", "--el-text-color-primary",
            "--his-header-bg", "--his-sidebar-bg", "--his-page-max-width",
          ]));
          expect(deriveTokens(p)).toEqual(tokens);
        },
      ),
      { numRuns: 100, seed: 20261135 },
    );
  });

  it("样式操作只改样式偏好，不触碰业务字段（纯函数属性）", () => {
    fc.assert(
      fc.property(styleOpArb, op => {
        const next = applyStyleOp(DEFAULT_STYLE_PREFERENCES, op);
        expect(Object.keys(next).sort()).toEqual(Object.keys(DEFAULT_STYLE_PREFERENCES).sort());
        expect(next).not.toBe(DEFAULT_STYLE_PREFERENCES);
      }),
      { numRuns: 100, seed: 20261136 },
    );
  });

  it("rootClasses 与 visualStyle / colorWeak / sidebarCollapsed 一一对应", () => {
    fc.assert(
      fc.property(
        fc.constantFrom("light", "dark-sidebar", "dark") as fc.Arbitrary<StylePreferences["visualStyle"]>,
        fc.boolean(), fc.boolean(),
        (visualStyle, colorWeak, sidebarCollapsed) => {
          const classes = rootClasses({ ...DEFAULT_STYLE_PREFERENCES, visualStyle, colorWeak, sidebarCollapsed });
          expect(classes.includes("dark")).toBe(visualStyle === "dark");
          expect(classes.includes("theme-dark-sidebar")).toBe(visualStyle === "dark-sidebar");
          expect(classes.includes("color-weak")).toBe(colorWeak);
          expect(classes.includes("sidebar-collapsed")).toBe(sidebarCollapsed);
        },
      ),
      { numRuns: 100, seed: 20261137 },
    );
  });

  it("applyStyleToRoot 把偏好写成同名 CSS 变量与 html 类", () => {
    const root = document.documentElement;
    const p: StylePreferences = {
      ...DEFAULT_STYLE_PREFERENCES,
      visualStyle: "dark",
      primaryColor: "#16A34A",
      fontSize: 18,
      layout: "mix",
      sidebarCollapsed: true,
    };
    applyStyleToRoot(root, p);
    expect(root.style.getPropertyValue("--el-color-primary")).toBe("#16A34A");
    expect(root.style.getPropertyValue("--his-font-size-body")).toBe("18px");
    expect(root.dataset.fontSize).toBe("18");
    expect(root.dataset.layout).toBe("mix");
    expect(root.classList.contains("dark")).toBe(true);
    expect(root.classList.contains("sidebar-collapsed")).toBe(true);
  });
});
