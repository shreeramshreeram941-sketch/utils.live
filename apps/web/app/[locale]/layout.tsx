
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import type { AbstractIntlMessages } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { ToolPreferenceMigration } from "@/components/providers/tool-preference-migration";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { ToastProvider } from "@/components/providers/toast-provider";
import { KeyboardProvider } from "@/components/providers/keyboard-provider";
import { StartupGuard } from "@/components/layout/startup-guard";
import { StartupNotice } from "@/components/layout/startup-notice";
import { releaseId } from "@/lib/release-id";
import { GlobalSearch } from "@/components/search/global-search";
import { getToolCountLabel } from "@/lib/tools/get-tool";
import { workspaceMessages } from "@/i18n/workspace-messages";
import { routing } from "@/i18n/routing";
import "../globals.css";

const SITE_URL = "https://www.tooltara.pdftara.com";
const SITE_NAME = "ToolTara";

const sans = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--type-sans",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--type-code",
});

const toolCountLabel = getToolCountLabel();

export function generateStaticParams(): Array<{ locale: string }> {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfcfb" },
    { media: "(prefers-color-scheme: dark)", color: "#101515" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  applicationName: SITE_NAME,

  title: {
    default: "ToolTara - Free Online Tools for Everyday Tasks",
    template: "%s | ToolTara",
  },

  description:
    "ToolTara is a free online tools platform featuring useful developer, text, JSON, SEO, image, encoding, conversion and productivity tools. Use online tools easily with a fast and simple experience.",

  keywords: [
    "ToolTara",
    "free online tools",
    "online tools",
    "free web tools",
    "developer tools",
    "online developer tools",
    "JSON formatter",
    "JSON validator",
    "JSON formatter online",
    "text tools",
    "text converter",
    "SEO tools",
    "image tools",
    "image converter",
    "base64 encoder",
    "base64 decoder",
    "UUID generator",
    "regex tester",
    "MD5 hash generator",
    "SHA256 generator",
    "JWT decoder",
    "URL encoder decoder",
    "online calculators",
    "free productivity tools",
  ],

  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "technology",

  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && {
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    },
  }),

  alternates: {
    canonical: SITE_URL,
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "ToolTara - Free Online Tools for Everyone",
    description:
      "Discover free online tools for developers, text, JSON, SEO, images, conversions and everyday productivity. Simple and easy-to-use tools in one place.",
    images: [
      {
        url: "/og/default.png",
        width: 1200,
        height: 630,
        alt: "ToolTara - Free Online Tools Platform",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "ToolTara - Free Online Tools",
    description:
      "Explore free online developer, text, JSON, SEO, image and productivity tools on ToolTara.",
    images: [
      {
        url: "/og/default.png",
        width: 1200,
        height: 630,
        alt: "ToolTara - Free Online Tools",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps): Promise<React.ReactElement> {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages: AbstractIntlMessages = (
    (await import(`@/messages/${locale}.json`)) as {
      default: AbstractIntlMessages;
    }
  ).default;

  const {
    toolMeta: _toolMeta,
    categoryMeta: _categoryMeta,
    subgroupMeta: _subgroup,
    categoryGroups: _groups,
    metadata: _metadata,
    footer: _footer,
    marketing,
    home,
    ...shared
  } = messages;

  const { hero, toolDemo } = home as AbstractIntlMessages;

  const { form } = (marketing as AbstractIntlMessages)
    .contact as AbstractIntlMessages;

  const recovery = (messages.editor as AbstractIntlMessages).recovery as {
    page: string;
    open: string;
  };

  const clientMessages = {
    ...shared,
    tools: workspaceMessages(messages),
    home: { hero, toolDemo },
    marketing: { contact: { form } },
  } as AbstractIntlMessages;

  return (
    <html
      lang={locale}
      data-page-build={releaseId()}
      className={`${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <StartupGuard />
      </head>

      <body className="font-sans antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <StartupNotice page={recovery.page} open={recovery.open} />

        <NextIntlClientProvider locale={locale} messages={clientMessages}>
          <ToolPreferenceMigration />

          <ThemeProvider>
            <KeyboardProvider>
              {children}
              <GlobalSearch key={locale} />
              <ToastProvider />
            </KeyboardProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
