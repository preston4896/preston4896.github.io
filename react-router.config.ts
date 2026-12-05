import type { Config } from "@react-router/dev/config";

export default {
  ssr: false,
  prerender: ["/", "/tech", "/portfolio", "/projects", "/blog", "/contact"],
  future: {
    v8_middleware: true,
    v8_splitRouteModules: true,
    v8_viteEnvironmentApi: true,
    v8_passThroughRequests: true,
    v8_trailingSlashAwareDataRequests: false,
  },
} satisfies Config;
