import type { Project } from "../types/portfolio";

import { editorialProjectCovers } from "../config/editorialProjectCovers";

/** Actual public product and client website screens, not generated mock interfaces. */
export function EditorialProjectCover({ project }: { project: Project }) {
  const cover = editorialProjectCovers[project.id as keyof typeof editorialProjectCovers];
  if (!cover) return null;
  return (
    <div className={`ed-cover ed-cover-${project.id}${cover.wide ? " ed-cover-wide" : ""}`}>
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
          src={`${import.meta.env.BASE_URL}${cover.file}`}
          alt={cover.alt}
          width={cover.width}
          height={cover.height}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
}
