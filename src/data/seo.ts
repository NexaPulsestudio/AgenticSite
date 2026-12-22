/**
 * Single source of truth for page titles and descriptions.
 *
 * The prerender script (what crawlers receive as raw HTML) and the client router
 * (what the browser sets after load) both read from here, so the two can never
 * disagree. Titles stay at or under 60 characters and descriptions between 110
 * and 160, which is the range search results display without truncating.
 */

export const SITE_NAME = 'Agentic Systems';

export type CoreRouteId =
  | 'home'
  | 'features'
  | 'how-it-works'
  | 'docs'
  | 'download'
  | 'releases'
  | 'faq';

export interface RouteSeo {
  title: string;
  description: string;
  /** Short label used in breadcrumb structured data. */
  breadcrumb: string;
}

export const ROUTE_SEO: Record<CoreRouteId, RouteSeo> = {
  home: {
    title: 'Agentic Systems | AI Coding Agents Workspace for Windows',
    description:
      'Agentic Systems is a Windows desktop workspace where coordinated AI agents plan, write, test, debug and review software inside your local project.',
    breadcrumb: 'Home',
  },
  features: {
    title: 'Features | AI Agent Coding Workspace | Agentic Systems',
    description:
      'Explore Agentic Systems features: coordinated AI agents, local file and command tools, live execution monitoring, multimodal inspection and permissions.',
    breadcrumb: 'Features',
  },
  'how-it-works': {
    title: 'How It Works: Objective to Verified Code | Agentic Systems',
    description:
      'See how Agentic Systems takes a software objective through planning, coordinated agent execution, testing, debugging and review in seven clear stages.',
    breadcrumb: 'How It Works',
  },
  docs: {
    title: 'Documentation: Setup, Agents & Permissions | Agentic Systems',
    description:
      'Read the Agentic Systems user guide: setup, projects, agents, tools, permissions, multimodal inputs, skills and troubleshooting for Windows.',
    breadcrumb: 'Documentation',
  },
  download: {
    title: 'Download Agentic Systems for Windows | Release Status',
    description:
      'Check Windows release status for Agentic Systems. No verified installer or portable package is published yet; checksummed builds will be listed here.',
    breadcrumb: 'Download',
  },
  releases: {
    title: 'Releases & Version History | Agentic Systems',
    description:
      'Version history and release notes for Agentic Systems. No public desktop release exists yet; verified Windows builds will be listed here when published.',
    breadcrumb: 'Releases',
  },
  faq: {
    title: 'FAQ: Windows, Agents & Permissions | Agentic Systems',
    description:
      'Answers about Agentic Systems: Windows support, autonomous AI agents, local project files, AI providers, multimodal inputs and execution permissions.',
    breadcrumb: 'FAQ',
  },
};

export function docArticleTitle(articleTitle: string): string {
  return `${articleTitle} | ${SITE_NAME} Docs`;
}

export function errorTitle(code: number): string {
  return `${code} Error | ${SITE_NAME}`;
}
