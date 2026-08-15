import fs from "fs";
import path from "path";

export type ProjectCategory = "software" | "hardware" | "robotics" | "ai";
export type ProjectStatus = "active" | "completed" | "archived";
export type ProjectLevel = "beginner" | "intermediate" | "advanced";

export interface ProjectLocaleContent {
  title: string;
  summary: string;
  description: string;
  architecture: string;
  limitations: string[];
}

export interface Project {
  slug: string;
  designator: string;
  category: ProjectCategory;
  status: ProjectStatus;
  level: ProjectLevel;
  year: string;
  tech: string[];
  repoUrl?: string;
  members: string[];
  relatedProjects: string[];
  featured?: boolean;
  en: ProjectLocaleContent;
  ko: ProjectLocaleContent;
}

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

let cache: Project[] | null = null;

export function getAllProjects(): Project[] {
  if (cache) return cache;

  const files = fs
    .readdirSync(PROJECTS_DIR)
    .filter((file) => file.endsWith(".json"));

  const projects = files.map((file) => {
    const raw = fs.readFileSync(path.join(PROJECTS_DIR, file), "utf-8");
    return JSON.parse(raw) as Project;
  });

  projects.sort((a, b) => a.designator.localeCompare(b.designator, "en", { numeric: true }));

  cache = projects;
  return projects;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getAllProjects().find((p) => p.slug === slug);
}

export function getFeaturedProjects(limit = 4): Project[] {
  const all = getAllProjects();
  const featured = all.filter((p) => p.featured);
  return (featured.length > 0 ? featured : all).slice(0, limit);
}

export function getRelatedProjects(project: Project): Project[] {
  const all = getAllProjects();
  return project.relatedProjects
    .map((slug) => all.find((p) => p.slug === slug))
    .filter((p): p is Project => Boolean(p));
}
