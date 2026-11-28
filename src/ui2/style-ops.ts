import fc from "fast-check";
import {
  PRESET_COLORS,
  type FontSize,
  type LayoutMode,
  type StylePreferences,
  type VisualStyle,
} from "./style-state";

export type StyleOp =
  | readonly ["visualStyle", VisualStyle]
  | readonly ["primaryColor", string]
  | readonly ["fontSize", FontSize]
  | readonly ["layout", LayoutMode]
  | readonly ["sidebar", boolean]
  | readonly ["colorWeak", boolean]
  | readonly ["multiTab", boolean];

export const styleOpArb: fc.Arbitrary<StyleOp> = fc.oneof(
  fc.tuple(fc.constant("visualStyle"), fc.constantFrom<VisualStyle>("light", "dark-sidebar", "dark")),
  fc.tuple(fc.constant("primaryColor"), fc.constantFrom(...PRESET_COLORS)),
  fc.tuple(fc.constant("fontSize"), fc.constantFrom<FontSize>(12, 14, 16, 18)),
  fc.tuple(fc.constant("layout"), fc.constantFrom<LayoutMode>("side", "top", "mix", "leftmenu")),
  fc.tuple(fc.constant("sidebar"), fc.boolean()),
  fc.tuple(fc.constant("colorWeak"), fc.boolean()),
  fc.tuple(fc.constant("multiTab"), fc.boolean()),
);

export const styleSeqArb = fc.array(styleOpArb, { minLength: 1, maxLength: 6 });

export function applyStyleOp(current: StylePreferences, op: StyleOp): StylePreferences {
  const [key, value] = op;
  switch (key) {
    case "visualStyle": return { ...current, visualStyle: value };
    case "primaryColor": return { ...current, primaryColor: value };
    case "fontSize": return { ...current, fontSize: value };
    case "layout": return { ...current, layout: value };
    case "sidebar": return { ...current, sidebarCollapsed: value };
    case "colorWeak": return { ...current, colorWeak: value };
    case "multiTab": return { ...current, multiTab: value };
  }
}

const COLORS: Record<string, string> = {
  "#409EFF": "拂晓蓝", "#F56C6C": "薄暮红", "#E6742A": "火山橙", "#D4A017": "日暮金",
  "#18A8A0": "明青", "#16A34A": "极光绿", "#2F54EB": "极客蓝", "#7C3AED": "酱紫",
};
const STYLES: Record<VisualStyle, string> = { light: "亮色", "dark-sidebar": "暗色菜单", dark: "暗黑" };
const LAYOUTS: Record<LayoutMode, string> = { side: "侧边菜单", top: "顶部菜单", mix: "混合菜单", leftmenu: "左侧混合" };

export function labelStyle(op: StyleOp): string {
  const [key, value] = op;
  if (key === "visualStyle") return `整体风格=${STYLES[value]}`;
  if (key === "primaryColor") return `主题色=${COLORS[value] || value}`;
  if (key === "fontSize") return `字号=${value}px`;
  if (key === "layout") return `布局=${LAYOUTS[value]}`;
  if (key === "sidebar") return `侧栏折叠=${value}`;
  if (key === "colorWeak") return `色弱模式=${value}`;
  return `多标签=${value}`;
}
