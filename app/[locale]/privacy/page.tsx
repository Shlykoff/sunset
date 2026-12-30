import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { type Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

// Sections in page order; the texts live in messages/*.json under "privacy".
const SECTIONS = [
  { key: "collect", paragraphs: ["collectBody"] },
  { key: "who", paragraphs: ["whoBody"] },
  { key: "analytics", paragraphs: ["analyticsBody", "analyticsOptOut"] },
  { key: "hosting", paragraphs: ["hostingBody"] },
  { key: "rights", paragraphs: ["rightsBody"] },
  { key: "changes", paragraphs: ["changesBody"] },
] as const;

function link(href: string) {
  return function Anchor(chunks: ReactNode) {
    return (
      <a href={href} className="underline underline-offset-2 hover:text-text">
        {chunks}
      </a>
    );
  };
}

const LINKS = {
  email: link("mailto:contact@shlykoff.com"),
  google: link("https://policies.google.com/technologies/partner-sites"),
  optout: link("https://tools.google.com/dlpage/gaoptout"),
  vercel: link("https://vercel.com/legal/privacy-policy"),
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return pageMetadata({
    locale: locale as Locale,
    path: "/privacy",
    title: t("privacyTitle"),
    description: t("privacyDescription"),
  });
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("privacy");

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="font-display text-3xl text-text sm:text-4xl">{t("title")}</h1>
      <p className="mt-3 font-mono text-xs text-text-muted">{t("updated")}</p>
      <p className="mt-6 text-sm leading-relaxed text-text-muted">{t("intro")}</p>

      {SECTIONS.map((section) => (
        <section key={section.key} className="mt-10">
          <h2 className="font-mono text-xs uppercase tracking-widest text-copper">
            {t(`${section.key}Title`)}
          </h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-sm leading-relaxed text-text-muted">
              {t.rich(paragraph, LINKS)}
            </p>
          ))}
        </section>
      ))}
    </div>
  );
}
