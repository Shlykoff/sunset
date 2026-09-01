import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";

/**
 * Canonical origin used for absolute URLs in metadata (OG images, hreflang).
 * Vercel exposes the production domain at build time; the literal is the
 * fallback so a local `next build` still emits usable absolute URLs.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://sunset-sejong.vercel.app");

export const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "SUNSET // Engineering Collective — Sejong University",
};

const OG_LOCALE: Record<Locale, string> = {
  en: "en_US",
  ko: "ko_KR",
};

/**
 * Builds the per-page metadata: canonical + hreflang for every locale, plus the
 * Open Graph / Twitter block so shared links render a card.
 *
 * `path` is the locale-independent route ("" for home, "/projects/ecg-shield").
 */
export function pageMetadata({
  locale,
  path = "",
  title,
  description,
}: {
  locale: Locale;
  path?: string;
  title: Metadata["title"];
  description: string;
}): Metadata {
  const languages = Object.fromEntries(
    routing.locales.map((loc) => [loc, `/${loc}${path}`]),
  );

  // `title` may carry an `absolute` override; Open Graph needs a plain string.
  const ogTitle =
    typeof title === "string" ? title : (title as { absolute: string }).absolute;

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: {
        ...languages,
        "x-default": `/${routing.defaultLocale}${path}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: "SUNSET",
      url: `/${locale}${path}`,
      title: ogTitle,
      description,
      locale: OG_LOCALE[locale],
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
