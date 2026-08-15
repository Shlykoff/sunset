import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getAllProjects, getFeaturedProjects } from "@/lib/projects";
import people from "@/content/people.json";
import ProjectCard from "@/components/ProjectCard";
import StatTile from "@/components/StatTile";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");

  const allProjects = getAllProjects();
  const featured = getFeaturedProjects(4);
  const activeCount = allProjects.filter((p) => p.status === "active").length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <section>
        <p className="font-mono text-xs uppercase tracking-widest text-copper">
          {t("eyebrow")}
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-3xl leading-tight text-text sm:text-4xl md:text-5xl">
          {t("title")}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-muted">
          {t("subtitle")}
        </p>
      </section>

      <section className="mt-10" aria-label={t("readingsTitle")}>
        <p className="font-mono text-[11px] uppercase tracking-widest text-text-muted">
          {t("readingsTitle")}
        </p>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatTile label={t("statProjects")} value={allProjects.length} />
          <StatTile label={t("statMembers")} value={people.length} />
          <StatTile label={t("statActive")} value={activeCount} />
          <StatTile label={t("statFounded")} value="2023" />
        </div>
      </section>

      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-text-muted">
              {t("featuredTitle")}
            </p>
            <p className="mt-1 text-sm text-text-muted">{t("featuredSubtitle")}</p>
          </div>
          <Link
            href="/projects"
            className="font-mono text-xs uppercase tracking-wider text-copper hover:underline"
          >
            {t("viewAll")} →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
