import { useEffect, useRef, useState } from "react";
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
import site from "../config/siteSettings.json";
import { asset } from "../config/site";
import { safeExternalUrl, notePath, publishedFieldNotes } from "../content/fieldNotes";
import { caseStudyPath } from "../lib/projectRoutes";
import {
  beginAssistantRequest,
  finishAssistantRequest,
  ownsAssistantRequest,
  useAssistantRequestBusy,
} from "../lib/assistantRequestGate";
import {
  configForOwner,
  getTopicAnswer,
  getOwnerName,
  renderWelcomeHeadline,
  selectFeaturedNote,
  selectFeaturedProjects,
} from "../lib/guidedChatModel";
import type { GuidedChatConfig, GuidedTopicId } from "../lib/guidedChatModel";
import {
  AssistantApiError,
  assistantConfigured,
  dailyLimitMessage,
  queryAssistant,
} from "../lib/assistantApi";
import type { AssistantSource } from "../lib/assistantApi";
import type { Project } from "../types/portfolio";
import CLIResume from "./CLIResume";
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
  mode: "guide" | "terminal";
  onOpen: () => void;
  onClose: () => void;
  onOpenTerminal: () => void;
  onBackToGuide: () => void;
  onNavigateSection: (section: string) => void;
};

type Reference = { label: string; slug?: string };
type OpenAnswer = {
  question: string;
  answer: string;
  references: Reference[];
  kind: "answer" | "limit" | "error";
};

const guideConfig = site.guidedChat as GuidedChatConfig | undefined;

const projects = [
  ...(PORTFOLIO_INFO.projects ?? []),
  ...(PORTFOLIO_INFO.clientWork?.projects ?? []),
];
const profile = PORTFOLIO_INFO.personal;
const email = profile.contact?.email;
const ownerName = getOwnerName(profile.name);

function projectAction(project: Project): GuidedAction | null {
  const to = caseStudyPath(project);
  const href = !to && project.href ? safeExternalUrl(project.href) ?? undefined : undefined;
  if (!to && !href) return null;
  return {
    label: project.title,
    detail: project.short ?? "A selected project",
    icon: BriefcaseBusiness,
    ...(to ? { to } : { href }),
  };
}

