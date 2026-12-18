import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import emotion from "@rolldown/plugin-emotion";

export default defineConfig({
  base: "/nihongo/",
  plugins: [react({ jsxImportSource: "@emotion/react" }), emotion()],
});
