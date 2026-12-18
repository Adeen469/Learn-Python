"use client";

import dynamic from "next/dynamic";

// VirtualTutor (1458 lines) + OfflineWarmer are not needed for first
// paint or for crawlers: code-split them out of every page's initial
// bundle. They still mount immediately after hydration.
const VirtualTutor = dynamic(
  () => import("@/components/VirtualTutor").then((m) => m.VirtualTutor),
  { ssr: false },
);
const OfflineWarmer = dynamic(() => import("@/components/OfflineWarmer"), {
  ssr: false,
});

export default function DeferredChrome() {
  return (
    <>
      <OfflineWarmer />
      <VirtualTutor />
    </>
  );
}
