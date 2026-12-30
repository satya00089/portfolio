import { readFile } from "node:fs/promises";
const site = JSON.parse(await readFile(new URL("../src/config/siteSettings.json", import.meta.url), "utf8"));
if (site.demoIntegrations.siteUrl && process.env.GITHUB_REPOSITORY && process.env.GITHUB_REPOSITORY.toLowerCase() !== "satya00089/portfolio") {
  throw new Error("Initialize your own portfolio first: npm run init:portfolio -- --replace. Then personalize the config and commit it.");
}
if (!site.basePath.startsWith("/") || !site.basePath.endsWith("/")) throw new Error("basePath must begin and end with /.");
console.log("Portfolio configuration is ready.");
