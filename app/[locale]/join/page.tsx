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
    path: "/join",
    title: t("joinTitle"),
    description: t("joinDescription"),
  });
}

export default async function JoinPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("join");

  const requirements = [
    t("requirement1"),
    t("requirement2"),
    t("requirement3"),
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
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="border border-border bg-panel p-5">
          <p className="font-mono text-[11px] uppercase tracking-widest text-copper">
            {t("contactLabel")}
          </p>
          <p className="mt-2 font-mono text-sm text-text">{t("contactValue")}</p>
        </div>
        <div className="border border-border bg-panel p-5">
          <p className="font-mono text-[11px] uppercase tracking-widest text-copper">
            {t("meetLabel")}
          </p>
          <p className="mt-2 font-mono text-sm text-text">{t("meetValue")}</p>
        </div>
      </div>

      <h2 className="mt-10 font-mono text-xs uppercase tracking-widest text-copper">
        {t("requirementsTitle")}
      </h2>
      <ul className="mt-4 space-y-2">
        {requirements.map((r) => (
          <li
            key={r}
            className="border border-border bg-panel px-4 py-3 text-sm leading-relaxed text-text-muted"
          >
            {r}
          </li>
        ))}
      </ul>
    </div>
  );
}
