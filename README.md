# Portfolio template

A configurable React, TypeScript, and Vite portfolio with project pages, a printable résumé, Field Notes, an optional terminal-style CLI, and an interactive GitHub contribution city.

**Live example:** [satya00089.github.io/portfolio](https://satya00089.github.io/portfolio) · **License:** [MIT](LICENSE.md)

![Current portfolio home page and editorial hero](docs/portfolio-social-preview.png)

![Current terminal CLI with its local help commands](docs/portfolio-cli-preview.png)

The image above is a real capture of the current portfolio hero. The GitHub Social preview setting is separate from repository files; to use this image there, upload `docs/portfolio-social-preview.png` under **Settings → General → Social preview**.

## Features

- Responsive portfolio, project details, and résumé with print support
- Project case studies, optional client work, and editorial project artwork
- Light and dark themes
- Field Notes index and articles, with local CLI commands
- Optional API-backed CLI questions and contact form integration
- GitHub contribution city driven by a public contribution snapshot
- Guided setup for creating a personalized copy

## Start from the template

Use GitHub’s **Use this template** button, or clone the repository:

```bash
git clone https://github.com/satya00089/portfolio.git
cd portfolio
npm ci
npm run init:portfolio -- --wizard
npm run dev
```

Use a Vite 7-supported Node.js version (`^20.19.0` or `>=22.12.0`) and npm. The wizard is interactive: it asks for profile and deployment details, displays a configuration summary, and asks before replacing the existing profile. It does not publish or deploy. The current configuration and GitHub City snapshot are backed up to the ignored `.portfolio-backup/` directory.

For a non-interactive starter, run `npm run init:portfolio -- --replace`. Add `--reset-integrations` if you also want it to remove local `VITE_BACKEND_API_URL` and `VITE_MAIL_API_URL` entries from local `.env*` files; those files are backed up too. The wizard and starter use `templates/siteSettings.json`, `templates/portfolioData.ts.txt`, and `templates/fieldNotes.json` to replace the active files. The starter switches its asset directory to `public-template/` and starts with no demo API endpoints and no published notes.

## Customize

| File | Purpose |
| --- | --- |
| `src/config/siteSettings.json` | Name, title, hero copy, location, career start, GitHub username, URL, `basePath`, optional sections, and asset directory |
| `src/config/portfolioData.ts` | Résumé details, projects, experience, skills, education, and social links |
| `src/config/fieldNotes.json` | Notes that are included in the static site and considered public |

Put your portrait, project images, favicon, and optional résumé PDF in the directory named by `assetDirectory` (the starter uses `public-template/`). Update their filenames in the configuration. `docs/PROJECT_ARTWORK.md` explains featured project order, case studies, real screenshots, and optional artwork.

### Field Notes

`src/config/fieldNotes.json` is the publication list. The starter contains an empty `notes` array. Each valid note has a title, date, category, summary, reading time, a Markdown `body`, and optional sources. Valid entries appear on the `/notes` route and in the CLI. The body is rendered as Markdown; content committed here is public in the built site, so keep drafts and private notes elsewhere.

For a local layout preview only, run `VITE_FIELD_NOTES_DEMO=true npm run dev`. The illustrative fixtures are enabled only in development and are not included in production builds.

### CLI and optional APIs

The CLI works locally without an API. Its commands include `help`, `about`, `whoami`, `skills`, `projects`, `notes`, `note <slug>`, `experience`, `role <id>`, `open <id|resume>`, `resume --pdf`, `resume --json`, `contact`, and `clear`.

`ask <question>` and natural-language questions use an API only when one is configured. The welcome identifies the assistant as an AI-powered representation, not live replies. Responses, grounding, first-person style, and usage limits are controlled by the backend you configure; this template does not promise that a particular backend style or quota policy is live. When the configured API returns the explicit `daily_limit` error code, the CLI shows its friendly reset-time message. Local résumé and notes commands remain available after API failures.

To connect your own services, copy `.env.example` to `.env.local` and set any of these values:

```dotenv
VITE_BACKEND_API_URL=https://your-api.example
VITE_MAIL_API_URL=https://your-contact-service.example
```

These values are included in the browser bundle and are public. Never put API keys, credentials, or other secrets in a `VITE_` variable. Without a mail API, the contact form opens the visitor’s email application. The template starter has no default backend endpoint.

## GitHub City

Set `githubUsername` in `src/config/siteSettings.json`, then run:

```bash
npm run refresh:github
```

The command refreshes `data/github.json` using public contribution data for the configured username. Set `features.githubCity` to `false` to hide the section. The Pages workflow attempts a refresh before building and continues with the checked-in snapshot if GitHub is unavailable; it does not need a private-contribution token.

## Check and deploy

```bash
npm run lint
npm run build
npm run preview
```

`npm run build` runs TypeScript checks and creates the static site in `dist/`. Set `url` and `basePath` in `src/config/siteSettings.json` for your destination: use `/` for a root domain, or a path such as `/your-repo/` for GitHub project Pages.

For this repository’s GitHub Pages deployment, push the personalized configuration to `main`. `.github/workflows/deploy.yml` checks the configuration, installs dependencies, refreshes the public GitHub City data, builds, and runs `npm run deploy`. Configure Pages to publish the `gh-pages` branch from its root. The `npm run deploy` script can also be run manually when your GitHub credentials and Pages settings are configured.

For another static host, use `npm run build` and publish `dist/`.

## License and author

This template is available under the [MIT License](LICENSE.md). It was created by [Satya Subudhi](https://github.com/satya00089).
