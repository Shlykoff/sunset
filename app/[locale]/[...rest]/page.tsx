import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

/**
 * `[locale]` is the root layout, so a URL that matches no route below it would
 * otherwise fall through to Next's unstyled built-in 404. This catch-all pulls
 * those URLs into the locale segment and hands them to `not-found.tsx`, which
 * renders inside the site chrome. `setRequestLocale` runs first so the 404 is
 * translated for the locale in the URL rather than the default one.
 */
export default async function CatchAllPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  notFound();
}
