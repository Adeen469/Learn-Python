import type { Metadata } from "next";
import type { ReactNode } from "react";

// Own metadata so this page is not indexed as a copy of the
// homepage (it used to inherit the root title/canonical "/").
export const metadata: Metadata = {
  title: "Settings — Learn Python",
  description: "Your Learn Python account and app settings.",
  alternates: { canonical: "/settings" },
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