function referencesFor(sources: unknown): Reference[] {
  if (!Array.isArray(sources)) return [];
  const references: Reference[] = [];
  for (const value of sources) {
    if (!value || typeof value !== "object" || Array.isArray(value)) continue;
    const source = value as AssistantSource;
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
  mode,
  onOpen,
  onClose,
  onOpenTerminal,
  onBackToGuide,
  onNavigateSection,
}: GuidedChatProps) {
  const [topicId, setTopicId] = useState<string | null>(null);
  const [question, setQuestion] = useState("");
  const [pending, setPending] = useState(false);
  const [openAnswer, setOpenAnswer] = useState<OpenAnswer | null>(null);
  const assistantBusy = useAssistantRequestBusy();
  const launcherRef = useRef<HTMLButtonElement>(null);
  const firstTopicRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const topicIntroRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);
  const restoreFocus = useRef(true);
  const previousTopicId = useRef<string | null>(null);
  const previousMode = useRef(mode);
  const guideSession = useRef(0);

  const ownerConfig = configForOwner(guideConfig, profile.name);
  const featuredNote = selectFeaturedNote(publishedFieldNotes, ownerConfig?.featuredNoteSlug);
  const featuredProjects = (id: GuidedTopicId) =>
    selectFeaturedProjects(projects, ownerConfig?.featuredProjectIds?.[id])
      .map(projectAction)
      .filter((action): action is GuidedAction => action !== null);
  const workProjectActions = featuredProjects("work");
  const engineeringProjectActions = featuredProjects("engineering");
  const learningProjectActions = featuredProjects("learning");
  const allProjectsAction = projects.length > 0
    ? {
        label: "Browse all projects",
        detail: "See selected builds and client work",
        icon: ArrowUpRight,
        section: "projects",
      }
    : null;
  const noteAction: GuidedAction | null = featuredNote
    ? {
        label: "Open latest Field Note",
        detail: featuredNote.title,
        icon: BookOpen,
        to: notePath(featuredNote.slug),
      }
    : null;
  const topics: GuidedTopic[] = [
    {
      id: "work",
      label: "Explore my work",
      detail: projects.length ? "Projects and case studies" : "Selected work and experience",
      icon: Compass,
      answer: getTopicAnswer(ownerConfig, "work", {
        projectCount: projects.length,
        featuredProjectCount: workProjectActions.length,
        hasNote: Boolean(featuredNote),
      }),
      actions: [...workProjectActions, ...(allProjectsAction ? [allProjectsAction] : [])],
    },
    {
      id: "hiring",
      label: "I’m hiring",
      detail: "Experience, résumé and contact",
      icon: BriefcaseBusiness,
      answer: getTopicAnswer(ownerConfig, "hiring", {
        projectCount: projects.length,
        featuredProjectCount: 0,
        hasNote: Boolean(featuredNote),
      }),
      actions: [
        {
          label: "View my résumé",
          detail: "Roles, skills and experience",
          icon: ArrowUpRight,
          to: "/resume",
        },
        ...(PORTFOLIO_INFO.meta?.pdf
          ? [{ label: "Open résumé PDF", detail: "A print-ready copy", icon: ExternalLink, href: asset(PORTFOLIO_INFO.meta.pdf) }]
          : []),
        {
          label: "Get in touch",
          detail: email ? `Email ${ownerName}` : "Use the contact section",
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
      answer: getTopicAnswer(ownerConfig, "engineering", {
        projectCount: projects.length,
        featuredProjectCount: engineeringProjectActions.length,
        hasNote: Boolean(featuredNote),
      }),
      actions: [
        ...(noteAction ? [noteAction] : []),
        ...engineeringProjectActions,
        {
          label: "See relevant experience",
          detail: "Skills and experience",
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
      answer: getTopicAnswer(ownerConfig, "learning", {
        projectCount: projects.length,
        featuredProjectCount: learningProjectActions.length,
        hasNote: Boolean(featuredNote),
      }),
      actions: [
        ...(noteAction ? [noteAction] : []),
        ...(publishedFieldNotes.length > 1
          ? [{ label: "All Field Notes", detail: "Browse the complete notes list", icon: ArrowUpRight, to: "/notes" }]
          : []),
        ...learningProjectActions,
        ...(!learningProjectActions.length && allProjectsAction ? [allProjectsAction] : []),
      ],
    },
  ];
  const topic = topics.find((item) => item.id === topicId);

  useEffect(() => {
    if (!open || !panelRef.current) return;
    const panel = panelRef.current;
    const parent = panel.parentElement;
    if (!parent) return;
    const blocked = Array.from(parent.children)
      .filter((element) => element !== panel && !element.classList.contains("guided-chat__backdrop"))
      .map((element) => element as HTMLElement);
    const previous = blocked.map((element) => [element, element.inert] as const);
    blocked.forEach((element) => { element.inert = true; });
    return () => previous.forEach(([element, wasInert]) => { element.inert = wasInert; });
  }, [open]);

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => closeRef.current?.focus());
    } else if (wasOpen.current && restoreFocus.current) {
      requestAnimationFrame(() => launcherRef.current?.focus());
    }
    wasOpen.current = open;
    restoreFocus.current = true;
  }, [open]);

  useEffect(() => {
    if (!open || previousTopicId.current === topicId) return;
    previousTopicId.current = topicId;
    const frame = requestAnimationFrame(() => {
      if (topicId) topicIntroRef.current?.focus();
      else firstTopicRef.current?.focus();
      if (bodyRef.current) bodyRef.current.scrollTop = 0;
    });
    return () => cancelAnimationFrame(frame);
  }, [open, topicId]);

  useEffect(() => {
    if (!open || previousMode.current === mode) return;
    previousMode.current = mode;
    const frame = requestAnimationFrame(() => {
      if (mode === "terminal") {
        panelRef.current?.querySelector<HTMLInputElement>(".cli-command-input")?.focus();
      } else if (topicId) {
        topicIntroRef.current?.focus();
      } else {
        firstTopicRef.current?.focus();
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [open, mode, topicId]);

  useEffect(() => {
    if (!open || !openAnswer || !bodyRef.current) return;
    const body = bodyRef.current;
    const frame = requestAnimationFrame(() => { body.scrollTop = body.scrollHeight; });
    return () => cancelAnimationFrame(frame);
  }, [open, openAnswer, pending]);

  useEffect(() => () => { guideSession.current += 1; }, []);

  function discardPendingQuestion() {
    guideSession.current += 1;
    setPending(false);
    setOpenAnswer(null);
  }

  function close(restore = true) {
    discardPendingQuestion();
    restoreFocus.current = restore;
    onClose();
  }

  useEffect(() => {
    if (!open) return;
    function onGlobalKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      if (mode === "terminal") {
        onBackToGuide();
      } else {
        discardPendingQuestion();
        restoreFocus.current = true;
        onClose();
      }
    }
    window.addEventListener("keydown", onGlobalKeyDown);
    return () => window.removeEventListener("keydown", onGlobalKeyDown);
  }, [open, mode, onBackToGuide, onClose]);

  function selectTopic(id: string | null) {
    discardPendingQuestion();
    setQuestion("");
    setOpenAnswer(null);
    setTopicId(id);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== "Tab" || !panelRef.current) return;
    const controls = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((element) => element.offsetParent !== null);
    if (!controls.length) return;
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (!panelRef.current.contains(document.activeElement)) {
      event.preventDefault();
      (event.shiftKey ? last : first)?.focus();
    } else if (event.shiftKey && document.activeElement === first) {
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
    if (!submitted || pending || assistantBusy) return;
    const lease = beginAssistantRequest("guide");
    if (!lease) return;
    const session = guideSession.current;
    setQuestion("");
    setPending(true);
    setOpenAnswer({ question: submitted, answer: "", references: [], kind: "answer" });
    try {
      const response = await queryAssistant(submitted);
      if (!ownsAssistantRequest(lease) || session !== guideSession.current) return;
      const result = response && typeof response === "object" && !Array.isArray(response)
        ? response
        : {};
      if (typeof result.answer !== "string" || !result.answer.trim()) {
        setOpenAnswer({
          question: submitted,
          answer: "I couldn’t find a grounded answer in my public portfolio details.",
          references: [],
          kind: "error",
        });
      } else {
        setOpenAnswer({
          question: submitted,
          answer: result.answer.trim(),
          references: referencesFor(result.sources),
          kind: "answer",
        });
      }
    } catch (error) {
      if (!ownsAssistantRequest(lease) || session !== guideSession.current) return;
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
      const ownsRequest = ownsAssistantRequest(lease);
      finishAssistantRequest(lease);
      if (ownsRequest && session === guideSession.current) {
        setPending(false);
      }
    }
  }

  function goToSection(section: string) {
    close(false);
    window.requestAnimationFrame(() => {
      onNavigateSection(section);
      const target = document.getElementById(section);
      if (target instanceof HTMLElement) {
        if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
    });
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
      return <Link className={className} to={action.to} state={{ focusAfterGuidedChat: true }} onClick={() => close(false)} key={action.label}>{content}</Link>;
    }
    if (action.href) {
      const external = action.href.startsWith("https:");
      return <a className={className} href={action.href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} onClick={() => close(false)} key={action.label}>{content}</a>;
    }
    return <button className={className} type="button" onClick={() => goToSection(action.section ?? "projects")} key={action.label}>{content}</button>;
  }

  return (
    <>
      <button
        ref={launcherRef}
        type="button"
        className="guided-chat__launcher"
        aria-label={`Chat with ${ownerName}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="guided-chat-panel"
        hidden={open}
        onClick={onOpen}
      >
        <CliCompanion decorative className="guided-chat__launcher-mascot" />
        <span>Chat with {ownerName}</span>
        <MessageCircle size={17} aria-hidden="true" />
      </button>
      {open && <div className="guided-chat__backdrop" aria-hidden="true" onMouseDown={() => close()} />}
          <section
            ref={panelRef}
            id="guided-chat-panel"
            className={`guided-chat__panel${mode === "terminal" ? " guided-chat__panel--terminal" : ""}`}
            hidden={!open}
            role="dialog"
            aria-modal="true"
            aria-labelledby="guided-chat-title"
            onKeyDown={handleKeyDown}
          >
            <header className="guided-chat__header">
              <CliCompanion decorative className="guided-chat__header-mascot" />
              <div className="guided-chat__header-titles">
                <h2 id="guided-chat-title">Chat with {ownerName}</h2>
                <span>Portfolio guide · AI-assisted</span>
              </div>
              {mode === "terminal" ? (
                <button type="button" className="guided-chat__back" onClick={onBackToGuide}>
                  <ArrowLeft size={15} aria-hidden="true" /><span>Guide</span>
                </button>
              ) : topic && (
                <button type="button" className="guided-chat__back" onClick={() => selectTopic(null)}>
                  <ArrowLeft size={15} aria-hidden="true" /><span>Topics</span>
                </button>
              )}
              <button ref={closeRef} type="button" className="guided-chat__close" aria-label="Close chat" onClick={() => close()}>
                <X size={18} aria-hidden="true" />
              </button>
            </header>

            <div ref={bodyRef} className={`guided-chat__body${mode === "terminal" ? " guided-chat__body--terminal" : ""}`}>
              <div className="guided-chat__guide-content" hidden={mode === "terminal"}>
              {!topic ? (
                <>
                  <div className="guided-chat__intro">
                    <p className="guided-chat__eyebrow">A quick place to start</p>
                    <h3>{renderWelcomeHeadline(profile.name, ownerConfig?.welcomeHeadline)}</h3>
                    <p>{publishedFieldNotes.length
                      ? ownerConfig?.welcomeText ?? "I can point you to my work, experience, notes or contact details. For open questions, I use the same bounded assistant as the terminal."
                      : ownerConfig?.welcomeTextEmpty ?? "I can point you to my work, experience or contact details. For open questions, I use the same bounded assistant as the terminal."}</p>
                    <p className="guided-chat__disclosure">{ownerConfig?.disclosure ?? "AI portfolio guide • not a live reply"}</p>
                  </div>
                  <div className="guided-chat__topics" aria-label="Choose a conversation topic">
                    {topics.map((item, index) => {
                      const Icon = item.icon;
                      return (
                        <button key={item.id} ref={index === 0 ? firstTopicRef : undefined} type="button" className="guided-chat__topic" onClick={() => selectTopic(item.id)}>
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
                  <div ref={topicIntroRef} className="guided-chat__topic-intro" tabIndex={-1}>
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
              <CLIResume open={open} embedded active={mode === "terminal"} onClose={onClose} />
            </div>

            {mode === "guide" && <footer className="guided-chat__footer">
              <div className="guided-chat__footer-actions">
                {email ? (
                  <a className="guided-chat__footer-link" href={`mailto:${encodeURIComponent(email)}`}>
                    <Mail size={16} aria-hidden="true" />
                    <span>Email {ownerName}</span>
                  </a>
                ) : (
                  <button className="guided-chat__footer-link" type="button" onClick={() => goToSection("contact")}>
                    <Mail size={16} aria-hidden="true" /><span>Contact</span>
                  </button>
                )}
                <button className="guided-chat__footer-link" type="button" onClick={onOpenTerminal}>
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
                  disabled={pending || assistantBusy}
                />
                <button type="submit" aria-label="Send question" disabled={!question.trim() || pending || assistantBusy}>
                  {pending ? <span className="guided-chat__spinner" aria-hidden="true" /> : <Send size={17} aria-hidden="true" />}
                </button>
              </form>
              {assistantBusy && !pending && <p className="guided-chat__config-note" role="status">An assistant question is still in progress. Local commands and guided links remain available.</p>}
              {!assistantConfigured && <p className="guided-chat__config-note">Open questions need a configured assistant; the guided links and terminal still work.</p>}
            </footer>}
          </section>
    </>
  );
}
