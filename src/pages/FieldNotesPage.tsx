import { useEffect, useMemo, useState } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { Menu, Moon, Sun, X, ArrowUpRight, Search } from "lucide-react";
import { ThemeProvider } from "../components/ThemeProvider";
import { useTheme } from "../context/ThemeContext";
import { monogram, nameParts, site } from "../config/site";
import {
  FIELD_NOTE_CATEGORIES,
  fieldNotes,
  fieldNotesAreDemo,
  notePath,
  safeExternalUrl,
  type FieldNote,
} from "../content/fieldNotes";
import "../editorial.css";

const sectionLinks = [
  ["about", "About"], ["projects", "Work"], ["approach", "Approach"],
  ["atlas", "Atlas"], ["skills", "Expertise"], ["contact", "Contact"],
].filter(([id]) => id !== "atlas" || site.features.atlas);

function formatDate(date: string) {
  const value = new Date(`${date}T12:00:00Z`);
  return new Intl.DateTimeFormat("en", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }).format(value);
}

function NotesHeader() {
  const { dark, toggle } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => setMenuOpen(false), [location.pathname]);
  const goToSection = (id: string) => {
    setMenuOpen(false);
    navigate("/", { state: { scrollTo: id } });
  };

  return (
    <header className="ed-header ed-notes-header">
      <Link className="ed-brand" to="/" aria-label={`${site.name} portfolio home`}>
        <span className="ed-monogram">{monogram}</span>
        <span>{nameParts[0]}{nameParts.length > 1 && <><br /><strong>{nameParts.slice(1).join(" ")}</strong></>}</span>
      </Link>
      <nav id="ed-primary-nav" className={`ed-nav ${menuOpen ? "ed-nav-open" : ""}`} aria-label="Primary navigation">
        {sectionLinks.map(([id, label]) => (
          <a href={`/#${id}`} key={id} onClick={(event) => { event.preventDefault(); goToSection(id); }}>{label}</a>
        ))}
        <Link to="/notes" aria-current="page" onClick={() => setMenuOpen(false)}>Field Notes</Link>
      </nav>
      <div className="ed-header-actions">
        <button className="ed-icon-button" type="button" aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} onClick={toggle}>
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button type="button" className="ed-icon-button ed-mobile-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="ed-primary-nav" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  );
}

function NoteRow({ note }: { note: FieldNote }) {
  return (
    <Link className="ed-note-row" to={notePath(note.slug)}>
      <time className="ed-note-date" dateTime={note.date}>{formatDate(note.date)}</time>
      <span className="ed-note-row-main">
        <span className="ed-note-row-title">{note.title}</span>
        <span className="ed-note-summary">{note.summary}</span>
        <span className="ed-note-mobile-meta">{note.category} · {note.minutes} min</span>
      </span>
      <span className="ed-note-meta">{note.category} · {note.minutes} min</span>
      <ArrowUpRight className="ed-note-arrow" size={19} aria-hidden="true" />
    </Link>
  );
}

function NotesIndex() {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const counts = useMemo(() => Object.fromEntries(
    ["All", ...FIELD_NOTE_CATEGORIES].map((name) => [name, name === "All" ? fieldNotes.length : fieldNotes.filter((note) => note.category === name).length]),
  ), []);
  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    return fieldNotes.filter((note) => (category === "All" || note.category === category) &&
      (!term || `${note.title} ${note.summary} ${note.category} ${note.body}`.toLocaleLowerCase().includes(term)));
  }, [category, query]);

  return (
    <main id="field-notes-main" tabIndex={-1} className="ed-notes-wrap ed-notes-index">
      <div className="ed-notes-intro">
        <div>
          <div className="ed-notes-kicker">Field Notes <span>/</span> Ideas in practice</div>
          <h1>Notes<br />from the<br />workbench.</h1>
        </div>
        <p className="ed-notes-intro-copy">Short explorations of systems, software, and the small decisions that make useful things work.</p>
      </div>
      {fieldNotesAreDemo && <p className="ed-notes-demo-banner" role="status">Local demo examples · illustrative content, not personal work history</p>}
      <div className="ed-notes-controls">
        <div className="ed-notes-categories" role="group" aria-label="Filter Field Notes by category">
          {["All", ...FIELD_NOTE_CATEGORIES].map((name) => (
            <button key={name} type="button" className={`ed-note-chip${category === name ? " is-selected" : ""}`} aria-pressed={category === name} onClick={() => setCategory(name)}>
              {name} <span>{counts[name]}</span>
            </button>
          ))}
        </div>
        <label className="ed-notes-search-wrap">
          <span className="ed-sr">Search published notes</span>
          <input className="ed-notes-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search notes" />
          <Search size={17} aria-hidden="true" />
        </label>
      </div>
      {filtered.length > 0 ? (
        <section className="ed-notes-list" aria-label="Field Notes" aria-live="polite">
          {filtered.map((note) => <NoteRow key={note.slug} note={note} />)}
        </section>
      ) : (
        <div className="ed-notes-empty" role="status">
          <span className="ed-index">{fieldNotes.length === 0 ? "NO NOTES PUBLISHED" : "NO MATCHES"}</span>
          <h2>{fieldNotes.length === 0 ? "The workbench is quiet for now." : "Nothing found for that search."}</h2>
          <p>{fieldNotes.length === 0 ? "Field Notes will appear here after they’re written and approved for publication." : "Try another phrase or choose All to see every published note."}</p>
          {(category !== "All" || query) && <button className="ed-text-link ed-notes-reset" type="button" onClick={() => { setCategory("All"); setQuery(""); }}>Clear filters</button>}
        </div>
      )}
      <footer className="ed-notes-footer">© {new Date().getFullYear()} {site.name} <span>Field Notes</span></footer>
    </main>
  );
}

