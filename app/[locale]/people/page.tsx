import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { type Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { Link } from "@/i18n/navigation";
import people from "@/content/people.json";
import { getProjectBySlug } from "@/lib/projects";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return pageMetadata({
    locale: locale as Locale,
    path: "/people",
    title: t("peopleTitle"),
    description: t("peopleDescription"),
  });
}

export default async function PeoplePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("people");
  const loc = locale as "en" | "ko";

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="font-mono text-xs uppercase tracking-widest text-copper">
        {t("eyebrow")}
      </p>
      <h1 className="mt-4 font-display text-3xl text-text sm:text-4xl">
        {t("title")}
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-muted">
        {t("subtitle")}
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {people.map((person) => (
          <div key={person.name} className="border border-border bg-panel p-5">
            <h2 className="font-display text-base text-text">{person.name}</h2>
            <p className="mt-1 font-mono text-xs uppercase tracking-wider text-copper">
              {person.role[loc]}
            </p>
            <ul className="mt-4 space-y-1">
              {person.projects.map((slug) => {
                const project = getProjectBySlug(slug);
                if (!project) return null;
                return (
                  <li key={slug}>
                    <Link
                      href={`/projects/${slug}`}
                      className="font-mono text-xs text-text-muted hover:text-copper"
                    >
                      {project.designator} — {project[loc].title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
