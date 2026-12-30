
import type { ToolMeta } from "@utils-live/tools";
import { pageUrl, siteOrigin } from "@/lib/page-url";
import { getToolCountLabel } from "@/lib/tools/get-tool";

const SITE_NAME = "ToolTara";
const SITE_URL = "https://www.tooltara.pdftara.com";
const SITE_DESCRIPTION =
  "ToolTara is a free online tools platform offering developer tools, JSON tools, text tools, SEO utilities, encoders, converters and productivity tools in one place.";

export interface SoftwareApplicationSchema {
  "@context": "https://schema.org";
  "@type": "SoftwareApplication";
  name: string;
  description: string;
  applicationCategory: "DeveloperApplication" | "UtilitiesApplication";
  operatingSystem: "Any";
  offers: {
    "@type": "Offer";
    price: "0";
    priceCurrency: "USD";
  };
  url: string;
  image: string;
  isAccessibleForFree: boolean;
  publisher: {
    "@type": "Organization";
    name: string;
    url: string;
  };
}

export interface BreadcrumbListSchema {
  "@context": "https://schema.org";
  "@type": "BreadcrumbList";
  itemListElement: BreadcrumbItem[];
}

export interface BreadcrumbItem {
  "@type": "ListItem";
  position: number;
  name: string;
  item?: string;
}

export interface WebsiteSchema {
  "@context": "https://schema.org";
  "@type": "WebSite";
  name: string;
  alternateName: string;
  description: string;
  url: string;
  potentialAction?: {
    "@type": "SearchAction";
    target: {
      "@type": "EntryPoint";
      urlTemplate: string;
    };
    "query-input": string;
  };
}

export interface OrganizationSchema {
  "@context": "https://schema.org";
  "@type": "Organization";
  name: string;
  alternateName: string;
  url: string;
  description: string;
  logo?: string;
}

export function generateToolJsonLd(
  locale: string,
  tool: Pick<ToolMeta, "id" | "name" | "description">
): SoftwareApplicationSchema {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.name,
    description: tool.description,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    url: pageUrl(locale, `/tools/${tool.id}`),
    image: `${siteOrigin}/og/${tool.id}.png`,
    isAccessibleForFree: true,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

export function generateBreadcrumbJsonLd(
  locale: string,
  items: Array<{ label: string; href?: string }>
): BreadcrumbListSchema {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href && {
        item: pageUrl(locale, item.href),
      }),
    })),
  };
}

export function generateWebsiteJsonLd(
  locale: string
): WebsiteSchema {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    alternateName: "ToolTara Online Tools",
    description: `${getToolCountLabel()} free online tools for developers, text, JSON, SEO, conversions and everyday tasks.`,
    url: pageUrl(locale, "/"),
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${pageUrl(locale, "/tools")}?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function generateOrganizationJsonLd(
  locale: string
): OrganizationSchema {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    alternateName: "ToolTara Online Tools Platform",
    url: pageUrl(locale, "/"),
    description: SITE_DESCRIPTION,
    logo: `${SITE_URL}/logo.png`,
  };
}

export function getToolBreadcrumbs(
  category: string,
  categoryName: string,
  toolName: string
): Array<{ label: string; href?: string }> {
  return [
    { label: "Home", href: "/" },
    { label: "Tools", href: "/tools" },
    { label: categoryName, href: `/tools/${category}` },
    { label: toolName },
  ];
}

export interface ItemListSchema {
  "@context": "https://schema.org";
  "@type": "ItemList";
  name: string;
  description: string;
  url: string;
  numberOfItems: number;
  itemListElement: Array<{
    "@type": "ListItem";
    position: number;
    name: string;
    description: string;
    url: string;
  }>;
}

export function generateCategoryItemListJsonLd(
  locale: string,
  categoryId: string,
  categoryName: string,
  categoryDescription: string,
  tools: Array<{
    id: string;
    name: string;
    description: string;
  }>
): ItemListSchema {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: categoryName,
    description: categoryDescription,
    url: pageUrl(locale, `/tools/${categoryId}`),
    numberOfItems: tools.length,
    itemListElement: tools.slice(0, 20).map((tool, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: tool.name,
      description: tool.description,
      url: pageUrl(locale, `/tools/${tool.id}`),
    })),
  };
}

export function getCategoryBreadcrumbs(
  categoryName: string
): Array<{ label: string; href?: string }> {
  return [
    { label: "Home", href: "/" },
    { label: "Tools", href: "/tools" },
    { label: categoryName },
  ];
}
