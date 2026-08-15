"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import type {
  Project,
  ProjectCategory,
  ProjectLevel,
  ProjectStatus,
} from "@/lib/projects";
import ProjectCard from "./ProjectCard";

const CATEGORIES: ProjectCategory[] = ["software", "hardware", "robotics", "ai"];
const STATUSES: ProjectStatus[] = ["active", "completed", "archived"];
const LEVELS: ProjectLevel[] = ["beginner", "intermediate", "advanced"];

export default function ProjectsFilterClient({
  projects,
}: {
  projects: Project[];
}) {
  const t = useTranslations("common");
  const locale = useLocale() as "en" | "ko";
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ProjectCategory | "all">("all");
  const [status, setStatus] = useState<ProjectStatus | "all">("all");
  const [level, setLevel] = useState<ProjectLevel | "all">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (status !== "all" && p.status !== status) return false;
      if (level !== "all" && p.level !== level) return false;
      if (q && !p[locale].title.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [projects, category, status, level, query, locale]);

  const selectClass =
    "border border-border bg-panel px-3 py-2 font-mono text-xs uppercase tracking-wider text-text focus:border-copper";

  return (
    <div>
      <div className="flex flex-col gap-3 border border-border bg-panel-2 p-4 sm:flex-row sm:flex-wrap sm:items-center">
        <label className="sr-only" htmlFor="project-search">
          {t("searchPlaceholder")}
        </label>
        <input
          id="project-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("searchPlaceholder")}
          className="w-full flex-1 border border-border bg-panel px-3 py-2 font-mono text-sm text-text placeholder:text-text-muted focus:border-copper sm:min-w-[200px]"
        />

        <select
          aria-label={t("category")}
          value={category}
          onChange={(e) => setCategory(e.target.value as ProjectCategory | "all")}
          className={selectClass}
        >
          <option value="all">{t("allCategories")}</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {t(`categoryValues.${c}`)}
            </option>
          ))}
        </select>

        <select
          aria-label={t("status")}
          value={status}
          onChange={(e) => setStatus(e.target.value as ProjectStatus | "all")}
          className={selectClass}
        >
          <option value="all">{t("allStatuses")}</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {t(`statusValues.${s}`)}
            </option>
          ))}
        </select>

        <select
          aria-label={t("level")}
          value={level}
          onChange={(e) => setLevel(e.target.value as ProjectLevel | "all")}
          className={selectClass}
        >
          <option value="all">{t("allLevels")}</option>
          {LEVELS.map((l) => (
            <option key={l} value={l}>
              {t(`levelValues.${l}`)}
            </option>
          ))}
        </select>
      </div>

      <p className="mt-3 font-mono text-xs text-text-muted" aria-live="polite">
        {filtered.length} / {projects.length}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <p className="mt-8 border border-border bg-panel p-6 text-center font-mono text-sm text-text-muted">
          {t("noResults")}
        </p>
      )}
    </div>
  );
}
