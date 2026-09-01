"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

/**
 * A Client Component on purpose: it reads its strings from the
 * `NextIntlClientProvider` in the locale layout instead of the request-scoped
 * `getTranslations()`. Reading the locale at request time here would opt the
 * whole `[slug]` segment out of static generation.
 */
export default function ProjectNotFound() {
  const t = useTranslations("projectDetail");
  const tc = useTranslations("common");

  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 sm:py-28">
      <p className="font-mono text-xs uppercase tracking-widest text-copper">
        404
      </p>
      <h1 className="mt-4 font-display text-3xl text-text sm:text-4xl">
        {t("notFoundTitle")}
      </h1>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-muted">
        {t("notFoundBody")}
      </p>

      <div className="mt-8">
        <Link
          href="/projects"
          className="inline-block border border-border bg-panel px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-text transition-colors hover:border-copper hover:text-copper"
        >
          ← {tc("backToProjects")}
        </Link>
      </div>
    </div>
  );
}
