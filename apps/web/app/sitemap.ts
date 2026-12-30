
import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { buildAlternates } from "@/lib/alternates";
import { allPosts } from "@/lib/blog";
import {
  getAllToolCards,
  getCategorySummaries,
} from "@/lib/tools/get-tool";

export const dynamic = "force-static";

const SITE_URL = "https://www.tooltara.pdftara.com";

// Update these dates only when the corresponding content actually changes.
const catalogCopyUpdated = "2026-12-29";
const toolContentUpdated = "2026-12-29";
const aboutUpdated = "2026-12-29";

const highTrafficTools = new Set([
  "encoding/base64-decode",
  "encoding/base64-encode",
  "json/formatter",
  "identifiers/uuid-v4-generator",
  "regex/regex-tester",
  "crypto/md5-hash",
  "crypto/sha256-hash",
  "jwt/jwt-decoder",
  "encoding/url-encode",
  "encoding/url-decode",
]);

type Page = Pick<
  MetadataRoute.Sitemap[number],
  "changeFrequency" | "priority" | "lastModified"
> & {
  path: string;
};

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: Page[] = [
    {
      path: "/",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      path: "/tools",
      lastModified: catalogCopyUpdated,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      path: "/about",
      lastModified: aboutUpdated,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      path: "/contact",
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      path: "/blog",
      changeFrequency: "weekly",
      priority: 0.7,
    },

    ...allPosts.map(
      (post): Page => ({
        path: `/blog/${post.slug}`,
        lastModified: post.publishedAt,
        changeFrequency: "monthly",
        priority: 0.6,
      })
    ),

    ...getCategorySummaries().map(
      (category): Page => ({
        path: category.href,
        lastModified: catalogCopyUpdated,
        changeFrequency: "weekly",
        priority: 0.8,
      })
    ),

    ...getAllToolCards().map(
      (tool): Page => ({
        path: tool.href,
        lastModified: toolContentUpdated,
        changeFrequency: "weekly",
        priority: highTrafficTools.has(tool.id)
          ? 0.9
          : 0.75,
      })
    ),
  ];

  const sitemapEntries = locales.flatMap((locale) =>
    pages.map(({ path, ...metadata }) => {
      const { canonical, languages } = buildAlternates(
        locale,
        path
      );

      return {
        url: canonical.startsWith("http")
          ? canonical
          : new URL(canonical, SITE_URL).toString(),

        alternates: {
          languages,
        },

        ...metadata,
      };
    })
  );

  // Remove duplicate URLs if any route appears more than once.
  return Array.from(
    new Map(
      sitemapEntries.map((entry) => [entry.url, entry])
    ).values()
  );
}
