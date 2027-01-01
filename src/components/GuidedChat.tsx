import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  BriefcaseBusiness,
  Compass,
  ExternalLink,
  Mail,
  MessageCircle,
  Send,
  SquareTerminal,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { PORTFOLIO_INFO } from "../config/portfolioData";
import { asset } from "../config/site";
import { safeExternalUrl, notePath, publishedFieldNotes } from "../content/fieldNotes";
import { caseStudyPath } from "../lib/projectRoutes";
import {
  AssistantApiError,
  assistantConfigured,
  dailyLimitMessage,
  queryAssistant,
} from "../lib/assistantApi";
import type { AssistantSource } from "../lib/assistantApi";
import type { Project } from "../types/portfolio";
import CliCompanion from "./CliCompanion";
import "./GuidedChat.css";

type GuidedAction = {
  label: string;
  detail: string;
  icon: LucideIcon;
  to?: string;
  href?: string;
  section?: string;
};

type GuidedTopic = {
  id: string;
  label: string;
  detail: string;
  icon: LucideIcon;
  answer: string;
  actions: GuidedAction[];
};

type GuidedChatProps = {
  open: boolean;
  hideLauncher?: boolean;
  onOpen: () => void;
  onClose: () => void;
  onOpenTerminal: () => void;
  onNavigateSection: (section: string) => void;
};

type Reference = { label: string; slug?: string };
type OpenAnswer = {
  question: string;
  answer: string;
  references: Reference[];
  kind: "answer" | "limit" | "error";
};

const projects = [
  ...(PORTFOLIO_INFO.projects ?? []),
  ...(PORTFOLIO_INFO.clientWork?.projects ?? []),
];
const latestNote = publishedFieldNotes[0];
const profile = PORTFOLIO_INFO.personal;
const email = profile.contact?.email;

function findProject(id: string) {
  return projects.find((project) => project.id === id);
}

function projectAction(
  project: Project | undefined,
  detail: string,
  fallbackSection = "projects",
): GuidedAction {
  const to = project ? caseStudyPath(project) : undefined;
  const href = !to && project?.href ? safeExternalUrl(project.href) ?? undefined : undefined;
  return {
    label: project?.title ?? "Browse my work",
    detail: project?.short ?? detail,
    icon: BriefcaseBusiness,
    ...(to ? { to } : href ? { href } : { section: fallbackSection }),
  };
}

const diagramwise = findProject("diagramwise");
const testThat = findProject("test-that");
const learnAlgo = findProject("learn-algo");

const topics: GuidedTopic[] = [
  {
    id: "work",
    label: "Explore my work",
    detail: "Projects and case studies",
    icon: Compass,
    answer:
      "Most of my work sits between the product people use and the systems underneath it. Diagramwise is a good place to see how I approach a complex workspace.",
    actions: [
      projectAction(diagramwise, "A system design workspace"),
      projectAction(testThat, "AI-assisted browser testing"),
      {
        label: "Browse all projects",
        detail: "See selected builds and client work",
        icon: ArrowUpRight,
        section: "projects",
      },
    ],
  },
  {
    id: "hiring",
    label: "I’m hiring",
    detail: "Experience, résumé and contact",
    icon: BriefcaseBusiness,
    answer:
      "If you’re hiring for full-stack, platform or applied AI engineering, my experience spans product interfaces, Python services and cloud delivery. Here are the useful next steps.",
    actions: [
      {
        label: "View my résumé",
        detail: "Roles, skills and experience",
        icon: ArrowUpRight,
        to: "/resume",
      },
      {
        label: "Open résumé PDF",
        detail: "A print-ready copy",
        icon: ExternalLink,
        href: asset(PORTFOLIO_INFO.meta?.pdf ?? "resume.pdf"),
      },
      {
        label: "Get in touch",
        detail: email ? `Email ${email}` : "Use the contact section",
        icon: Mail,
        ...(email ? { href: `mailto:${encodeURIComponent(email)}` } : { section: "contact" }),
      },
    ],
  },
  {
    id: "engineering",
    label: "AI & engineering",
    detail: "Applied AI, systems and guardrails",
    icon: BrainCircuit,
    answer:
      "I’ve worked on agentic workflows, retrieval and engineering automation. I also wrote down what I learned while testing this portfolio assistant’s boundaries.",
    actions: [
      ...(latestNote
        ? [{
            label: "Read my AI assistant note",
            detail: latestNote.title,
            icon: BookOpen,
            to: notePath(latestNote.slug),
          }]
        : [{
            label: "Browse Field Notes",
            detail: "Notes on systems and engineering",
            icon: BookOpen,
            to: "/notes",
          }]),
      projectAction(testThat, "AI-assisted browser testing"),
      {
        label: "See relevant experience",
        detail: "Agent workflows and engineering automation",
        icon: ArrowUpRight,
        to: "/resume",
      },
    ],
  },
  {
    id: "learning",
    label: "What I’m learning",
    detail: "Field Notes and ideas in practice",
    icon: BookOpen,
    answer:
      "I keep Field Notes on the decisions and edge cases that change how I build. They’re a short record of the thinking behind the work, not a grand theory of everything.",
    actions: [
      ...(latestNote
        ? [{
            label: "Open the latest Field Note",
            detail: latestNote.title,
            icon: BookOpen,
            to: notePath(latestNote.slug),
          }]
        : [{
            label: "Browse Field Notes",
            detail: "Notes on systems and engineering",
            icon: BookOpen,
            to: "/notes",
          }]),
      {
        label: "All Field Notes",
        detail: "Browse the complete notes list",
        icon: ArrowUpRight,
        to: "/notes",
      },
      projectAction(learnAlgo, "An interactive learning project"),
    ],
  },
];

