import * as Sentry from "@sentry/nextjs";

// Edge runtime twin of sentry.server.config.ts — same env gate.
Sentry.init({
  dsn: process.env.SENTRY_DSN,
  enabled: Boolean(process.env.SENTRY_DSN),
  tracesSampleRate: 0,
});
