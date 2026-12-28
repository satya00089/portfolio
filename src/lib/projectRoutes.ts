import { PORTFOLIO_INFO } from "../config/portfolioData";
import type { Project } from "../types/portfolio";

const projects = [...(PORTFOLIO_INFO.projects ?? []), ...(PORTFOLIO_INFO.clientWork?.projects ?? [])];
const used = new Set<string>();
export const caseStudyRoutes = projects.filter((project) => project.caseStudy).map((project, index) => {
  const base = (project.id ?? project.title).toLowerCase().normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || `project-${index + 1}`;
  let slug = base;
  for (let suffix = 2; used.has(slug); suffix++) slug = `${base}-${suffix}`;
  used.add(slug);
  return { project, slug };
});

export function caseStudyPath(project: Project): string | undefined {
  const route = caseStudyRoutes.find((candidate) => candidate.project === project);
  return route ? `/work/${route.slug}` : undefined;
}
