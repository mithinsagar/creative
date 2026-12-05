import type { MetadataRoute } from "next";
import { samples } from "@/data/writing";
import { SITE_URL } from "@/lib/base";

// Required for `output: "export"`: emitted as a static file.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...samples.map((s) => ({
      url: `${SITE_URL}/writing/${s.slug}/`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
