import { createServer } from "vite";
import { readFile, writeFile, rename } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const portfolioRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));
const backendTarget = resolve(portfolioRoot, "../portfolio-rag/api/public_resume.json");
const args = new Set(process.argv.slice(2));
if (args.has("--check") && args.has("--sync")) throw new Error("Choose either --check or --sync");
const mode = args.has("--check") ? "check" : args.has("--sync") ? "sync" : "dry-run";

function projectPublicResume(portfolio, site) {
  const personal = portfolio.personal ?? {};
  const pickDate = (item) => item?.date ?? undefined;
  const projects = (portfolio.projects ?? [])
    .filter((project) => !project.isUnderDevelopment && !/have[\s_-]*to[\s_-]*come/i.test(`${project.id ?? ""} ${project.title ?? ""}`))
    .map((project) => ({
      title: project.title,
      ...(project.short ? { short: project.short } : {}),
      ...(project.description ? { description: project.description } : {}),
      ...(project.tags?.length ? { tags: [...project.tags] } : {}),
      ...(pickDate(project) ? { date: pickDate(project) } : {}),
    }));
  return {
    version: 1,
    careerStart: site.careerStart,
    personal: {
      name: personal.name,
      title: personal.title,
      headline: personal.headline,
      summary: personal.summary,
    },
    highlights: [...(portfolio.highlights ?? [])],
    skills: (portfolio.skills ?? []).map((group) => ({
      title: group.title ?? "Skills",
      skills: (group.skills ?? []).map((skill) => skill.name),
    })),
    experience: (portfolio.experience ?? []).map((role) => ({
      title: role.title,
      ...(role.company ? { company: role.company } : {}),
      ...(pickDate(role) ? { date: pickDate(role) } : {}),
      ...(role.summary ? { summary: role.summary } : {}),
      ...(role.bullets?.length ? { bullets: [...role.bullets] } : {}),
      ...(role.tech?.length ? { tech: [...role.tech] } : {}),
    })),
    projects,
    education: (portfolio.education ?? []).map((item) => ({
      ...(item.degree ? { degree: item.degree } : {}),
      ...(item.school ? { school: item.school } : {}),
      ...(pickDate(item) ? { date: pickDate(item) } : {}),
    })),
    certifications: (portfolio.certifications ?? []).map((item) => ({
      name: item.name,
      ...(item.issuer ? { issuer: item.issuer } : {}),
      ...(pickDate(item) ? { date: pickDate(item) } : {}),
      ...(item.description ? { description: item.description } : {}),
    })),
  };
}

const vite = await createServer({
  root: portfolioRoot,
  configFile: resolve(portfolioRoot, "vite.config.ts"),
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
});
try {
  const [{ PORTFOLIO_INFO }, site] = await Promise.all([
    vite.ssrLoadModule("/src/config/portfolioData.ts"),
    readFile(resolve(portfolioRoot, "src/config/siteSettings.json"), "utf8").then(JSON.parse),
  ]);
  if (!/^\d{4}-\d{2}$/.test(site.careerStart ?? "") || !PORTFOLIO_INFO.personal?.name || !PORTFOLIO_INFO.personal?.title || !PORTFOLIO_INFO.personal?.summary || !Array.isArray(PORTFOLIO_INFO.experience) || !Array.isArray(PORTFOLIO_INFO.skills)) {
    throw new Error("Current public résumé source is missing required career, profile, experience, or skills data");
  }
  const projection = projectPublicResume(PORTFOLIO_INFO, site);
  const output = `${JSON.stringify(projection, null, 2)}\n`;
  let current = "";
  try { current = await readFile(backendTarget, "utf8"); } catch (error) { if (error.code !== "ENOENT") throw error; }
  const drift = current !== output;
  if (mode === "sync" && drift) {
    const temporary = `${backendTarget}.tmp`;
    await writeFile(temporary, output, { mode: 0o600 });
    await rename(temporary, backendTarget);
  }
  console.log(`Public résumé projection: ${projection.experience.length} roles, ${projection.skills.length} skill groups; drift=${drift}; mode=${mode}.`);
  if (mode === "check" && drift) process.exitCode = 1;
} finally {
  await vite.close();
}
