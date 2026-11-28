import fc from "fast-check";

/** 生成器操作。常量操作用字符串，带参操作用二元组。 */
export type Op = string | readonly [string, ...unknown[]];

export const opArb: fc.Arbitrary<Op> = fc.oneof(
  fc.tuple(fc.constant("keyword"), fc.constantFrom("", "张", "李", "不存在")),
  fc.tuple(fc.constant("page"), fc.integer({ min: 1, max: 3 })),
  fc.tuple(fc.constant("select"), fc.constantFrom("P001", "P003", "P007")),
  fc.tuple(fc.constant("view"), fc.constantFrom("records", "reception", "scheduling")),
  fc.tuple(fc.constant("subtab"), fc.constantFrom("actual", "substitution")),
  fc.tuple(fc.constant("department"), fc.constantFrom("", "内科", "外科")),
  fc.tuple(fc.constant("schedule"), fc.constantFrom("SCH-1", "SCH-2")),
  fc.constant("pending"),
  fc.constant("resolve"),
  fc.constant("403"),
  fc.constant("identity"),
  fc.constant("staleWrite"),
);

export const seqArb = fc.array(opArb, { minLength: 1, maxLength: 8 });

export function kindOf(op: Op): string {
  return Array.isArray(op) ? String(op[0]) : String(op);
}

export function argOf(op: Op): unknown {
  return Array.isArray(op) ? op[1] : undefined;
}

export function label(op: Op): string {
  const kind = kindOf(op);
  if (kind === "staleWrite") return "旧引用写入";
  if (kind === "403") return "401/403";
  if (kind === "identity") return "切换身份";
  if (kind === "pending") return "发起办理";
  if (kind === "resolve") return "查证完成";
  if (kind === "keyword") return `关键字=${String(argOf(op)) || "空"}`;
  if (kind === "page") return `翻页=${String(argOf(op))}`;
  if (kind === "select") return `选行=${String(argOf(op))}`;
  if (kind === "view") return `视图=${String(argOf(op))}`;
  if (kind === "subtab") return `排班子页=${String(argOf(op))}`;
  if (kind === "department") return `科室=${String(argOf(op)) || "空"}`;
  if (kind === "schedule") return `排班=${String(argOf(op))}`;
  return kind;
}
