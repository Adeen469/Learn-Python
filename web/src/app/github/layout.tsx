import type { Metadata } from "next";
import type { ReactNode } from "react";

// Own metadata so this page is not indexed as a copy of the
// homepage (it used to inherit the root title/canonical "/").
export const metadata: Metadata = {
  title: "GitHub — Learn Python",
  description: "Connect GitHub and save your Python projects from Learn Python.",
  alternates: { canonical: "/github" },
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
