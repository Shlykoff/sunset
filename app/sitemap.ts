import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getAllProjects } from "@/lib/projects";
import { SITE_URL } from "@/lib/metadata";

const STATIC_PATHS = ["", "/projects", "/people", "/timeline", "/about", "/join", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...STATIC_PATHS,
    ...getAllProjects().map((project) => `/projects/${project.slug}`),
  ];

  return paths.map((path) => ({
    url: `${SITE_URL}/${routing.defaultLocale}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" || path === "/projects" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/projects" ? 0.9 : 0.7,
    alternates: {
      languages: Object.fromEntries(
        routing.locales.map((locale) => [locale, `${SITE_URL}/${locale}${path}`]),
      ),
    },
  }));
}
