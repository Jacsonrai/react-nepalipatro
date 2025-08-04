import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// import cssInjectedByJsPlugin from "vite-plugin-css-injected-by-js";

export default defineConfig({
  plugins: [
    react(),
    // cssInjectedByJsPlugin({
    //   styleId: "nepali-calendar-styles",
    //   topExecutionPriority: false,
    // }),
  ],
  build: {
    lib: {
      entry: "src/index.ts",
      name: "NepaliCalendar",
      fileName: "index",
      formats: ["es", "cjs"],
    },
    rollupOptions: {
      external: [/^react/, /^react-dom/],
      output: {
        assetFileNames: "index.[ext]", // Ensures CSS gets proper name
      },
    },
    cssCodeSplit: true, // Important for CSS extraction
  },
});
