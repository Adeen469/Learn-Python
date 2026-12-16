"use client";

import { useState } from "react";
import Link from "next/link";
import { Download, Loader2, Trash2 } from "lucide-react";

// Privacy section of Settings: data export, account deletion
// (email-code step-up, same pattern as repo deletion), and links
// to the legal pages. English labels — legal text is not
// machine-translated.
export default function AccountDataSettings() {
  const [busy, setBusy] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [codeSentTo, setCodeSentTo] = useState<string | null>(null);
  const [code, setCode] = useState("");

  async function handleExport() {
    setBusy("export");
    setNote(null);
    try {
      const res = await fetch("/api/account/export");
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        setNote(body?.error ?? "Export failed. Please try again.");
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "learn-python-data.json";
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      setNote("Export failed. Please try again.");
    } finally {
      setBusy(null);
    }
  }

  async function handleSendCode() {
    setBusy("send");
    setNote(null);
    try {
      const res = await fetch("/api/account/delete/send-code", {
        method: "POST",
      });
      const body = (await res.json().catch(() => null)) as {
        sent?: boolean;
        email?: string;
        error?: string;
      } | null;
      if (!res.ok || !body?.sent) {
        setNote(body?.error ?? "Could not send the email. Please try again.");
        return;
      }
      setCodeSentTo(body.email ?? "your email");
    } catch {
      setNote("Could not send the email. Please try again.");
    } finally {
      setBusy(null);
    }
  }

  async function handleDelete() {
    setBusy("delete");
    setNote(null);
    try {
      const res = await fetch("/api/account/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: code.trim() }),
      });
      const body = (await res.json().catch(() => null)) as {
        success?: boolean;
        error?: string;
      } | null;
      if (!res.ok || !body?.success) {
        setNote(body?.error ?? "Deletion failed. Please try again.");
        return;
      }
      window.location.href = "/";
    } catch {
      setNote("Deletion failed. Please try again.");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-950 p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm text-white">Export my data</p>
          <p className="mt-0.5 text-xs text-neutral-400">
            Download everything stored about your account as JSON.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void handleExport()}
          disabled={busy !== null}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-neutral-800 bg-black px-3 py-2 text-xs text-neutral-300 transition hover:border-neutral-600 hover:text-white disabled:opacity-50"
        >
          {busy === "export" ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Download className="h-3.5 w-3.5" />
          )}
          Export
        </button>
      </div>

      <div className="mt-4 border-t border-neutral-800 pt-4">
        <p className="text-sm text-white">Delete my account</p>
        <p className="mt-0.5 text-xs text-neutral-400">
          Permanently deletes your account, progress, saved keys and tokens.
          This cannot be undone. We email you a code to confirm.
        </p>
        {codeSentTo === null ? (
          <button
            type="button"
            onClick={() => void handleSendCode()}
            disabled={busy !== null}
            className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-red-900 bg-black px-3 py-2 text-xs text-red-400 transition hover:border-red-700 hover:text-red-300 disabled:opacity-50"
          >
            {busy === "send" ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Trash2 className="h-3.5 w-3.5" />
            )}
            Email me a deletion code
          </button>
        ) : (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder={`6-digit code sent to ${codeSentTo}`}
              className="min-w-0 flex-1 rounded-lg border border-neutral-800 bg-black px-3 py-2 text-sm text-white placeholder:text-neutral-500"
            />
            <button
              type="button"
              onClick={() => void handleDelete()}
              disabled={busy !== null || code.trim().length < 6}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-red-900 bg-red-950 px-3 py-2 text-xs text-red-300 transition hover:border-red-700 disabled:opacity-50"
            >
              {busy === "delete" && (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              )}
              Delete forever
            </button>
          </div>
        )}
      </div>

      {note && <p className="mt-3 text-xs text-amber-400">{note}</p>}

      <p className="mt-4 border-t border-neutral-800 pt-3 text-xs text-neutral-500">
        <Link href="/privacy" className="hover:text-white">
          Privacy Policy
        </Link>
        {" · "}
        <Link href="/terms" className="hover:text-white">
          Terms of Use
        </Link>
      </p>
    </div>
  );
}
