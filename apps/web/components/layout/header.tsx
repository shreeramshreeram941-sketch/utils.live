
"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { BookOpen, LayoutGrid, Search } from "lucide-react";
import { Wordmark } from "./wordmark";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { KeyboardShortcut } from "@/components/shared/keyboard-shortcut";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { useKeyboard } from "@/components/providers/keyboard-provider";
import { cn } from "@/lib/utils";

interface HeaderProps {
  onSearchClick?: () => void;
  className?: string;
}

export function Header({
  onSearchClick,
  className,
}: HeaderProps): React.ReactElement {
  const t = useTranslations("header");
  const pathname = usePathname();
  const home = pathname === "/";
  const tNav = useTranslations("common.nav");
  const { setSearchOpen } = useKeyboard();

  const handleSearchClick =
    onSearchClick ?? (() => setSearchOpen(true));

  return (
    <header
      className={cn(
        "bg-card/95 sticky top-0 z-40 w-full border-b backdrop-blur-lg",
        className
      )}
    >
      <div className="site-width flex h-[var(--header-height)] items-center justify-between">
        {/* Mobile Navigation + ToolTara Brand */}
        <div className="flex h-full items-center gap-2 md:gap-7 lg:gap-9">
          <MobileNav
            key={pathname}
            className="-ml-2"
            onSearch={handleSearchClick}
          />

          <Link
            href="/"
            prefetch={false}
            className="flex items-center gap-2"
            aria-label="ToolTara home"
          >
            <Wordmark />
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden h-full items-center gap-1 md:flex"
          >
            {[
              {
                href: "/tools",
                label: tNav("tools"),
                icon: LayoutGrid,
              },
              {
                href: "/blog",
                label: tNav("guides"),
                icon: BookOpen,
              },
            ].map(({ href, label, icon: Icon }) => {
              const active =
                pathname === href ||
                pathname.startsWith(href + "/");

              return (
                <Link
                  key={href}
                  href={href}
                  prefetch={false}
                  aria-current={
                    active
                      ? pathname === href
                        ? "page"
                        : "location"
                      : undefined
                  }
                  className={cn(
                    "inline-flex h-9 items-center gap-2 rounded-lg px-3 text-sm font-[550] transition-colors",
                    active
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  <Icon
                    aria-hidden="true"
                    className="size-4"
                  />
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Search + Theme */}
        <div className="flex items-center gap-0.5 md:gap-2">
          {!home && (
            <>
              <Button
                variant="outline"
                size="sm"
                className="text-muted-foreground bg-background border-border hidden w-48 items-center justify-start gap-2 md:flex lg:w-72"
                onClick={handleSearchClick}
                aria-label={t("searchAriaLabel")}
                aria-haspopup="dialog"
              >
                <Search className="h-4 w-4" />
                <span className="flex-1 truncate text-left">
                  {t("searchToolsPlaceholder")}
                </span>
                <KeyboardShortcut
                  keys={["meta", "k"]}
                  size="sm"
                  className="hidden lg:flex"
                />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="h-11 w-11 touch-manipulation md:hidden"
                onClick={handleSearchClick}
                aria-label={t("searchMobileAriaLabel")}
                aria-haspopup="dialog"
              >
                <Search className="h-5 w-5" />
              </Button>
            </>
          )}

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
