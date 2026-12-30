
const productionOrigin = "https://www.tooltara.pdftara.com";

const configured = new URL(
  process.env.NEXT_PUBLIC_APP_URL || productionOrigin
);

// Preview deployment URLs are never used as public canonical URLs.
export const siteOrigin = configured.hostname.endsWith(".pages.dev")
  ? productionOrigin
  : productionOrigin;

/**
 * Generate canonical URL for localized application routes.
 */
export function pageUrl(locale: string, path: string): string {
  const route = path
    .split(/[?#]/, 1)[0]!
    .replace(/^\/+|\/+$/g, "");

  return `${siteOrigin}/${locale}${route ? "/" + route : ""}`;
}
