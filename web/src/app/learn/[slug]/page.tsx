import { getLearnReference, getLearnTutorial } from "@/lib/learn/index";
import LessonClient from "./LessonClient";

// Server wrapper: the lesson text renders into the initial HTML, so
// crawlers (and first paint) get the real content instead of a
// loading skeleton. Interactivity stays in LessonClient. Test pages
// pass no initial data — they are noindex and their question bank
// should not ship in the HTML.
export default async function LearnTopicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const isTest = slug.includes("-test-") || slug.startsWith("python-test");
  const tutorial = isTest ? null : await getLearnTutorial(slug);
  const reference = tutorial ? null : await getLearnReference(slug);
  return (
    <LessonClient
      key={slug}
      initialTutorial={tutorial}
      initialReference={reference}
    />
  );
}
