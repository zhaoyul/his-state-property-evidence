import { build } from "esbuild";
import { resolve } from "node:path";

await build({
  entryPoints: ["src/ui2/main.ts"],
  bundle: true,
  format: "iife",
  globalName: "UI2Evidence",
  outfile: "public-ui2/ui2-bundle.js",
  platform: "browser",
  target: "es2020",
  alias: {
    "@portal/platform-api/pinia": resolve("src/under-test/platform-pinia.ts"),
    pinia: resolve("node_modules/pinia/dist/pinia.esm-browser.prod.js"),
    vue: resolve("node_modules/vue/dist/vue.esm-browser.prod.js"),
  },
  define: { "process.env.NODE_ENV": '"production"' },
  logLevel: "info",
});
