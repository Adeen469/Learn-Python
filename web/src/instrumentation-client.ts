import * as Sentry from "@sentry/nextjs";

// Browser error tracking, env-gated on NEXT_PUBLIC_SENTRY_DSN.
// Unset = disabled, zero behaviour change. No session replay, no
// PII — errors only.
Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  enabled: Boolean(process.env.NEXT_PUBLIC_SENTRY_DSN),
  tracesSampleRate: 0,
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
