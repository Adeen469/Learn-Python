import * as Sentry from "@sentry/nextjs";

// Error tracking, env-gated: with no SENTRY_DSN set this is a
// no-op, so the site runs exactly as before until the owner adds
// the DSN in Vercel. No PII: sendDefaultPii stays off.
Sentry.init({
  dsn: process.env.SENTRY_DSN,
  enabled: Boolean(process.env.SENTRY_DSN),
  tracesSampleRate: 0,
});
