import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { type Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import timeline from "@/content/timeline.json";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return pageMetadata({
    locale: locale as Locale,
    path: "/timeline",
    title: t("timelineTitle"),
    description: t("timelineDescription"),
  });
}

export default async function TimelinePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("timeline");
  const loc = locale as "en" | "ko";

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="font-mono text-xs uppercase tracking-widest text-copper">
        {t("eyebrow")}
      </p>
      <h1 className="mt-4 font-display text-3xl text-text sm:text-4xl">
        {t("title")}
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-muted">
        {t("subtitle")}
      </p>

      <ol className="mt-10 space-y-0 border-l border-border pl-6">
        {timeline.map((entry) => (
          <li key={entry.date} className="relative pb-8 last:pb-0">
            <span
              aria-hidden="true"
              className="absolute -left-[29px] top-1 h-2 w-2 rounded-full bg-copper"
            />
            <p className="font-mono text-xs uppercase tracking-wider text-copper">
              {entry.date}
            </p>
            <h2 className="mt-1 font-display text-lg text-text">
              {entry[loc].title}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-text-muted">
              {entry[loc].body}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
