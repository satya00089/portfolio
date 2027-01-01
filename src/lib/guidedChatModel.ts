export type GuidedTopicId = "work" | "hiring" | "engineering" | "learning";

export type GuidedChatConfig = {
  profileName?: string;
  welcomeHeadline?: string;
  welcomeText?: string;
  welcomeTextEmpty?: string;
  disclosure?: string;
  topicAnswers?: Partial<Record<GuidedTopicId | `${GuidedTopicId}Empty`, string>>;
  featuredProjectIds?: Partial<Record<GuidedTopicId, string[]>>;
  featuredNoteSlug?: string;
};

export type GuidedProject = { id?: string };
export type GuidedNote = { slug?: string; date?: string };

export function getOwnerName(value: unknown): string {
  return typeof value === "string" && value.trim() ? value.trim() : "Portfolio owner";
}

export function getOwnerFirstName(value: unknown): string | null {
  const name = getOwnerName(value);
  return name === "Portfolio owner" ? null : name.split(/\s+/)[0] ?? null;
}

export function configForOwner(
  config: GuidedChatConfig | undefined,
  name: unknown,
): GuidedChatConfig | undefined {
  if (config?.profileName?.trim() && config.profileName.trim() !== getOwnerName(name)) {
    return undefined;
  }
  return config;
}

export function renderWelcomeHeadline(
  name: unknown,
  configuredHeadline?: string,
): string {
  const displayName = getOwnerName(name);
  const firstName = getOwnerFirstName(name);
  if (configuredHeadline?.trim()) {
    return configuredHeadline
      .replaceAll("{name}", displayName)
      .replaceAll("{firstName}", firstName ?? displayName);
  }
  return firstName
    ? `Hey, I’m ${firstName}. What brings you here?`
    : "Welcome. What brings you here?";
}

export function selectFeaturedProjects<T extends GuidedProject>(
  projects: readonly T[],
  configuredIds?: readonly string[],
): T[] {
  const ids = configuredIds === undefined
    ? projects.map((project) => project.id).filter((id): id is string => Boolean(id)).slice(0, 2)
    : configuredIds.filter((id): id is string => typeof id === "string" && Boolean(id.trim()));
  const byId = new Map(projects.flatMap((project) => project.id ? [[project.id, project] as const] : []));
  const seen = new Set<string>();
  return ids.flatMap((id) => {
    if (seen.has(id)) return [];
    seen.add(id);
    const project = byId.get(id);
    return project ? [project] : [];
  });
}

export function selectFeaturedNote<T extends GuidedNote>(
  notes: readonly T[],
  configuredSlug?: string,
): T | undefined {
  if (!notes.length) return undefined;
  const configured = configuredSlug
    ? notes.find((note) => note.slug === configuredSlug)
    : undefined;
  if (configured) return configured;
  return [...notes].sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))[0];
}

export function getConfiguredAnswer(
  config: GuidedChatConfig | undefined,
  key: GuidedTopicId | `${GuidedTopicId}Empty`,
  fallback: string,
): string {
  const answer = config?.topicAnswers?.[key];
  return typeof answer === "string" && answer.trim() ? answer.trim() : fallback;
}

export function getTopicAnswer(
  config: GuidedChatConfig | undefined,
  id: GuidedTopicId,
  context: { projectCount: number; featuredProjectCount: number; hasNote: boolean },
): string {
  if (id === "work") {
    if (!context.projectCount) {
      return getConfiguredAnswer(config, "workEmpty", "This portfolio doesn’t have any projects configured yet.");
    }
    if (!context.featuredProjectCount) {
      return "Here are the projects currently configured for this portfolio.";
    }
    return getConfiguredAnswer(config, "work", "Here are a few selected projects and case studies.");
  }
  if (id === "engineering") {
    return context.hasNote
      ? getConfiguredAnswer(config, "engineering", "Here are related projects, Field Notes and experience.")
      : getConfiguredAnswer(config, "engineeringEmpty", "Here are related projects and experience from this portfolio.");
  }
  if (id === "learning") {
    return context.hasNote
      ? getConfiguredAnswer(config, "learning", "I keep Field Notes on what I’m learning in practice.")
      : getConfiguredAnswer(config, "learningEmpty", "I haven’t published a Field Note here yet.");
  }
  return getConfiguredAnswer(config, "hiring", "Here are links to my résumé and contact details.");
}
