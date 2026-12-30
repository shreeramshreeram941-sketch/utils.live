
import type { Metadata } from "next";
import { buildAlternates } from "@/lib/alternates";
import { siteOrigin } from "@/lib/page-url";

const SITE_NAME = "ToolTara";

interface PageDetails {
  locale: string;
  path: string;
  title: string;
  description: string;
  keywords?: Metadata["keywords"];
  image?: string;
  publishedAt?: string;
}

/**
 * Generate SEO metadata for ToolTara pages.
 * Supports localized canonical URLs and social sharing.
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  keywords,
  image = "/og/default.png",
  publishedAt,
}: PageDetails): Metadata {
  const alternates = buildAlternates(locale, path);

  const fullTitle =
    path === "/"
      ? `${SITE_NAME} | ${title}`
      : `${title} | ${SITE_NAME}`;

  const imageUrl = new URL(image, siteOrigin).toString();

  const images = [
    {
      url: imageUrl,
      width: 1200,
      height: 630,
      alt: `${title} - ${SITE_NAME}`,
    },
  ];

  return {
    title: {
      absolute: fullTitle,
    },

    description,

    ...(keywords ? { keywords } : {}),

    alternates,

    openGraph: {
      type: publishedAt ? "article" : "website",
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url: alternates.canonical,
      images,

      ...(publishedAt
        ? { publishedTime: publishedAt }
        : {}),
    },

    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images,
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
      },
    },
  };
}
