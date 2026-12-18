import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { ALL_LEARN_TOPICS } from "@/lib/learn/sidebar";

// Dynamic sitemap: only URLs a guest (and Googlebot) can actually
// open and that should rank. Gated pages (/courses, /editor,
// /github), redirects (/modules), thin placeholders
// (/logic-builder) and Take-a-Test pages stay out — listing URLs
// robots disallows or that carry no lesson text only wastes crawl
// budget. No lastModified: we have no real per-lesson dates, and a
// fake deploy timestamp on every URL is ignored by Google anyway.
export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/privacy`, changeFrequency: "monthly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, changeFrequency: "monthly", priority: 0.3 },
  ];
  const lessonPages: MetadataRoute.Sitemap = ALL_LEARN_TOPICS.filter(
    (t) => !t.slug.includes("-test-") && !t.slug.startsWith("python-test"),
  ).map((t) => ({
    url: `${SITE_URL}/learn/${t.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));
  return [...staticPages, ...lessonPages];
}
