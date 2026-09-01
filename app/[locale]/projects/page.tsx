import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { type Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { getAllProjects } from "@/lib/projects";
import ProjectsFilterClient from "@/components/ProjectsFilterClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return pageMetadata({
    locale: locale as Locale,
    path: "/projects",
    title: t("projectsTitle"),
    description: t("projectsDescription"),
  });
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("projects");
  const projects = getAllProjects();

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

      <div className="mt-8">
        <ProjectsFilterClient projects={projects} />
      </div>
    </div>
  );
}
