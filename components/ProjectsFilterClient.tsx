"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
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

type Filter<T> = T | "all";

interface Filters {
  query: string;
  category: Filter<ProjectCategory>;
  status: Filter<ProjectStatus>;
  level: Filter<ProjectLevel>;
}

const EMPTY_FILTERS: Filters = {
  query: "",
  category: "all",
  status: "all",
  level: "all",
};

function readFilter<T extends string>(
  params: URLSearchParams,
  key: string,
  allowed: readonly T[],
): Filter<T> {
  const value = params.get(key);
  return value && (allowed as readonly string[]).includes(value)
    ? (value as T)
    : "all";
}

function parseFilters(search: string): Filters {
  const params = new URLSearchParams(search);
  return {
    query: params.get("q") ?? "",
    category: readFilter(params, "category", CATEGORIES),
    status: readFilter(params, "status", STATUSES),
    level: readFilter(params, "level", LEVELS),
  };
}

function toSearch(filters: Filters): string {
  const params = new URLSearchParams();
  if (filters.query.trim()) params.set("q", filters.query.trim());
  if (filters.category !== "all") params.set("category", filters.category);
  if (filters.status !== "all") params.set("status", filters.status);
  if (filters.level !== "all") params.set("level", filters.level);
  return params.toString();
}

// The query string is browser-only state, so it is read through
// `useSyncExternalStore`: the server snapshot is empty, which matches the
// prerendered HTML, and the real URL is picked up right after hydration. That
// keeps this page statically rendered while still honouring a shared link.
function subscribeToLocation(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}

const getLocationSearch = () => window.location.search;
const getServerLocationSearch = () => "";

export default function ProjectsFilterClient({
  projects,
}: {
  projects: Project[];
}) {
  const t = useTranslations("common");
  const locale = useLocale() as "en" | "ko";

  const locationSearch = useSyncExternalStore(
    subscribeToLocation,
    getLocationSearch,
    getServerLocationSearch,
  );

  // Filters come from the URL until the visitor touches a control; from then on
  // `edited` owns them and is mirrored back into the URL below.
  const fromUrl = useMemo(() => parseFilters(locationSearch), [locationSearch]);
  const [edited, setEdited] = useState<Filters | null>(null);
  const filters = edited ?? fromUrl;
  const { query, category, status, level } = filters;

  const update = useCallback(
    (patch: Partial<Filters>) =>
      setEdited((current) => ({ ...(current ?? fromUrl), ...patch })),
    [fromUrl],
  );

  // Mirror the active filters back into the URL so a filtered view survives a
  // reload and can be shared. `replaceState` keeps every keystroke out of the
  // back-button history; the delay coalesces typing into one URL write.
  useEffect(() => {
    if (!edited) return;

    const timer = setTimeout(() => {
      const search = toSearch(edited);
      window.history.replaceState(
        null,
        "",
        search ? `?${search}` : window.location.pathname,
      );
    }, 250);

    return () => clearTimeout(timer);
  }, [edited]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (status !== "all" && p.status !== status) return false;
      if (level !== "all" && p.level !== level) return false;
      if (!q) return true;

      // Search the summary, the tech pins and the designator too, so looking up
      // a stack ("STM32", "ROS2") or a component id ("U3") finds the project.
      const haystack = [
        p.designator,
        p.year,
        p[locale].title,
        p[locale].summary,
        ...p.tech,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [projects, category, status, level, query, locale]);

  const hasFilters =
    query.trim() !== "" ||
    category !== "all" ||
    status !== "all" ||
    level !== "all";

  const clearFilters = useCallback(() => setEdited(EMPTY_FILTERS), []);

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
          onChange={(e) => update({ query: e.target.value })}
          placeholder={t("searchPlaceholder")}
          className="w-full flex-1 border border-border bg-panel px-3 py-2 font-mono text-sm text-text placeholder:text-text-muted focus:border-copper sm:min-w-[200px]"
        />

        <select
          aria-label={t("category")}
          value={category}
          onChange={(e) =>
            update({ category: e.target.value as Filter<ProjectCategory> })
          }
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
          onChange={(e) =>
            update({ status: e.target.value as Filter<ProjectStatus> })
          }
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
          onChange={(e) => update({ level: e.target.value as Filter<ProjectLevel> })}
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

      <div className="mt-3 flex items-center justify-between gap-4">
        <p className="font-mono text-xs text-text-muted" aria-live="polite">
          {filtered.length} / {projects.length}
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="font-mono text-xs uppercase tracking-wider text-text-muted transition-colors hover:text-copper"
          >
            {t("clearFilters")} ✕
          </button>
        )}
      </div>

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
