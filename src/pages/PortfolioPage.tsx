import { useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { ThemeProvider } from "../components/ThemeProvider";
import { useTheme } from "../context/ThemeContext";
import { ContactForm } from "../components/ContactForm";
import { PORTFOLIO_INFO } from "../config/portfolioData";
import type { Project } from "../types/portfolio";
import { ProjectModal } from "../components/ProjectModal";
import CLIResume from "../components/CLIResume";
import { GitHubCity } from "../components/GitHubCity";
import { WORLD_LAND_PATH } from "../assets/worldLand";
import "../editorial.css";

const profile = PORTFOLIO_INFO.personal;
const projects = PORTFOLIO_INFO.projects ?? [];
const clientProjects = PORTFOLIO_INFO.clientWork?.projects ?? [];
const email = profile.contact?.email ?? "";
const nav = [
  ["about", "About"],
  ["projects", "Work"],
  ["approach", "Approach"],
  ["atlas", "Atlas"],
  ["skills", "Expertise"],
  ["contact", "Contact"],
] as const;

function jump(event: MouseEvent<HTMLAnchorElement>, id: string) {
  event.preventDefault();
  const target = document.getElementById(id);
  target?.focus({ preventScroll: true });
  target?.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
}

function RollingWord({
  first,
  second,
  rolled,
}: {
  first: string;
  second: string;
  rolled: boolean;
}) {
  return (
    <div className={`ed-roll ${rolled ? "ed-rolled" : ""}`} aria-hidden="true">
      {[first, second].map((word, row) => (
        <div className={`ed-roll-row ed-roll-row-${row}`} key={word}>
          {Array.from(word, (letter, i) => (
            <span
              className="ed-roll-letter"
              key={i}
              style={{ "--i": i } as CSSProperties}
            >
              {letter}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function EditorialHero() {
  const [rolled, setRolled] = useState(false);
  const images = Array.isArray(profile.avatar)
    ? profile.avatar
    : [profile.avatar];
  const preferred = images[1] ?? images[0];
  const photo = typeof preferred === "string" ? preferred : preferred?.url;
  useEffect(() => {
    const onScroll = () =>
      setRolled(
        window.scrollY > 100 &&
          !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      );
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <section
      id="about"
      tabIndex={-1}
      className="ed-hero"
      aria-labelledby="ed-title"
    >
      <div className="ed-hero-top">
        <span>
          <span className="ed-dot" /> BASED IN BENGALURU, INDIA
        </span>
        <span>INDEPENDENT BUILDER / FULL STACK</span>
      </div>
      <h1 id="ed-title" className="ed-sr">
        {profile.name} — Full-stack engineer and product builder
      </h1>
      <RollingWord first="ENGINEER" second="PORTFOLIO" rolled={rolled} />
      <div className="ed-hero-stage">
        <div className="ed-hero-intro">
          <span className="ed-index">01 / INTRODUCTION</span>
          <h2>
            I build things
            <br />
            that <em>work.</em>
          </h2>
          <p>
            From the first pixel to the last mile of infrastructure. Thoughtful
            products, resilient systems, and AI that solves real problems.
          </p>
          <a
            className="ed-pill ed-primary"
            href="#projects"
            onClick={(e) => jump(e, "projects")}
          >
            Explore my work <ArrowDown size={16} />
          </a>
        </div>
        <div className="ed-portrait">
          <div className="ed-portrait-grid" aria-hidden="true" />
          {photo?.endsWith("profile1.jpg") ? (
            <svg
              className="ed-portrait-cutout"
              viewBox="345 260 680 1090"
              role="img"
              aria-label={profile.name}
            >
              <defs>
                <clipPath id="ed-profile-silhouette">
                  <path d="M 579,346 C 583,337 584,328 603,323 C 625,315 647,300 677,298 C 708,292 750,299 772,310 C 794,320 806,333 814,347 L 811,359 C 815,384 814,425 806,455 C 805,491 791,515 779,535 L 781,555 C 791,567 803,586 821,601 C 863,619 903,641 924,665 C 946,685 957,716 959,750 L 960,894 C 963,940 959,983 947,1009 C 938,1031 913,1048 889,1055 L 892,1190 C 893,1236 904,1283 901,1315 C 891,1343 853,1357 823,1365 L 523,1375 C 489,1365 463,1344 455,1327 L 466,1291 C 474,1230 481,1161 488,1101 L 497,1031 C 477,1022 457,1019 446,1003 C 425,969 434,923 436,890 L 446,790 C 449,735 460,689 481,660 C 505,639 542,617 576,610 L 604,598 C 598,588 593,572 595,553 L 590,535 L 591,516 L 588,510 L 596,492 L 586,485 L 597,456 L 598,437 C 596,422 597,405 604,386 L 597,362 C 588,356 581,352 579,346 Z" />
                </clipPath>
              </defs>
              <image
                href={photo}
                width="1367"
                height="1512"
                clipPath="url(#ed-profile-silhouette)"
              />
            </svg>
          ) : (
            photo && <img src={photo} alt={profile.name} fetchPriority="high" />
          )}
          <span className="ed-portrait-caption">
            <span className="ed-dot" /> SATYA SUBUDHI <span> / </span> ENGINEER
          </span>
          <span className="ed-portrait-label">FIG. 01</span>
        </div>
        <div className="ed-hero-proof">
          <span className="ed-index">AT A GLANCE</span>
          <div>
            <strong>7+</strong>
            <span>Years in engineering</span>
          </div>
          <div>
            <strong>2</strong>
            <span>Cloud ecosystems</span>
          </div>
          <div>
            <strong>{projects.length + clientProjects.length}</strong>
            <span>Featured builds</span>
          </div>
        </div>
      </div>
      <div className="ed-hero-bottom">
        <span>REACT / PYTHON / AI / CLOUD</span>
        <span className="ed-scroll-label">
          SCROLL TO EXPLORE <ArrowDown size={13} />
        </span>
        <span>PORTFOLIO / 01</span>
      </div>
    </section>
  );
}

function ProjectFeature({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  const preview =
    project.id === "diagramwise"
      ? `${import.meta.env.BASE_URL}diagramwise.png`
      : project.image?.startsWith(import.meta.env.BASE_URL)
        ? project.image
        : (project.artwork ?? project.image);
  return (
    <article className="ed-project ed-reveal">
      <button
        className="ed-project-visual"
        type="button"
        onClick={onOpen}
        aria-label={`View ${project.title} project details`}
      >
        <div className="ed-project-top">
          <span>PROJECT / {String(index + 1).padStart(2, "0")}</span>
          <span>
            {project.isUnderDevelopment ? "IN DEVELOPMENT" : "SELECTED WORK"}
          </span>
        </div>
        {preview ? (
          <img
            src={preview}
            alt={
              project.id === "diagramwise"
                ? (project.imageAlt ?? project.title)
                : preview === project.artwork
                  ? `${project.title} illustration`
                  : (project.imageAlt ?? project.title)
            }
            loading="lazy"
          />
        ) : (
          <div className="ed-project-placeholder">{project.title}</div>
        )}
        <span className="ed-project-arrow" aria-hidden="true">
          <ArrowUpRight size={27} />
        </span>
      </button>
      <div className="ed-project-caption">
        <div>
          <h3>{project.title}</h3>
          <p>{project.short ?? project.description}</p>
        </div>
        <div className="ed-project-actions">
          <button type="button" className="ed-text-link" onClick={onOpen}>
            Details <ArrowUpRight size={15} />
          </button>
          {project.links?.find(
            (link) => link.label.toLowerCase() === "github",
          ) && (
            <a
              className="ed-text-link"
              href={
                project.links.find(
                  (link) => link.label.toLowerCase() === "github",
                )!.url
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              Source <ArrowUpRight size={15} />
            </a>
          )}
        </div>
        <ul className="ed-tags" aria-label="Technologies">
          {project.tags?.slice(0, 5).map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function WorkAtlas({ onOpen }: { onOpen: (project: Project) => void }) {
  return (
    <section
      id="atlas"
      tabIndex={-1}
      className="ed-section ed-atlas"
      aria-labelledby="atlas-title"
    >
      <div className="ed-section-heading ed-reveal">
        <span className="ed-index">04 / BUILD ATLAS</span>
        <h2 id="atlas-title">
          Local roots.
          <br />
          Internet scale.
        </h2>
        <p>
          My base is Bengaluru. My work spans the interface, the cloud, and the
          systems in between.
        </p>
      </div>
      <div className="ed-map ed-reveal">
        <svg
          viewBox="0 0 800 400"
          role="img"
          aria-labelledby="map-title map-desc"
          preserveAspectRatio="xMidYMid meet"
        >
          <title id="map-title">World map with Bengaluru marked</title>
          <desc id="map-desc">
            A world coastline map showing Bengaluru, India, the base of Satya's
            work.
          </desc>
          <defs>
            <pattern
              id="ed-map-grid"
              width="15"
              height="15"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1.2" fill="currentColor" opacity=".21" />
            </pattern>
          </defs>
          <rect width="800" height="400" fill="url(#ed-map-grid)" />
          <g
            fill="currentColor"
            opacity=".24"
            stroke="currentColor"
            strokeWidth=".5"
          >
            <path d={WORLD_LAND_PATH} fillRule="evenodd" />
          </g>
          <path
            d="M572.4 171.2L572.4 105 605 105"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="5 5"
            fill="none"
            opacity=".6"
          />
          <circle
            className="ed-map-ripple"
            cx="572.4"
            cy="171.2"
            r="17"
            fill="none"
            stroke="#dd4d35"
            strokeWidth="1.5"
          />
          <circle cx="572.4" cy="171.2" r="6.5" fill="#dd4d35" />
          <circle cx="572.4" cy="171.2" r="2" fill="#fff" />
        </svg>
        <div className="ed-map-card">
          <span className="ed-dot" />
          <div>
            <strong>Bengaluru, IN</strong>
            <span>Home base · 12.97° N, 77.59° E</span>
          </div>
        </div>
        <div
          className="ed-map-projects"
          aria-label="Selected builds from Bengaluru"
        >
          {projects.slice(0, 3).map((project, index) => (
            <button
              type="button"
              key={project.id ?? project.title}
              className="ed-map-project"
              style={{ "--i": index } as CSSProperties}
              onClick={() => onOpen(project)}
              aria-label={`Explore ${project.title} from build atlas`}
            >
              <span className="ed-map-project-number">0{index + 1}</span>
              <span>
                <strong>{project.title}</strong>
                <small>{project.tags?.[0] ?? "Product"}</small>
              </span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className="ed-map-caption">
          <span>WORLD / BUILD ATLAS</span>
          <span>UTC +05:30</span>
        </div>
      </div>
      <div className="ed-atlas-stats">
        {[
          "Design & architecture",
          "Full-stack development",
          "Cloud & AI engineering",
        ].map((item, index) => (
          <div className="ed-reveal" key={item}>
            <span>0{index + 1}</span>
            <strong>{item}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

function PortfolioContent() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [showCLI, setShowCLI] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string>("about");
  const { dark, toggle } = useTheme();
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observed = root.current?.querySelectorAll(".ed-reveal");
    if (
      !observed ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("ed-revealed");
            io.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 },
    );
    observed.forEach((el) => io.observe(el));
    root.current?.classList.add("ed-motion-ready");
    const motionRoot = root.current;
    return () => {
      io.disconnect();
      motionRoot?.classList.remove("ed-motion-ready");
    };
  }, []);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-18% 0px -64% 0px" },
    );
    nav.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  const configured = PORTFOLIO_INFO.projectDisplay?.featuredCount ?? 3;
  const count = Number.isFinite(configured)
    ? Math.max(0, Math.floor(configured))
    : 3;
  const featured = projects.slice(0, count);
  const remainder = projects.slice(count);
  const roles = PORTFOLIO_INFO.experience ?? [];
  return (
    <div className="ed-portfolio" ref={root}>
      <a
        className="ed-skip"
        href="#projects"
        onClick={(e) => jump(e, "projects")}
      >
        Skip to selected work
      </a>
      <header
        className="ed-header"
        onKeyDown={(e) => {
          if (e.key === "Escape" && menuOpen) {
            setMenuOpen(false);
            root.current
              ?.querySelector<HTMLButtonElement>(".ed-mobile-toggle")
              ?.focus();
          }
        }}
      >
        <a
          className="ed-brand"
          href="#about"
          onClick={(e) => {
            jump(e, "about");
            setMenuOpen(false);
          }}
        >
          <span className="ed-monogram">S.</span>
          <span>
            Satya
            <br />
            <strong>Subudhi</strong>
          </span>
        </a>
        <nav
          id="ed-primary-nav"
          className={`ed-nav ${menuOpen ? "ed-nav-open" : ""}`}
          aria-label="Primary navigation"
        >
          {nav.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              onClick={(e) => {
                jump(e, id);
                setMenuOpen(false);
              }}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="ed-header-actions">
          <button
            className="ed-icon-button"
            type="button"
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            onClick={toggle}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            className="ed-pill ed-cli"
            aria-label="Open CLI résumé"
            onClick={() => setShowCLI(true)}
          >
            CLI <span>résumé</span>
            <ArrowUpRight size={15} />
          </button>
          <button
            type="button"
            className="ed-icon-button ed-mobile-toggle"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="ed-primary-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>
      <CLIResume open={showCLI} onClose={() => setShowCLI(false)} />
      <main>
        <EditorialHero />
        <section id="projects" tabIndex={-1} className="ed-section">
          <div className="ed-section-heading ed-reveal">
            <span className="ed-index">02 / SELECTED WORK</span>
            <h2>
              From idea
              <br />
              to <em>impact.</em>
            </h2>
            <p>
              Products I've designed and built across system design, learning,
              and cloud infrastructure. Explore the details behind each one.
            </p>
          </div>
          <div className="ed-projects">
            {featured.map((project, index) => (
              <ProjectFeature
                key={project.id ?? project.title}
                project={project}
                index={index}
                onOpen={() => setSelected(project)}
              />
            ))}
          </div>
          {remainder.length > 0 && (
            <details className="ed-more">
              <summary>More projects ({remainder.length})</summary>
              <div className="ed-projects">
                {remainder.map((project, index) => (
                  <ProjectFeature
                    key={project.id ?? project.title}
                    project={project}
                    index={index + featured.length}
                    onOpen={() => setSelected(project)}
                  />
                ))}
              </div>
            </details>
          )}
          {clientProjects.length > 0 && (
            <div id="client-work" className="ed-client">
              <div className="ed-section-heading ed-reveal">
                <span className="ed-index">CLIENT WORK</span>
                <h2>Made together.</h2>
                <p>Useful experiences for real businesses.</p>
              </div>
              <div className="ed-projects">
                {clientProjects.map((project, index) => (
                  <ProjectFeature
                    key={project.id ?? project.title}
                    project={project}
                    index={index}
                    onOpen={() => setSelected(project)}
                  />
                ))}
              </div>
            </div>
          )}
        </section>
        <section id="approach" tabIndex={-1} className="ed-section ed-practice">
          <div className="ed-section-heading ed-reveal">
            <span className="ed-index">03 / MY APPROACH</span>
            <h2>
              Think deeply.
              <br />
              Build deliberately.
            </h2>
            <p>
              Good engineering is more than working code. It's choosing the
              right thing to build, and seeing it through.
            </p>
          </div>
          {[
            [
              "01",
              "Understand",
              "Find the real problem. Start with the people, the friction, and the change that matters.",
            ],
            [
              "02",
              "Make",
              "Connect design, APIs and system decisions into a thoughtful, useful product.",
            ],
            [
              "03",
              "Ship",
              "Test the details, build resilient cloud foundations, and carry the work into production.",
            ],
          ].map(([number, title, copy]) => (
            <article className="ed-practice-row ed-reveal" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
              <ArrowUpRight size={21} />
            </article>
          ))}
          <div className="ed-career">
            <span className="ed-index">CAREER / EXPERIENCE</span>
            {roles.map((role) => (
              <article className="ed-role" key={role.id ?? role.title}>
                <div>
                  <h3>{role.title}</h3>
                  <p>{role.company}</p>
                </div>
                <span>
                  {typeof role.date === "string"
                    ? role.date
                    : [
                        role.date?.start,
                        role.date?.present ? "Present" : role.date?.end,
                      ]
                        .filter(Boolean)
                        .join(" – ")}
                </span>
              </article>
            ))}
            <Link to="/resume" className="ed-text-link">
              Full experience <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>
        <WorkAtlas onOpen={setSelected} />
        <section id="skills" tabIndex={-1} className="ed-section ed-skills">
          <div className="ed-section-heading ed-reveal">
            <span className="ed-index">05 / EXPERTISE</span>
            <h2>
              Interface to
              <br />
              infrastructure.
            </h2>
            <p>Practical tools for a complete product delivery journey.</p>
          </div>
          <div className="ed-skill-grid">
            {(PORTFOLIO_INFO.skills ?? []).map((group, index) => (
              <article
                key={group.title ?? index}
                className="ed-skill ed-reveal"
              >
                <span>0{index + 1} /</span>
                <h3>{group.title ?? "Tools"}</h3>
                <p>{group.skills.map((skill) => skill.name).join(" · ")}</p>
              </article>
            ))}
          </div>
        </section>
        <div className="ed-section ed-city">
          <GitHubCity />
        </div>
        <section id="contact" tabIndex={-1} className="ed-contact">
          <div className="ed-contact-inner">
            <div>
              <span className="ed-index">06 / CONTACT</span>
              <h2>
                Let’s make
                <br />
                something <em>useful.</em>
              </h2>
              <p>
                Have an idea for a new product, an engineering challenge, or a
                collaboration? Let's talk.
              </p>
              {email && (
                <a className="ed-email" href={`mailto:${email}`}>
                  {email} <ArrowUpRight size={20} />
                </a>
              )}
              <div className="ed-socials">
                {profile.contact?.socials?.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {s.label} <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
              <div className="ed-resume-links">
                <Link to="/resume">
                  View résumé <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
                <a href={`${import.meta.env.BASE_URL}resume.pdf`}>
                  PDF <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="ed-contact-form">
              <ContactForm sendTo={email} />
            </div>
          </div>
          <footer className="ed-footer">
            <div className="ed-footer-top">
              <span>
                © {new Date().getFullYear()} {profile.name}
              </span>
              <a href="#about" onClick={(e) => jump(e, "about")}>
                Back to top <ArrowUp size={13} aria-hidden="true" />
              </a>
            </div>
            <div className="ed-footer-name" aria-label={profile.name}>
              {profile.name
                .toUpperCase()
                .split("")
                .map((letter, i) => (
                  <span key={i} aria-hidden="true">
                    {letter === " " ? "\u00a0" : letter}
                  </span>
                ))}
            </div>
          </footer>
        </section>
      </main>
      <ProjectModal
        project={selected}
        open={!!selected}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}

export default function PortfolioPage() {
  return (
    <ThemeProvider>
      <PortfolioContent />
    </ThemeProvider>
  );
}
