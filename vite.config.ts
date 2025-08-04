import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { resolve } from "path";

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      "@": resolve(process.cwd(), "src")
    }
  },
  build: {
    lib: {
      entry: resolve(process.cwd(), "src/index.ts"),
      name: "XdxdUtils",
      fileName: (format) => `xdxd-utils.${format}.js`
    },
    rollupOptions: {
      // 确保外部化处理那些你不想打包进库的依赖
      external: ["vue"],
      output: {
        // 在 UMD 构建模式下为这些外部化的依赖提供一个全局变量
        globals: {
          vue: "Vue"
        },
        // 设置导出模式为named，解决同时使用命名导出和默认导出的警告
        exports: "named"
      }
    }
  }
});
