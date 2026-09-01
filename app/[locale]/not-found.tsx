import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 sm:py-28">
      <p className="font-mono text-xs uppercase tracking-widest text-copper">
        {t("code")}
      </p>
      <h1 className="mt-4 font-display text-3xl text-text sm:text-4xl">
        {t("title")}
      </h1>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-muted">
        {t("body")}
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="border border-border bg-panel px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-text transition-colors hover:border-copper hover:text-copper"
        >
          {t("backHome")}
        </Link>
        <Link
          href="/projects"
          className="border border-border bg-panel px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-text transition-colors hover:border-copper hover:text-copper"
        >
          {t("browseArchive")} →
        </Link>
      </div>
    </div>
  );
}
