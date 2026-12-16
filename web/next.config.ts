import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs/config";

import { csp } from "./src/lib/csp";

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(self), geolocation=()",
  },
  { key: "Content-Security-Policy", value: csp },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  // Produces a minimal self-contained server (.next/standalone/server.js)
  // so the app can run on Fly.io from a plain `node server.js`.
  // Desktop (Tauri) builds bundle a static export instead:
  // LP_DESKTOP_EXPORT=1 switches the output to 'export'. The normal
  // Vercel build is untouched (output stays 'standalone').
  output: process.env.LP_DESKTOP_EXPORT === "1" ? "export" : "standalone",
  // No framework fingerprint header on live responses.
  poweredByHeader: false,
  // The /api/local-runner download route reads web/local-runner/runner.py
  // from disk at request time; the file is never imported, so the file
  // tracer would not ship it without this.
  outputFileTracingIncludes: {
    "/api/local-runner": ["./local-runner/runner.py"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

// Sentry build wrapping: source-map upload only when the owner
// provides SENTRY_AUTH_TOKEN (+ org/project); otherwise silent and
// upload-free, and the runtime SDK stays disabled without a DSN.
export default withSentryConfig(nextConfig, {
  silent: true,
  sourcemaps: { disable: !process.env.SENTRY_AUTH_TOKEN },
  telemetry: false,
});

