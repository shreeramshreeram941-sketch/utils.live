
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/utils";

interface FooterProps {
  className?: string;
}

export async function Footer({
  className,
}: FooterProps): Promise<React.ReactElement> {
  const t = await getTranslations("footer");
  const nav = await getTranslations("common.nav");

  return (
    <footer
      className={cn("bg-card border-t", className)}
      aria-label="ToolTara website footer"
    >
      <div className="site-width py-8 md:py-12">

        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-[2fr_1fr_1fr] lg:gap-12">

          {/* ToolTara Brand */}
          <div className="col-span-full md:col-span-1">
            <Link
              href="/"
              className="mb-4 inline-flex items-center no-underline"
              aria-label="ToolTara Home"
            >
              <span className="text-2xl font-extrabold tracking-tight">
                Tool<span className="text-primary">Tara</span>
              </span>
            </Link>

            <p className="text-muted-foreground mb-3 max-w-sm text-sm leading-6">
              ToolTara is a free online tools platform offering
              700+ useful tools across 34+ categories. Create,
              convert, format, calculate and manage your tasks
              with fast, easy-to-use browser-based tools.
            </p>

            <p className="text-muted-foreground text-sm">
              Free Online Tools. Simple, Fast & Easy.
            </p>

            <p className="text-muted-foreground mt-3 text-xs">
              Website: www.tooltara.pdftara.com
            </p>
          </div>

          {/* Product Links */}
          <nav aria-label="ToolTara products">
            <h2 className="mb-3 text-[13px] font-semibold">
              Explore Tools
            </h2>

            <ul className="space-y-2">
              <li>
                <Link
                  href="/tools"
                  className="text-muted-foreground hover:text-primary text-sm no-underline transition-colors"
                >
                  {t("links.allTools")}
                </Link>
              </li>

              <li>
                <Link
                  href="/blog"
                  className="text-muted-foreground hover:text-primary text-sm no-underline transition-colors"
                >
                  {nav("guides")}
                </Link>
              </li>
            </ul>
          </nav>

          {/* Company Links */}
          <nav aria-label="About ToolTara">
            <h2 className="mb-3 text-[13px] font-semibold">
              Company
            </h2>

            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-muted-foreground hover:text-primary text-sm no-underline transition-colors"
                >
                  {t("links.about")}
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="text-muted-foreground hover:text-primary text-sm no-underline transition-colors"
                >
                  {t("links.contact")}
                </Link>
              </li>
            </ul>
          </nav>

        </div>

        {/* Copyright */}
        <div className="border-t mt-8 pt-5">
          <p className="text-muted-foreground text-center text-xs">
            © {new Date().getFullYear()} ToolTara.
            All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
