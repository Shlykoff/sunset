"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { useParams } from "next/navigation";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const params = useParams();
  const t = useTranslations("languageSwitcher");

  return (
    <div
      role="group"
      aria-label={t("label")}
      className="flex items-center border border-border font-mono text-xs uppercase tracking-wider"
    >
      {routing.locales.map((loc, i) => (
        <button
          key={loc}
          type="button"
          aria-current={loc === locale ? "true" : undefined}
          onClick={() =>
            router.replace(
              // @ts-expect-error -- TypeScript validates that `params` only
              // contains known params for the given `pathname`. Since the
              // two always match for the current route, this is safe.
              { pathname, params },
              { locale: loc },
            )
          }
          className={`px-2.5 py-1.5 transition-colors ${
            i > 0 ? "border-l border-border" : ""
          } ${
            loc === locale
              ? "bg-panel-2 text-copper"
              : "text-text-muted hover:text-text"
          }`}
        >
          {loc}
        </button>
      ))}
    </div>
  );
}
