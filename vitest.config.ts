import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      // 原始源码从宿主平台导入 Pinia；这里映射到本地等价实现，源码本身保持逐字复制。
      "@portal/platform-api/pinia": fileURLToPath(
        new URL("./src/under-test/platform-pinia.ts", import.meta.url),
      ),
    },
  },
  test: {
    environment: "jsdom",
    include: ["src/**/*.property.test.ts"],
    reporters: ["verbose"],
  },
});
