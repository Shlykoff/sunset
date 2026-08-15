"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import LanguageSwitcher from "./LanguageSwitcher";

const NAV_ITEMS = [
  { href: "/", key: "home" },
  { href: "/projects", key: "projects" },
  { href: "/people", key: "people" },
  { href: "/timeline", key: "timeline" },
  { href: "/about", key: "about" },
  { href: "/join", key: "join" },
] as const;

export default function SiteHeader() {
  const t = useTranslations("nav");
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-display text-lg tracking-tight text-text">
            SUNSET
          </span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
            {"// Sejong"}
          </span>
        </Link>

        <nav aria-label="Primary" className="flex flex-wrap items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`px-3 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                  isActive
                    ? "text-copper"
                    : "text-text-muted hover:text-text"
                }`}
              >
                {t(item.key)}
              </Link>
            );
          })}
        </nav>

        <LanguageSwitcher />
      </div>
    </header>
  );
}
