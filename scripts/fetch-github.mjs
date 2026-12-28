import { mkdir, rename, writeFile, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const site = JSON.parse(await readFile(new URL("../src/config/siteSettings.json", import.meta.url), "utf8"));
const username = process.env.GITHUB_USERNAME || site.githubUsername;

// Use only the publicly displayed calendar, even on an authenticated machine.
export function parsePublicCalendar(html, username) {
  const attrs = (tag) => Object.fromEntries(
    [...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, key, value]) => [key, value]),
  );
  const tips = new Map();
  for (const [, tag, body] of html.matchAll(/<tool-tip\b([^>]*)>([\s\S]*?)<\/tool-tip>/g)) {
    const target = attrs(tag).for;
    if (!target?.startsWith("contribution-day-component-")) continue;
    const match = body.trim().match(/^(No|[\d,]+) contributions? on /);
    if (!match || tips.has(target)) throw new Error("Invalid contribution tooltip");
    tips.set(target, match[1] === "No" ? 0 : Number(match[1].replaceAll(",", "")));
  }

  const days = [];
  for (const [tag] of html.matchAll(/<td\b[^>]*\bdata-date="[^"]+"[^>]*>/g)) {
    const { id, "data-date": date, "data-level": rawLevel } = attrs(tag);
    const level = Number(rawLevel);
    const count = tips.get(id);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date ?? "") ||
        !/^[0-4]$/.test(rawLevel ?? "") ||
        !Number.isSafeInteger(count) || count < 0 ||
        (count === 0) !== (level === 0)) {
      throw new Error("Invalid contribution day");
    }
    days.push({ date, count, level });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));
  if (days.length < 365 || days.length > 367) throw new Error("Unexpected calendar length");
  for (let i = 1; i < days.length; i++) {
    if (Date.parse(days[i].date) - Date.parse(days[i - 1].date) !== 86400000) {
      throw new Error("Calendar contains a duplicate or missing date");
    }
  }
  const total = days.reduce((sum, day) => sum + day.count, 0);
  const headline = html.match(/<h2\b[^>]*id="js-contribution-activity-description"[^>]*>([\s\S]*?)<\/h2>/)?.[1];
  const reportedTotal = headline?.match(/([\d,]+)\s+contributions?\s+in the last year/);
  if (!reportedTotal || Number(reportedTotal[1].replaceAll(",", "")) !== total) {
    throw new Error("Calendar total did not match GitHub's displayed total");
  }
  const end = days.at(-1).date;
  if (Math.abs(Date.now() - Date.parse(end)) > 3 * 86400000) {
    throw new Error("GitHub returned an outdated calendar");
  }
  return {
    username,
    total,
    start: days[0].date,
    end,
    counts: days.map((day) => day.count),
    levels: days.map((day) => day.level).join(""),
  };
}

async function refresh() {
  if (!username) { console.log("GitHub City is not configured; skipping refresh."); return; }
  if (!/^[a-zA-Z0-9-]+$/.test(username)) throw new Error("Invalid GitHub username");
  const response = await fetch(`https://github.com/users/${username}/contributions`, {
    headers: { Accept: "text/html" },
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error(`GitHub calendar returned HTTP ${response.status}`);
  const snapshot = parsePublicCalendar(await response.text(), username);
  await mkdir(new URL("../data/", import.meta.url), { recursive: true });
  const temporary = new URL("../data/github.json.tmp", import.meta.url);
  await writeFile(temporary, `${JSON.stringify(snapshot)}\n`);
  await rename(temporary, new URL("../data/github.json", import.meta.url));
  console.log(`Saved ${snapshot.total} contributions through ${snapshot.end} for ${username}.`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await refresh();
}
