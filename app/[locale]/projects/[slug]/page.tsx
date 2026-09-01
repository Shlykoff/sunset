import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import {
  getAllProjects,
  getProjectBySlug,
  getRelatedProjects,
} from "@/lib/projects";
import StatusLed from "@/components/StatusLed";
import Pin from "@/components/Pin";
import ProjectCard from "@/components/ProjectCard";

export function generateStaticParams() {
  const projects = getAllProjects();
  return routing.locales.flatMap((locale) =>
    projects.map((p) => ({ locale, slug: p.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    const t = await getTranslations({ locale, namespace: "projectDetail" });
    return { title: t("notFoundTitle") };
  }

  const content = project[locale as Locale];

  return pageMetadata({
    locale: locale as Locale,
    path: `/projects/${project.slug}`,
    title: content.title,
    description: content.summary,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const t = await getTranslations("common");
  const td = await getTranslations("projectDetail");
  const content = project[locale as Locale];
  const related = getRelatedProjects(project);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        href="/projects"
        className="font-mono text-xs uppercase tracking-wider text-text-muted hover:text-copper"
      >
        ← {t("backToProjects")}
      </Link>

      <div className="mt-6 border border-border bg-panel p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-sm text-copper">
            {td("designatorLabel")} {project.designator}
          </span>
          <StatusLed status={project.status} />
        </div>

        <h1 className="mt-4 font-display text-2xl text-text sm:text-3xl">
          {content.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-text-muted">
          {content.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-wider text-text-muted">
          <span className="border border-border px-2 py-1">
            {t(`categoryValues.${project.category}`)}
          </span>
          <span className="border border-border px-2 py-1">
            {t(`levelValues.${project.level}`)}
          </span>
          <span className="border border-border px-2 py-1">{project.year}</span>
        </div>
      </div>

      <section className="mt-8">
        <h2 className="font-mono text-xs uppercase tracking-widest text-copper">
          {t("description")}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-text">
          {content.description}
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-mono text-xs uppercase tracking-widest text-copper">
          {t("architecture")}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-text">
          {content.architecture}
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-mono text-xs uppercase tracking-widest text-copper">
          {t("technologies")}
        </h2>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <Pin key={tech}>{tech}</Pin>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="font-mono text-xs uppercase tracking-widest text-copper">
          {t("limitations")}
        </h2>
        <ul className="mt-3 space-y-2">
          {content.limitations.map((item, i) => (
            <li
              key={i}
              className="border border-border bg-panel px-4 py-3 text-sm leading-relaxed text-text-muted"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <section>
          <h2 className="font-mono text-xs uppercase tracking-widest text-copper">
            {t("members")}
          </h2>
          <ul className="mt-3 space-y-1 font-mono text-sm text-text">
            {project.members.map((member) => (
              <li key={member}>{member}</li>
            ))}
          </ul>
        </section>

        {project.repoUrl && (
          <section>
            <h2 className="font-mono text-xs uppercase tracking-widest text-copper">
              {t("repo")}
            </h2>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-3 inline-block break-all font-mono text-sm text-text-muted hover:text-copper"
            >
              {project.repoUrl}
            </a>
          </section>
        )}
      </div>

      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="font-mono text-xs uppercase tracking-widest text-copper">
            {t("relatedProjects")}
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {related.map((r) => (
              <ProjectCard key={r.slug} project={r} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
