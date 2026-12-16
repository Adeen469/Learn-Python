import Link from "next/link";
import type { ReactNode } from "react";

// Shared shell for the legal pages (/privacy, /terms). English only
// for now — legal text is not machine-translated.
export const LEGAL_CONTACT_EMAIL = "mr.adeen946@gmail.com";
export const LEGAL_UPDATED = "16 December 2026";

export default function LegalPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10">
      <Link href="/" className="text-sm text-neutral-400 hover:text-white">
        ← Learn Python
      </Link>
      <h1 className="mt-6 text-3xl font-semibold text-white">{title}</h1>
      <p className="mt-2 text-sm text-neutral-500">
        Last updated: {LEGAL_UPDATED}
      </p>
      <div className="mt-8 space-y-6 text-sm leading-relaxed text-neutral-300 [&_h2]:text-base [&_h2]:font-semibold [&_h2]:text-white [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5 [&_a]:text-white [&_a]:underline">
        {children}
      </div>
      <p className="mt-10 border-t border-neutral-800 pt-4 text-sm text-neutral-500">
        <Link href="/privacy" className="hover:text-white">
          Privacy Policy
        </Link>
        {" · "}
        <Link href="/terms" className="hover:text-white">
          Terms of Use
        </Link>
      </p>
    </main>
  );
}