function referencesFor(sources: AssistantSource[] | undefined): Reference[] {
  if (!Array.isArray(sources)) return [];
  const references: Reference[] = [];
  for (const source of sources) {
    if (source.kind === "field-note" && typeof source.slug === "string") {
      const note = publishedFieldNotes.find((candidate) => candidate.slug === source.slug);
      if (note && !references.some((item) => item.slug === note.slug)) {
        references.push({ label: note.title, slug: note.slug });
      }
    } else if (source.kind === "resume" && !references.some((item) => item.label === "Public résumé")) {
      references.push({ label: "Public résumé" });
    }
  }
  return references;
}

export default function GuidedChat({
  open,
  hideLauncher = false,
  onOpen,
  onClose,
  onOpenTerminal,
  onNavigateSection,
}: GuidedChatProps) {
  const [topicId, setTopicId] = useState<string | null>(null);
  const [question, setQuestion] = useState("");
  const [pending, setPending] = useState(false);
  const [openAnswer, setOpenAnswer] = useState<OpenAnswer | null>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const wasOpen = useRef(false);
  const restoreFocus = useRef(true);
  const topic = useMemo(() => topics.find((item) => item.id === topicId), [topicId]);

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => closeRef.current?.focus());
    } else if (wasOpen.current && restoreFocus.current) {
      requestAnimationFrame(() => launcherRef.current?.focus());
    }
    wasOpen.current = open;
    restoreFocus.current = true;
  }, [open]);

  function close(restore = true) {
    restoreFocus.current = restore;
    onClose();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== "Tab" || !panelRef.current) return;
    const controls = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((element) => element.offsetParent !== null);
    if (!controls.length) return;
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  async function submitQuestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitted = question.trim();
    if (!submitted || pending) return;
    setQuestion("");
    setPending(true);
    setOpenAnswer({ question: submitted, answer: "", references: [], kind: "answer" });
    try {
      const response = await queryAssistant(submitted);
      if (typeof response.answer !== "string" || !response.answer.trim()) {
        setOpenAnswer({
          question: submitted,
          answer: "I couldn’t find a grounded answer in my public portfolio details.",
          references: [],
          kind: "error",
        });
      } else {
        setOpenAnswer({
          question: submitted,
          answer: response.answer.trim(),
          references: referencesFor(response.sources),
          kind: "answer",
        });
      }
    } catch (error) {
      if (error instanceof AssistantApiError && error.code === "daily_limit") {
        setOpenAnswer({ question: submitted, answer: dailyLimitMessage(), references: [], kind: "limit" });
      } else if (error instanceof AssistantApiError && error.code === "not_configured") {
        setOpenAnswer({
          question: submitted,
          answer: "Open questions aren’t configured for this copy of the portfolio. The guided links and terminal commands still work.",
          references: [],
          kind: "error",
        });
      } else {
        setOpenAnswer({
          question: submitted,
          answer: "I can’t reach the assistant right now. The guided links and terminal commands still work.",
          references: [],
          kind: "error",
        });
      }
    } finally {
      setPending(false);
    }
  }

  function goToSection(section: string) {
    close(false);
    window.requestAnimationFrame(() => onNavigateSection(section));
  }

  function renderAction(action: GuidedAction) {
    const Icon = action.icon;
    const content = (
      <>
        <Icon className="guided-chat__action-icon" size={17} aria-hidden="true" />
        <span className="guided-chat__action-copy">
          <strong>{action.label}</strong>
          <small>{action.detail}</small>
        </span>
        <ArrowUpRight className="guided-chat__action-end" size={15} aria-hidden="true" />
      </>
    );
    const className = "guided-chat__action";
    if (action.to) {
      return <Link className={className} to={action.to} onClick={() => close(false)} key={action.label}>{content}</Link>;
    }
    if (action.href) {
      const external = action.href.startsWith("https:");
      return <a className={className} href={action.href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} onClick={() => close(false)} key={action.label}>{content}</a>;
    }
    return <button className={className} type="button" onClick={() => goToSection(action.section ?? "projects")} key={action.label}>{content}</button>;
  }

  return (
    <>
      {!hideLauncher && (
        <button
          ref={launcherRef}
          type="button"
          className="guided-chat__launcher"
          aria-label="Chat with Satya"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="guided-chat-panel"
          hidden={open}
          onClick={onOpen}
        >
          <CliCompanion decorative className="guided-chat__launcher-mascot" />
          <span>Chat with Satya</span>
          <MessageCircle size={17} aria-hidden="true" />
        </button>
      )}
      {open && (
        <>
          <div className="guided-chat__backdrop" aria-hidden="true" onMouseDown={() => close()} />
          <section
            ref={panelRef}
            id="guided-chat-panel"
            className="guided-chat__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="guided-chat-title"
            onKeyDown={handleKeyDown}
          >
            <header className="guided-chat__header">
              <CliCompanion decorative className="guided-chat__header-mascot" />
              <div className="guided-chat__header-titles">
                <h2 id="guided-chat-title">Chat with Satya</h2>
                <span>Portfolio guide · AI-assisted</span>
              </div>
              {topic && (
                <button type="button" className="guided-chat__back" onClick={() => { setTopicId(null); setOpenAnswer(null); }}>
                  <ArrowLeft size={15} aria-hidden="true" />
                  <span>Topics</span>
                </button>
              )}
              <button ref={closeRef} type="button" className="guided-chat__close" aria-label="Close chat" onClick={() => close()}>
                <X size={18} aria-hidden="true" />
              </button>
            </header>

            <div className="guided-chat__body">
              {!topic ? (
                <>
                  <div className="guided-chat__intro">
                    <p className="guided-chat__eyebrow">A quick place to start</p>
                    <h3>Hi, I’m Satya’s portfolio guide.</h3>
                    <p>I can point you to my work, experience, notes or contact details. For open questions, I use the same bounded assistant as the terminal.</p>
                    <p className="guided-chat__disclosure">AI-powered representation · not a live reply from Satya.</p>
                  </div>
                  <div className="guided-chat__topics" aria-label="Choose a conversation topic">
                    {topics.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button key={item.id} type="button" className="guided-chat__topic" onClick={() => { setTopicId(item.id); setOpenAnswer(null); }}>
                          <Icon size={18} aria-hidden="true" />
                          <span><strong>{item.label}</strong><small>{item.detail}</small></span>
                          <ArrowRight size={16} aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : (
                <>
                  <div className="guided-chat__topic-intro">
                    <p className="guided-chat__eyebrow">{topic.label}</p>
                    <p>{topic.answer}</p>
                  </div>
                  <div className="guided-chat__actions" aria-label={`Suggested links for ${topic.label}`}>
                    {topic.actions.map(renderAction)}
                  </div>
                </>
              )}
              {openAnswer && (
                <div className={`guided-chat__answer${openAnswer.kind === "limit" ? " guided-chat__answer--limit" : ""}`} aria-live="polite">
                  <p className="guided-chat__question">{openAnswer.question}</p>
                  <div className="guided-chat__answer-row">
                    <CliCompanion decorative className="guided-chat__answer-mascot" />
                    <p>{pending ? "Let me check the public portfolio details." : openAnswer.answer}</p>
                  </div>
                  {openAnswer.references.length > 0 && (
                    <div className="guided-chat__references" aria-label="Reference links">
                      <span>References</span>
                      {openAnswer.references.map((reference) => reference.slug ? (
                        <Link key={reference.slug} to={notePath(reference.slug)} onClick={() => close(false)}>{reference.label}</Link>
                      ) : <span key={reference.label}>{reference.label}</span>)}
                    </div>
                  )}
                </div>
              )}
            </div>

            <footer className="guided-chat__footer">
              <div className="guided-chat__footer-actions">
                {email ? (
                  <a className="guided-chat__footer-link" href={`mailto:${encodeURIComponent(email)}`}>
                    <Mail size={16} aria-hidden="true" />
                    <span>Email Satya</span>
                  </a>
                ) : (
                  <button className="guided-chat__footer-link" type="button" onClick={() => goToSection("contact")}>
                    <Mail size={16} aria-hidden="true" /><span>Contact</span>
                  </button>
                )}
                <button className="guided-chat__footer-link" type="button" onClick={() => { close(false); onOpenTerminal(); }}>
                  <SquareTerminal size={16} aria-hidden="true" />
                  <span>Open terminal</span>
                </button>
              </div>
              <form className="guided-chat__composer" onSubmit={submitQuestion}>
                <label className="guided-chat__sr-only" htmlFor="guided-chat-question">Ask an open question</label>
                <input
                  id="guided-chat-question"
                  value={question}
                  onChange={(event) => setQuestion(event.target.value)}
                  placeholder="Ask an open question..."
                  maxLength={1000}
                  disabled={pending}
                />
                <button type="submit" aria-label="Send question" disabled={!question.trim() || pending}>
                  {pending ? <span className="guided-chat__spinner" aria-hidden="true" /> : <Send size={17} aria-hidden="true" />}
                </button>
              </form>
              {!assistantConfigured && <p className="guided-chat__config-note">Open questions need a configured assistant; the guided links and terminal still work.</p>}
            </footer>
          </section>
        </>
      )}
    </>
  );
}
