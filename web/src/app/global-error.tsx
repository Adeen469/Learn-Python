"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

// Root error boundary: report to Sentry (no-op without a DSN),
// then show a plain recovery screen.
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-black text-white">
        <div className="px-4 text-center">
          <h1 className="text-xl font-semibold">Something went wrong</h1>
          <p className="mt-2 text-sm text-neutral-400">
            The error has been noted. Try again in a moment.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-4 rounded-lg border border-neutral-700 px-4 py-2 text-sm hover:border-neutral-500"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
