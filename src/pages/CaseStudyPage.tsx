import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, Link2, Moon, Sun } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import ThemeProvider from "../components/ThemeProvider";
import { useTheme } from "../context/ThemeContext";
import { ProjectCaseStudy } from "../components/ProjectCaseStudy";
import { ProjectPreview } from "../components/ProjectPreview";
import { caseStudyRoutes } from "../lib/projectRoutes";
import { site, nameParts, monogram } from "../config/site";
import "../editorial.css";

function CaseStudyContent() {
  const { slug } = useParams();
  const route = caseStudyRoutes.find((entry) => entry.slug === slug);
  const project = route?.project;
  const { dark, toggle } = useTheme();
  const heading = useRef<HTMLHeadingElement>(null);
  const copyInput = useRef<HTMLInputElement>(null);
  const [shareStatus, setShareStatus] = useState<"idle" | "copied" | "manual">("idle");
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${project?.title ?? "Case study not found"} | ${site.name}`;
    window.scrollTo({ top: 0, behavior: "instant" });
    heading.current?.focus({ preventScroll: true });
    return () => { document.title = previousTitle; };
  }, [project]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareStatus("copied");
    } catch {
      setShareStatus("manual");
    }
  };

  useEffect(() => {
    if (shareStatus === "manual") copyInput.current?.select();
  }, [shareStatus]);

  return (
    <div className="ed-portfolio ed-case-page">
      <header className="ed-header">
        <Link to="/" className="ed-brand" aria-label="Back to portfolio">
          <span className="ed-monogram">{monogram}</span>
          <span>{nameParts[0]}{nameParts.length > 1 && <><br /><strong>{nameParts.slice(1).join(" ")}</strong></>}</span>
        </Link>
        <div className="ed-header-actions">
          <Link to="/" state={{ scrollTo: "projects" }} className="ed-text-link ed-case-back"><ArrowLeft size={16} /> Work</Link>
          <button type="button" className="ed-icon-button" aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} onClick={toggle}>{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
        </div>
      </header>
      <main className="ed-case-content">
        {!project?.caseStudy ? (
          <section className="ed-case-intro">
            <span className="ed-index">CASE STUDY</span>
            <h1 ref={heading} tabIndex={-1}>Case study not found.</h1>
            <p>Explore the available projects from the portfolio.</p>
            <Link to="/" state={{ scrollTo: "projects" }} className="ed-text-link"><ArrowLeft size={16} /> Back to selected work</Link>
          </section>
        ) : (
          <>
            <section className="ed-case-intro">
              <span className="ed-index">SELECTED WORK / CASE STUDY</span>
              <h1 ref={heading} tabIndex={-1}>{project.title}<span>.</span></h1>
              <p>{project.short ?? project.description}</p>
              <div className="ed-case-actions">
                {project.href && <a className="ed-pill ed-primary" href={project.href} target="_blank" rel="noopener noreferrer">Visit project <ArrowUpRight size={16} /></a>}
                {project.links?.map((link) => <a className="ed-text-link" href={link.url} key={`${link.label}-${link.url}`} target="_blank" rel="noopener noreferrer">{link.label} <ArrowUpRight size={15} /></a>)}
                <button className="ed-text-link" type="button" onClick={copyLink}><Link2 size={15} /> {shareStatus === "copied" ? "Link copied" : "Copy link"}</button>
              </div>
              <div className="ed-case-share" aria-live="polite">
                {shareStatus === "copied" && <span>Case study link copied to clipboard.</span>}
                {shareStatus === "manual" && <label>Copy this case study URL<input ref={copyInput} readOnly value={window.location.href} /></label>}
              </div>
              {!!project.tags?.length && <ul className="ed-tags" aria-label="Technologies">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>}
            </section>
            <ProjectPreview project={project} />
            <ProjectCaseStudy key={slug} study={project.caseStudy} standalone />
            {project.description && project.description !== project.short && <div className="ed-case-more"><h2>About the project</h2><p>{project.description}</p></div>}
            <div className="ed-case-navigation"><Link to="/" state={{ scrollTo: "projects" }} className="ed-text-link"><ArrowLeft size={16} /> Back to selected work</Link></div>
          </>
        )}
      </main>
      <footer className="ed-case-footer">© {new Date().getFullYear()} {site.name}</footer>
    </div>
  );
}

export default function CaseStudyPage() {
  return <ThemeProvider><CaseStudyContent /></ThemeProvider>;
}
