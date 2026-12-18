import type { Metadata } from "next";
import type { ReactNode } from "react";

// Own metadata so this page is not indexed as a copy of the
// homepage (it used to inherit the root title/canonical "/").
export const metadata: Metadata = {
  title: "Offline — Learn Python",
  description: "You are offline. Downloaded Learn Python lessons still work.",
  alternates: { canonical: "/offline" },
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
