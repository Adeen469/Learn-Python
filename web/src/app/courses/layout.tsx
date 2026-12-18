import type { Metadata } from "next";
import type { ReactNode } from "react";

// Own metadata so this page is not indexed as a copy of the
// homepage (it used to inherit the root title/canonical "/").
export const metadata: Metadata = {
  title: "Python Video Courses — Learn Python",
  description: "Free Python video courses with offline practice on Learn Python.",
  alternates: { canonical: "/courses" },
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
