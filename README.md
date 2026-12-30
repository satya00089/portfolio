# Portfolio Website

A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS. Features an interactive project showcase, skills visualization, CLI-style resume, and smooth animations.

🔗 **Live Demo**: [https://satya00089.github.io/portfolio](https://satya00089.github.io/portfolio)

> Free, modern developer portfolio template with:
>
> - CLI-style resume
> - Animated skill visualizations
> - Dark/light theme
> - Markdown-powered project content

## 📸 Preview

![Home Preview](public/preview-home.gif)

![CLI Resume Preview](public/preview-cli.png)

## ✨ Features

- **Interactive Portfolio**: Showcase your projects with case studies, interactive architecture flows, and directly shareable project pages
- **Configurable Selected Work**: Choose how many projects to feature and arrange them by priority
- **Dynamic Resume**: Interactive resume page with print functionality
- **CLI Resume**: Terminal-style resume interface for a unique user experience
- **Skills Visualization**: Editorial skills grid and interactive GitHub contribution city
- **Theme Support**: Dark/Light theme toggle with smooth transitions
- **Smooth Animations**: Powered by Framer Motion for engaging UI interactions
- **Markdown Support**: Project descriptions rendered with GitHub-flavored markdown
- **Contact Form**: Interactive contact form for visitor inquiries
- **Responsive Design**: Fully responsive across all device sizes
- **Scroll Enhancements**: Scroll-driven reveals and resume progress bar

## 🚀 Use this as your own portfolio

Use GitHub's **Use this template** button (or clone the repository), then:

```bash
npm ci
npm run init:portfolio -- --wizard
# Or use the non-interactive starter: npm run init:portfolio -- --replace
npm run dev
```

The guided wizard collects your public profile details, shows the generated configuration for confirmation, and offers to start a local preview. It never publishes. The non-interactive starter remains available for editing by hand. The initialization command backs up the profile, portfolio data, published Field Notes configuration and GitHub calendar in the ignored `.portfolio-backup/` directory, replaces them with an editable fictional starter and empty notes list, and switches assets to `public-template/`. The starter has no demo integrations. To also clear local `VITE_BACKEND_API_URL` and `VITE_MAIL_API_URL` settings (with local backups), pass `--reset-integrations`; the wizard offers this choice. It does not deploy anything.

### Customize two files, not components

| File | What to change |
| --- | --- |
| `src/config/siteSettings.json` | Your name, role, location/coordinates/time zone, hero text, career start month, GitHub username, favicon, PDF, URL, base path, asset folder, and optional Atlas/GitHub City sections |
| `src/config/portfolioData.ts` | Your photo, email and social links, projects and covers, experience, education, certifications, skills |
| `src/config/fieldNotes.json` | Schema-checked, published Field Notes. Drafts do not belong in this file. |

Place your own portrait (prefer a transparent PNG or WebP), project images, favicon and optional résumé PDF in `public-template/`, and reference their filenames in the configuration. Add your own project and experience content before publishing. In each project, the optional `caseStudy` object supports `problem`, `role`, `decisions`, `outcome`, and an optional `architecture` with a caption and interactive steps. Keep the case study factual; omit the field entirely for ordinary project details. Use a unique, stable project `id` to generate its own shareable HashRouter URL (for example `/#/work/my-project` on a root domain, or `/your-repo/#/work/my-project` on GitHub Pages). This enables refresh and direct links without server-side route rewrites. Set `previewVideo` to a self-hosted silent recording if desired, keep `image` as its local poster, and provide `previewCaption` to identify recorded or illustrative content. Playback is user controlled. The sample omits the original custom portrait mask; a new portrait does not need a custom SVG mask. Set `resumePdf` to an empty string to hide PDF links.

If you used the wizard, the Atlas starts disabled because the wizard does not guess geographic coordinates. To enable it, set the correct coordinates and time zone and turn on `features.atlas`. Set your public GitHub username in `siteSettings.json`, then run `npm run refresh:github`. The city displays only a matching username's snapshot; it never renders someone else's contributions. Leave it empty or set `features.githubCity` to false to hide it. Change `location.latitude` and `location.longitude` to move the map marker, or disable the Atlas. Update the ordered `projects` array and `projectDisplay.featuredCount` to choose Featured Work; add `cover` if you want an editorial browser-frame screenshot (see [Project artwork](docs/PROJECT_ARTWORK.md)).

**Contact and CLI work without backend setup.** The local CLI reads your own résumé data. The contact form opens the visitor's email application if no mail API is supplied. If you operate compatible APIs, copy `.env.example` to `.env.local` and set `VITE_BACKEND_API_URL` and/or `VITE_MAIL_API_URL`. These are public browser-visible URLs. Never store credentials in Vite variables. The original demo endpoints are restricted in the client to the original published site; they are not passed to other templates.

**Field Notes are static and private by default.** The `/notes` route lists approved notes from `src/config/fieldNotes.json`; an empty list shows an honest empty state. The category filters, search, article pages and local CLI `notes`/`note <slug>` commands work without an API. Use `VITE_FIELD_NOTES_DEMO=true npm run dev` only to preview clearly labeled example fixtures; demo notes are disabled in production builds. The CLI's `ask <question>` or natural-language fallback uses the backend only when a public API URL is configured; API failures leave local commands usable.

### Deployment

- Set `url` to your published website and `basePath` to `/` for a root domain (Vercel/Netlify or a GitHub user site) or `/your-repo/` for GitHub project Pages.
- For GitHub Pages, use the repository's existing workflow, enable Pages with the `gh-pages` branch as the source, and push your configuration to main. The workflow refuses to deploy uninitialized copies of the demo.
- For hosts outside GitHub, build command: `npm run build`; output directory: `dist`. Set public endpoint variables only if you operate those services.
- Run `npm run build` and `npm run lint` locally before publishing.

## ☁️ Deploy your customized repository

After initialization and personalization, import your own repository into Vercel or Netlify and use the Vite build settings above. Do not deploy a direct copy of the demo before updating your profile.

## 🛠️ Tech Stack

### Core

- **React 19** - UI framework
- **TypeScript** - Type safety and better developer experience
- **Vite** - Fast build tool and dev server
- **React Router DOM** - Client-side routing

### Styling

- **Tailwind CSS 4** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **React Icons** - Additional icon sets

### Additional Libraries

- **React Markdown** - Markdown rendering
- **GitHub Markdown CSS** - GitHub-style markdown styling

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── shared/         # Shared footer and scroll progress
│   └── resume/         # Resume-specific components
├── pages/              # Page components
│   ├── PortfolioPage.tsx
│   └── ResumePage.tsx
├── config/             # Configuration files
│   ├── siteSettings.json
│   └── portfolioData.ts
├── context/            # React contexts (Theme)
├── types/              # TypeScript type definitions
└── assets/             # Static assets
```

Project visual customization guidance lives in `docs/PROJECT_ARTWORK.md`.

## 🚀 Getting Started

### Prerequisites

- Node.js 22 (recommended; Vite 7 requires a supported modern Node version)
- npm or yarn package manager

### Installation

1. Clone the repository:

```bash
git clone https://github.com/satya00089/portfolio.git
cd portfolio
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint
- `npm run deploy` - Deploy to GitHub Pages

## 🎨 Customization

### Update Portfolio Data

Edit `src/config/portfolioData.ts` to customize:

- Personal information
- Projects
- Skills
- Experience
- Education

### Modify Theme

Theme configuration is managed through `src/context/ThemeContext.ts` and `src/components/ThemeProvider.tsx`.

### Styling

Tailwind configuration can be modified in `tailwind.config.js`.

## 🌐 Deployment

This project is configured for deployment to GitHub Pages:

1. Set `url` and `basePath` in `src/config/siteSettings.json`
2. Initialize and personalize your portfolio as described above
3. Run the deployment command:

```bash
npm run deploy
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE.md).

## 👤 Author

**Satya Subudhi**

- GitHub: [@satya00089](https://github.com/satya00089)
- Email: satyasubudhi089@gmail.com

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/satya00089/portfolio/issues).

---

Built with ❤️ using React + TypeScript + Vite

### GitHub City data

Run `npm run refresh:github` to refresh the public rolling-year contribution calendar (uses the configured `githubUsername`; a temporary override only displays if it matches the configuration). Existing GitHub Pages deployments attempt this refresh before building; if GitHub is temporarily unavailable, the checked-in snapshot remains in place and the city displays its actual date range. No extra scheduled Actions runs or private contribution tokens are required.
