import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/lib/projects";
import StatusLed from "./StatusLed";
import Pin from "./Pin";

export default function ProjectCard({ project }: { project: Project }) {
  const locale = useLocale() as "en" | "ko";
  const t = useTranslations("common");
  const content = project[locale];
  const visibleTech = project.tech.slice(0, 4);
  const remaining = project.tech.length - visibleTech.length;

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative flex h-full flex-col border border-border bg-panel p-5 transition-colors hover:border-copper"
    >
      <div className="flex items-start justify-between">
        <span className="font-mono text-sm font-medium text-copper">
          {project.designator}
        </span>
        <StatusLed status={project.status} />
      </div>

      <h3 className="mt-4 font-display text-lg leading-snug text-text">
        {content.title}
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-text-muted">
        {content.summary}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {visibleTech.map((tech) => (
          <Pin key={tech}>{tech}</Pin>
        ))}
        {remaining > 0 && <Pin>+{remaining}</Pin>}
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-border/60 pt-3 font-mono text-[11px] uppercase tracking-wider text-text-muted">
        <span>{t(`categoryValues.${project.category}`)}</span>
        <span className="text-copper opacity-0 transition-opacity group-hover:opacity-100">
          {t("viewProject")} →
        </span>
      </div>
    </Link>
  );
}
