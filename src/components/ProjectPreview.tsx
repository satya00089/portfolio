import type { Project } from "../types/portfolio";
import { asset } from "../config/site";

export function ProjectPreview({ project }: { project: Project }) {
  if (!project.image && !project.previewVideo) return null;
  const poster = project.image ? asset(project.image) : undefined;
  return (
    <figure className="project-media">
      {project.previewVideo ? (
        <video
          src={asset(project.previewVideo)}
          poster={poster}
          aria-label={`${project.title} silent product walkthrough`}
          controls
          playsInline
          preload="none"
        >
          Your browser does not support video. <a href={asset(project.previewVideo)}>Open the recording</a>.
        </video>
      ) : poster && (
        <img src={poster} alt={project.imageAlt ?? `${project.title} preview`} decoding="async" />
      )}
      {project.previewCaption && <figcaption>{project.previewCaption}</figcaption>}
    </figure>
  );
}
