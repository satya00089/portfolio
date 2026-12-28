import type { Project } from "../types/portfolio";

export const editorialProjectCovers = {
  diagramwise: {
    file: "case-studies/diagramwise.webp",
    width: 1440, height: 900, wide: true,
    category: "System design",
    caption: "01 / WEB APPLICATION",
    alt: "Diagramwise public landing page showing the URL shortener architecture walkthrough",
    address: "diagramwise.com",
  },
  "test-that": {
    file: "case-studies/test-that.webp",
    width: 1356, height: 936, wide: false,
    category: "AI test automation",
    caption: "02 / WEB APPLICATION",
    alt: "Test That public homepage demonstrating the recorded checkout workflow",
    address: "test-that.next-zen.dev",
  },
  "landing-zone-orchestrator": {
    file: "case-studies/orchestrator.webp",
    width: 1440, height: 900, wide: false,
    category: "Cloud infrastructure",
    caption: "03 / WEB APPLICATION",
    alt: "Orchestrator public landing page showing its event-driven AWS architecture example",
    address: "orchestrator.next-zen.dev",
  },
  "learn-algo": {
    file: "case-studies/learn-algo.webp",
    width: 1440, height: 900, wide: false,
    category: "Interactive learning",
    caption: "04 / WEB APPLICATION",
    alt: "Learn Algo public landing page showing the interactive bubble-sort visualization",
    address: "learn-algo.com",
  },
  "vasantha-vijaya-dairy": {
    file: "client-work/vasantha-vijaya.webp",
    width: 1280, height: 800, wide: true,
    category: "Client website",
    caption: "01 / BILINGUAL STOREFRONT",
    alt: "Vasantha Vijaya Dairy public website showing the bilingual storefront and shop interior",
    address: "vasantha-vijaya-dairy-ui.vercel.app",
  },
} as const;

export function hasEditorialProjectCover(project: Project): boolean {
  return !!project.cover;
}

