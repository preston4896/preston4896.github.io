import { fileURLToPath } from "node:url";
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";

/**
 * Pages render markdown inside route loaders, which React Router only re-runs when the
 * loader's own source changes. Reload the page when content files change in dev instead.
 */
function reloadOnMarkdownChange(): Plugin {
  return {
    name: "reload-on-markdown-change",
    hotUpdate({ file, server }) {
      if (!file.endsWith(".md")) {
        return;
      }
      server.hot.send({ type: "full-reload" });
      return [];
    },
  };
}

export default defineConfig({
  plugins: [tailwindcss(), reactRouter(), reloadOnMarkdownChange()],
  resolve: {
    alias: { "~": fileURLToPath(new URL("./app", import.meta.url)) },
  },
});
