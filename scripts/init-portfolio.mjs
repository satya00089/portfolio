import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { constants } from "node:fs";
import { createInterface } from "node:readline/promises";
import { spawn } from "node:child_process";

const root = new URL("../", import.meta.url);
const config = new URL("src/config/", root);
const backup = new URL(".portfolio-backup/", root);
const files = ["siteSettings.json", "portfolioData.ts", "fieldNotes.json"];
const calendar = new URL("data/github.json", root);
const wizard = process.argv.includes("--wizard");
let resetIntegrations = process.argv.includes("--reset-integrations");
if (!wizard && !process.argv.includes("--replace")) {
  console.log("Guided setup: npm run init:portfolio -- --wizard");
  console.log("Or initialize an editable sample: npm run init:portfolio -- --replace");
  process.exit(0);
}

const samplePath = new URL("templates/siteSettings.json", root);
const sample = JSON.parse(await readFile(samplePath, "utf8"));
let preview = false;
async function guide() {
  if (!process.stdin.isTTY) throw new Error("The setup wizard requires an interactive terminal. Use --replace for the editable starter.");
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const ask = async (label, initial, valid = () => true) => {
    for (;;) {
      const answer = (await rl.question(`${label}${initial ? ` [${initial}]` : ""}: `)).trim() || initial;
      if (valid(answer)) return answer;
      console.log("Please enter a valid value.");
    }
  };
  try {
    console.log("\nYour portfolio · guided setup\nThis replaces the existing profile with a clean starter. Current files are backed up locally. Nothing will be published.\n");
    sample.name = await ask("Your name", sample.name, (s) => s.length > 0 && s.length <= 100);
    sample.title = await ask("Your role", sample.title, (s) => s.length > 0 && s.length <= 100);
    sample.headline = await ask("Headline or specialties", sample.headline, (s) => s.length <= 150);
    sample.description = `${sample.name} | ${sample.title}. ${sample.headline}`;
    sample.location.label = await ask("Location (e.g. Bengaluru, India)", "", (s) => s.length <= 100);
    sample.location.short = sample.location.label;
    // No guessed coordinates for a newly entered location.
    sample.features.atlas = false;
    sample.careerStart = await ask("Career start (YYYY-MM)", sample.careerStart, (s) => /^\d{4}-(0[1-9]|1[0-2])$/.test(s) && s <= new Date().toISOString().slice(0, 7));
    sample.githubUsername = await ask("Public GitHub username (optional)", "", (s) => !s || /^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i.test(s));
    sample.contactEmail = await ask("Public contact email (optional)", "", (s) => !s || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s));
    sample.url = await ask("Published HTTPS URL (optional)", "", (s) => {
      if (!s) return true;
      try {
        const url = new URL(s);
        return url.protocol === "https:" && !url.username && !url.password && !url.search && !url.hash;
      } catch { return false; }
    });
    sample.basePath = sample.url ? `${new URL(sample.url).pathname.replace(/\/+$/, "")}/` : "/";
    sample.hero.role = sample.title.toUpperCase();
    sample.hero.stack = sample.headline.toUpperCase();
    sample.hero.metricValue = "";
    sample.hero.metricLabel = "";
    console.log(`\nPreview configuration\n  Name: ${sample.name}\n  Role: ${sample.title}\n  Headline: ${sample.headline}\n  Location: ${sample.location.label || "Not set"}\n  Career start: ${sample.careerStart}\n  Published URL: ${sample.url || "Not set"}\n  Deploy path: ${sample.basePath}\n  GitHub: ${sample.githubUsername || "Not set"}\n  Contact: ${sample.contactEmail || "Not set"}\n`);
    const confirmed = await ask("Replace your configuration with this starter? (yes/no)", "no", (s) => /^(yes|no|y|n)$/i.test(s));
    if (!/^y/i.test(confirmed)) {
      console.log("Cancelled. No files changed.");
      return false;
    }
    const startPreview = await ask("Start local preview after setup? (yes/no)", "yes", (s) => /^(yes|no|y|n)$/i.test(s));
    preview = /^y/i.test(startPreview);
    if (!resetIntegrations) {
      const reset = await ask("Also remove VITE_BACKEND_API_URL and VITE_MAIL_API_URL from local .env files? (yes/no)", "no", (s) => /^(yes|no|y|n)$/i.test(s));
      resetIntegrations = /^y/i.test(reset);
    }
    return true;
  } finally {
    rl.close();
  }
}

if (wizard && !(await guide())) process.exit(0);

// An existing backup is never overwritten. All source files are read
// before changing the active configuration.
const starterData = await readFile(new URL("templates/portfolioData.ts.txt", root), "utf8");
const starterNotes = await readFile(new URL("templates/fieldNotes.json", root), "utf8");
await mkdir(backup);
for (const name of files) await copyFile(new URL(name, config), new URL(name, backup), constants.COPYFILE_EXCL);
await copyFile(calendar, new URL("github.json", backup), constants.COPYFILE_EXCL);
await writeFile(new URL("siteSettings.json", config), JSON.stringify(sample, null, 2) + "\n");
await writeFile(new URL("portfolioData.ts", config), starterData);
await writeFile(new URL("fieldNotes.json", config), starterNotes);
await writeFile(calendar, JSON.stringify({ username: "", total: 0, start: "", end: "", counts: [], levels: "" }) + "\n");
if (resetIntegrations) {
  const envNames = [".env", ".env.local", ".env.development", ".env.production", ".env.development.local", ".env.production.local"];
  let cleared = 0;
  for (const name of envNames) {
    const path = new URL(name, root);
    let current;
    try { current = await readFile(path, "utf8"); } catch (error) { if (error?.code === "ENOENT") continue; throw error; }
    const next = current.replace(/^\s*(?:export\s+)?(?:VITE_BACKEND_API_URL|VITE_MAIL_API_URL)\s*=.*(?:\r?\n|$)/gm, "");
    if (next !== current) {
      await copyFile(path, new URL(`env-${name}`, backup), constants.COPYFILE_EXCL);
      await writeFile(path, next);
      cleared += 1;
    }
  }
  console.log(`Cleared local portfolio API URL settings from ${cleared} environment file(s); originals are backed up locally.`);
}
console.log(`Starter ready: ${sample.name}. Edit src/config/portfolioData.ts for real projects and experience, then add assets to public-template/.`);
console.log("Backups: .portfolio-backup/. Nothing deployed. See the local site using npm run dev; the configured path is " + sample.basePath);
if (preview) {
  const npm = process.platform === "win32" ? "npm.cmd" : "npm";
  const child = spawn(npm, ["run", "dev", "--", "--host", "127.0.0.1"], { cwd: root, stdio: "inherit", shell: process.platform === "win32" });
  child.on("error", (error) => { console.error("Could not start the preview:", error.message); process.exitCode = 1; });
  child.on("exit", (code) => { if (code) process.exitCode = code; });
}
