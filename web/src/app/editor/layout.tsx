import type { Metadata } from "next";
import type { ReactNode } from "react";

// Own metadata so this page is not indexed as a copy of the
// homepage (it used to inherit the root title/canonical "/").
export const metadata: Metadata = {
  title: "Python Code Editor — Learn Python",
  description: "Write and run Python in your browser with the free Learn Python editor. Works offline.",
  alternates: { canonical: "/editor" },
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
