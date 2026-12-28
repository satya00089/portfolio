import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { constants } from "node:fs";
const root = new URL("../", import.meta.url);
const config = new URL("src/config/", root);
const backup = new URL(".portfolio-backup/", root);
const files = ["siteSettings.json", "portfolioData.ts"];
const calendar = new URL("data/github.json", root);
if (!process.argv.includes("--replace")) {
  console.log("Initialize a fresh portfolio: npm run init:portfolio -- --replace");
  console.log("This saves your existing two config files locally and replaces them with an editable starter.");
  process.exit(0);
}
await mkdir(backup, { recursive: true });
// Exclusive backup prevents overwriting any previous personal config.
for (const name of files) await copyFile(new URL(name, config), new URL(name, backup), constants.COPYFILE_EXCL);
await copyFile(calendar, new URL("github.json", backup), constants.COPYFILE_EXCL);
for (const name of files) {
  const source = new URL("templates/" + name + (name.endsWith(".ts") ? ".txt" : ""), root);
  await copyFile(source, new URL(name, config));
}
await writeFile(calendar, JSON.stringify({ username: "", total: 0, start: "", end: "", counts: [], levels: "" }) + "\n");
const sample = JSON.parse(await readFile(new URL("siteSettings.json", config), "utf8"));
console.log(`Starter ready: ${sample.name}. Edit src/config/siteSettings.json and src/config/portfolioData.ts, then add assets to public-template/.`);
console.log("Backups saved under .portfolio-backup/. No deployment or network access performed.");
