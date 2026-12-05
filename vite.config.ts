// This project was exported from Airo. These plugins only exist inside Airo and were
// removed, but this file still references them: sourceMapperPlugin, devToolsPlugin, fullStoryPlugin, errorInterceptorPlugin, mediaVersionsPlugin, hmrGatePlugin.
// Delete those references before running or building this project.
import { defineConfig, type Plugin, type ViteDevServer, mergeConfig as mergeViteConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { URL } from "node:url";





import { formatOverridesPlugin } from "./export-plugins/format-overrides-plugin.ts";
import { contentPlugin } from "./export-plugins/content-plugin/index.ts";

function extractHostname(value: string): string {
  try {
    if (value.includes("://")) {
      return new URL(value).hostname;
    }
    return value;
  } catch {
    return value;
  }
}
function apiDevPlugin(): Plugin {
  return {
    name: "api-dev",
    apply: "serve",
    configureServer(server: ViteDevServer) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith("/api")) return next();
        try {
          const mod = await server.ssrLoadModule("/src/server/entry.ts");
          const handler = mod.default;
          handler(req, res, next);
        } catch (err) {
          if (err instanceof Error) server.ssrFixStacktrace(err);
          next(err);
        }
      });
    }
  };
}
const allowedHosts: string[] = [];
const corsOrigins: string[] = [];
if (process.env.FRONTEND_DOMAIN) {
  const frontendHost = extractHostname(process.env.FRONTEND_DOMAIN);
  allowedHosts.push(frontendHost);
  corsOrigins.push(`http://${frontendHost}`, `https://${frontendHost}`);
}
if (process.env.ALLOWED_ORIGINS) {
  const origins = process.env.ALLOWED_ORIGINS.split(",");
  allowedHosts.push(...origins.map(extractHostname));
  corsOrigins.push(...origins);
}
if (process.env.VITE_PARENT_ORIGIN) {
  allowedHosts.push(extractHostname(process.env.VITE_PARENT_ORIGIN));
  corsOrigins.push(process.env.VITE_PARENT_ORIGIN);
}
if (allowedHosts.length === 0) {
  allowedHosts.push("*");
}
if (corsOrigins.length === 0) {
  corsOrigins.push("*");
}
export default defineConfig(({
  mode,
  isSsrBuild
}) => ((configValue, mergeResolvedConfig) => typeof configValue === "function" ? async (...configArgs) => mergeResolvedConfig(await configValue(...configArgs)) : (async () => mergeResolvedConfig(await configValue))())({
  envPrefix: ["VITE_", "SITE_"],
  plugins: [react({
    babel: {
      plugins: [sourceMapperPlugin]
    }
  }), apiDevPlugin(), formatOverridesPlugin(__dirname), contentPlugin(), ...(mode === "development" ? [devToolsPlugin() as Plugin, fullStoryPlugin(), errorInterceptorPlugin(), mediaVersionsPlugin() as Plugin] : [])],
  resolve: {
    dedupe: ["react", "react-dom", "react-router"],
    alias: {
      nothing: "/src/fallbacks/missingModule.ts",
      "@/api": path.resolve(__dirname, "./src/server/api"),
      "@": path.resolve(__dirname, "./src")
    }
  },
  optimizeDeps: {
    include: ["react", "react-dom", "react-router", "motion/react"],
    exclude: ["drizzle-orm", "mysql2"]
  },
  ssr: {
    noExternal: isSsrBuild ? true : undefined
  },
  server: {
    host: process.env.HOST || "0.0.0.0",
    port: parseInt(process.env.PORT || "5173"),
    strictPort: !!process.env.PORT,
    allowedHosts: true,
    cors: {
      origin: corsOrigins,
      credentials: true,
      methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization", "Accept", "User-Agent"]
    },
    hmr: {
      overlay: false
    },
    watch: {
      ignored: ["**/dist/**"]
    },
    // Pre-transform the entry chain on dev-server start so the FIRST iframe
    // request doesn't pay the full cold on-demand transpile cost. Paired with
    // the container's pre-start `vite optimize` (container-scripts/preview/
    // nomad_setup.sh), this shrinks the mount→IFRAME_READY window that the
    // builder's recovery logic waits on.
    warmup: {
      clientFiles: ["./src/main.tsx", "./src/App.tsx"]
    }
  },
  preview: {
    host: process.env.HOST || "0.0.0.0",
    port: parseInt(process.env.PORT || "5173"),
    strictPort: !!process.env.PORT,
    allowedHosts,
    cors: {
      origin: corsOrigins,
      credentials: true,
      methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization", "Accept", "User-Agent"]
    }
  },
  build: isSsrBuild ? {
    outDir: "dist",
    emptyOutDir: false,
    copyPublicDir: false,
    ssr: "src/server/entry.ts",
    rollupOptions: {
      output: {
        format: "es",
        entryFileNames: "server.bundle.mjs",
        chunkFileNames: "bin/[name]-[hash].js",
        banner: "import { createRequire } from 'module';\nconst require = createRequire(import.meta.url);"
      }
    }
  } : {
    outDir: "dist/client",
    emptyOutDir: true,
    copyPublicDir: true,
    rollupOptions: {
      output: {
        manualChunks: (id: string) => {
          // ── Vendor splits ──────────────────────────────────────────────
          if (id.includes("node_modules/react/") || id.includes("node_modules/react-dom/")) return "react-vendor";
          if (id.includes("node_modules/motion/") || id.includes("node_modules/@motionone/")) return "motion";
          if (id.includes("node_modules/@radix-ui/")) return "radix-ui";
          if (id.includes("node_modules/@tanstack/")) return "query";
          // lucide-react is ~300kB unminified; isolate it so every page
          // that imports a single icon doesn't re-bundle the whole library
          if (id.includes("node_modules/lucide-react")) return "lucide";
          // Lexical editor — only used in admin; keep it out of public bundles
          if (id.includes("node_modules/lexical") || id.includes("node_modules/@lexical/")) return "lexical";
          // ── Public page splits ─────────────────────────────────────────
          // Each major public page gets its own chunk so the browser only
          // downloads what it needs for the current route.
          if (id.includes("src/pages/advertisers")) return "page-advertisers";
          if (id.includes("src/pages/about")) return "page-about";
          if (id.includes("src/pages/our-story")) return "page-our-story";
          if (id.includes("src/pages/press")) return "page-press";
          if (id.includes("src/pages/partners")) return "page-partners";
          if (id.includes("src/pages/wavhub-records")) return "page-wavhub-records";
          if (id.includes("src/pages/wavmerlaud")) return "page-wavmerlaud";
          if (id.includes("src/pages/contact-us")) return "page-contact-us";
          if (id.includes("src/pages/resources")) return "page-resources";
          if (id.includes("src/pages/Blog")) return "page-blog";
          if (id.includes("src/pages/BlogPostPage")) return "page-blog-post";
        }
      }
    }
  }
}, (resolvedConfig) => mergeViteConfig(resolvedConfig, {
  plugins: [hmrGatePlugin()]
})));