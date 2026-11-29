import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Streams web/local-runner/runner.py so the editor's "Download
// runner.py" button is one click — no raw-GitHub dance, no copy of
// the file in public/ (that would drift). The file is pulled into
// the route's deployment bundle via outputFileTracingIncludes in
// next.config.ts; without that, the file tracer would not ship it
// (it is never imported).
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const bytes = await readFile(join(process.cwd(), "local-runner", "runner.py"));
    return new Response(bytes, {
      headers: {
        "Content-Type": "text/x-python; charset=utf-8",
        "Content-Disposition": 'attachment; filename="runner.py"',
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return new Response("runner.py is not available on this deployment", { status: 404 });
  }
}
