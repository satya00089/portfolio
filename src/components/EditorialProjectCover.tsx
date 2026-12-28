import type { Project } from "../types/portfolio";

const covers = {
  diagramwise: {
    file: "diagramwise.webp",
    category: "System design",
    caption: "01 / WEB APPLICATION",
    alt: "Diagramwise public landing page showing the URL shortener architecture walkthrough",
    address: "diagramwise.com",
  },
  "landing-zone-orchestrator": {
    file: "orchestrator.webp",
    category: "Cloud infrastructure",
    caption: "02 / WEB APPLICATION",
    alt: "Orchestrator public landing page showing its event-driven AWS architecture example",
    address: "orchestrator.next-zen.dev",
  },
  "learn-algo": {
    file: "learn-algo.webp",
    category: "Interactive learning",
    caption: "03 / WEB APPLICATION",
    alt: "Learn Algo public landing page showing the interactive bubble-sort visualization",
    address: "learn-algo.com",
  },
} as const;

/** Actual public product screens, captured December 28, 2026, not generated mock interfaces. */
export function EditorialProjectCover({ project }: { project: Project }) {
  const cover = covers[project.id as keyof typeof covers];
  if (!cover) return null;
  return (
    <div className={`ed-cover ed-cover-${project.id}`}>
      <div className="ed-cover-copy" aria-hidden="true">
        <span>{cover.category}</span>
        <strong>{project.title}<i>.</i></strong>
        <small>{cover.caption}</small>
      </div>
      <div className="ed-cover-window">
        <div className="ed-cover-window-bar" aria-hidden="true">
          <span className="ed-cover-window-dots"><i /><i /><i /></span>
          <span>{cover.address}</span>
          <span className="ed-cover-window-mark">↗</span>
        </div>
        <img
          src={`${import.meta.env.BASE_URL}case-studies/${cover.file}`}
          alt={cover.alt}
          width={1440}
          height={900}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
}