function ArticleLink({ href, children }: { href?: string; children?: React.ReactNode }) {
  if (href?.startsWith("/notes/")) {
    const slug = href.slice("/notes/".length);
    if (fieldNotes.some((note) => note.slug === slug)) return <Link to={notePath(slug)}>{children}</Link>;
    return <>{children}</>;
  }
  const safeUrl = safeExternalUrl(href);
  return safeUrl ? <a href={safeUrl} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={13} aria-hidden="true" /></a> : <>{children}</>;
}

const markdownComponents: Components = {
  a: ({ href, children }) => <ArticleLink href={href}>{children}</ArticleLink>,
  pre: ({ children }) => <pre className="ed-note-code" tabIndex={0}>{children}</pre>,
  code: ({ children, className }) => <code className={className}>{children}</code>,
};

function FieldNoteArticle({ note }: { note: FieldNote }) {
  const index = fieldNotes.findIndex((item) => item.slug === note.slug);
  const previous = fieldNotes[index + 1];
  const next = fieldNotes[index - 1];
  const navigate = useNavigate();
  const sources = note.sources.filter((source) =>
    typeof source.noteSlug === "string" ? fieldNotes.some((item) => item.slug === source.noteSlug) : Boolean(safeExternalUrl(source.url)),
  );

  return (
    <main id="field-notes-main" tabIndex={-1} className="ed-notes-wrap ed-note-article">
      <Link className="ed-notes-back" to="/notes">← &nbsp;All Field Notes</Link>
      <header className="ed-note-article-head">
        <div className="ed-notes-kicker">{note.category} <span>/</span> {fieldNotesAreDemo ? "Sample topic" : "Field Note"}</div>
        <h1>{note.title}</h1>
        <p className="ed-note-dek">{note.summary}</p>
        <div className="ed-note-byline"><time dateTime={note.date}>{formatDate(note.date)}</time><span aria-hidden="true">·</span><span>{note.minutes} min read</span>{fieldNotesAreDemo && <><span aria-hidden="true">·</span><span>Sample learning note</span></>}</div>
      </header>
      <article className="ed-note-body">
        <ReactMarkdown components={markdownComponents}>{note.body}</ReactMarkdown>
        {sources.length > 0 && <aside className="ed-note-sources" aria-label="Sources and further reading">
          <strong>Source &amp; further reading</strong>
          <ul>{sources.map((source, position) => <li key={`${source.label}-${position}`}><ArticleLink href={source.noteSlug ? notePath(source.noteSlug) : source.url}>{source.label}</ArticleLink></li>)}</ul>
        </aside>}
        {(previous || next) && <nav className="ed-note-adjacent" aria-label="Adjacent Field Notes">
          {previous ? <Link to={notePath(previous.slug)}><span>← Previous note</span>{previous.title}</Link> : <span />}
          {next ? <Link to={notePath(next.slug)}><span>Next note →</span>{next.title}</Link> : <span />}
        </nav>}
      </article>
      {fieldNotesAreDemo && <p className="ed-note-demo-foot">Demo content for local review only.</p>}
      <footer className="ed-notes-footer"><button type="button" className="ed-text-link" onClick={() => navigate("/notes")}>← Back to Field Notes</button><span>© {new Date().getFullYear()} {site.name}</span></footer>
    </main>
  );
}

function FieldNotesContent() {
  const { slug } = useParams();
  const note = slug ? fieldNotes.find((item) => item.slug === slug) : undefined;
  const location = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }); }, [location.pathname]);
  return <div className="ed-portfolio ed-notes-app"><a className="ed-skip" href="#field-notes-main" onClick={(event) => { event.preventDefault(); const target = document.getElementById("field-notes-main"); target?.focus(); target?.scrollIntoView({ block: "start", behavior: "instant" }); }}>Skip to Field Notes</a><NotesHeader />{slug ? (note ? <FieldNoteArticle note={note} /> : <main id="field-notes-main" tabIndex={-1} className="ed-notes-wrap ed-notes-empty"><span className="ed-index">NOTE NOT FOUND</span><h1>This note isn’t available.</h1><p>Only published Field Notes can be opened here.</p><Link className="ed-text-link" to="/notes">Browse Field Notes <ArrowUpRight size={14} /></Link></main>) : <NotesIndex />}</div>;
}

export default function FieldNotesPage() {
  return <ThemeProvider><FieldNotesContent /></ThemeProvider>;
}
