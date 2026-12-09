import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { yahooStocksMiddleware } from "./src/server/yahooStocksMiddleware";
import { llmChatMiddleware } from "./src/server/llmChatMiddleware";

function localStocksApiPlugin(): Plugin {
  return {
    name: "local-stocks-api",
    configureServer(server) {
      server.middlewares.use(yahooStocksMiddleware());
      server.middlewares.use(llmChatMiddleware());
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), localStocksApiPlugin(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "@tanstack/react-query", "@tanstack/query-core"],
  },
}));
