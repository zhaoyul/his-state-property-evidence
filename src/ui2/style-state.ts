/**
 * 正式版主题偏好状态的取证镜像（非他 2026-11-28 的 State 抽取改动）。
 * 来源：main-app/src/stores/app.ts（preferences / sidebarCollapsed / applyPreferences）
 * 与 PersonalizationPanel.vue（visualStyle / fontSize / layout / 主题色 / 侧栏）。
 * @iamos/theme 共享包不在快照内，token 值是按正式版变量名和亮/暗语义做的代表性镜像。
 */
export type VisualStyle = "light" | "dark-sidebar" | "dark";
export type LayoutMode = "side" | "top" | "mix" | "leftmenu";
export type FontSize = 12 | 14 | 16 | 18;

export type StylePreferences = {
  visualStyle: VisualStyle;
  primaryColor: string;
  fontSize: FontSize;
  layout: LayoutMode;
  sidebarCollapsed: boolean;
  colorWeak: boolean;
  multiTab: boolean;
};

export const DEFAULT_STYLE_PREFERENCES: StylePreferences = {
  visualStyle: "light",
  primaryColor: "#409EFF",
  fontSize: 14,
  layout: "side",
  sidebarCollapsed: false,
  colorWeak: false,
  multiTab: true,
};

export const PRESET_COLORS = [
  "#409EFF", // 拂晓蓝
  "#F56C6C", // 薄暮红
  "#E6742A", // 火山橙
  "#D4A017", // 日暮金
  "#18A8A0", // 明青
  "#16A34A", // 极光绿
  "#2F54EB", // 极客蓝
  "#7C3AED", // 酱紫
] as const;

export function normalizeFontSize(value: unknown): FontSize {
  return value === 12 || value === 16 || value === 18 ? value : 14;
}

/** 与 app.ts updatePreferences 一致：mix 强制固定顶栏；非多标签则取消固定标签。 */
export function updatePreferences(
  current: StylePreferences,
  patch: Partial<StylePreferences>,
): StylePreferences {
  const next: StylePreferences = {
    ...current,
    ...patch,
    fontSize: patch.fontSize === undefined ? current.fontSize : normalizeFontSize(patch.fontSize),
  };
  if (next.layout === "mix") next.colorWeak = next.colorWeak; // 保持 mix 语义，无额外固定项
  if (!next.multiTab) next.colorWeak = next.colorWeak;
  return next;
}

/** 派生正式版同名的 CSS token。 */
export function deriveTokens(p: StylePreferences): Record<string, string> {
  const dark = p.visualStyle === "dark";
  const darkMenu = p.visualStyle !== "light";
  return {
    "--el-color-primary": p.primaryColor,
    "--el-bg-color": dark ? "#141414" : "#ffffff",
    "--el-bg-color-page": dark ? "#0d0d0d" : "#f5f7fa",
    "--el-text-color-primary": dark ? "#e5e5e5" : "#303133",
    "--el-border-color-lighter": dark ? "#303030" : "#e4e7ed",
    "--his-font-size-body": `${p.fontSize}px`,
    "--his-font-family": '"Noto Sans CJK SC","Microsoft YaHei",sans-serif',
    "--his-header-bg": darkMenu ? "#1d1e1f" : "#ffffff",
    "--his-header-text": darkMenu ? "#e5e5e5" : "#303133",
    "--his-sidebar-bg": darkMenu ? "#1d1e1f" : "#ffffff",
    "--his-sidebar-text": darkMenu ? "#cfd3dc" : "#606266",
    "--his-themed-menu-bg": p.primaryColor,
    "--his-sidebar-width": p.sidebarCollapsed ? "64px" : "168px",
    "--his-page-max-width": p.layout === "top" || p.layout === "mix" ? "1440px" : "none",
  };
}

/** 对应正式版 html.dark / html.theme-dark-sidebar / html[data-font-size]。 */
export function rootClasses(p: StylePreferences): string[] {
  const classes: string[] = [];
  if (p.visualStyle === "dark") classes.push("dark");
  if (p.visualStyle === "dark-sidebar") classes.push("theme-dark-sidebar");
  if (p.colorWeak) classes.push("color-weak");
  if (p.sidebarCollapsed) classes.push("sidebar-collapsed");
  return classes;
}

export function applyStyleToRoot(root: HTMLElement, p: StylePreferences): void {
  const tokens = deriveTokens(p);
  for (const [name, value] of Object.entries(tokens)) root.style.setProperty(name, value);
  root.dataset.fontSize = String(p.fontSize);
  root.dataset.layout = p.layout;
  root.dataset.multiTab = String(p.multiTab);
  const wanted = rootClasses(p);
  for (const name of ["dark", "theme-dark-sidebar", "color-weak", "sidebar-collapsed"]) {
    root.classList.toggle(name, wanted.includes(name));
  }
}

export type StyleSnapshot = {
  preferences: StylePreferences;
  tokens: Record<string, string>;
  computed: {
    rootPrimary: string;
    rootFontSize: string;
    pageBg: string;
    panelBg: string;
    panelText: string;
    cellFontSize: string;
    sidebarWidth: string;
    navLabelVisible: boolean;
    htmlClasses: string[];
    layout: string;
  };
};
