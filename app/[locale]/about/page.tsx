import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { type Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return pageMetadata({
    locale: locale as Locale,
    path: "/about",
    title: t("aboutTitle"),
    description: t("aboutDescription"),
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");

  const values = [
    { title: t("value1Title"), body: t("value1Body") },
    { title: t("value2Title"), body: t("value2Body") },
    { title: t("value3Title"), body: t("value3Body") },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="font-mono text-xs uppercase tracking-widest text-copper">
        {t("eyebrow")}
      </p>
      <h1 className="mt-4 font-display text-3xl text-text sm:text-4xl">
        {t("title")}
      </h1>

      <div className="mt-6 space-y-4 text-sm leading-relaxed text-text-muted">
        <p>{t("body1")}</p>
        <p>{t("body2")}</p>
        <p>{t("body3")}</p>
      </div>

      <h2 className="mt-12 font-mono text-xs uppercase tracking-widest text-copper">
        {t("sectionValuesTitle")}
      </h2>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {values.map((v) => (
          <div key={v.title} className="border border-border bg-panel p-5">
            <h3 className="font-display text-sm text-text">{v.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-text-muted">
              {v.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
