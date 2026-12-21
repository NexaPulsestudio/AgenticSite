export type PageId =
  | 'home'
  | 'features'
  | 'how-it-works'
  | 'docs'
  | 'download'
  | 'releases'
  | 'faq'
  | 'community';

export interface RouteState {
  page: PageId;
  docSlug?: string;
}

const ROUTE_TITLES: Record<PageId, string> = {
  home: 'Agentic Systems — Autonomous AI Software Development',
  features: 'Features — Agentic Systems',
  'how-it-works': 'How It Works — Agentic Systems',
  docs: 'Documentation — Agentic Systems',
  download: 'Download for Windows — Agentic Systems',
  releases: 'Releases — Agentic Systems',
  faq: 'FAQ — Agentic Systems',
  community: 'Community & Support — Agentic Systems',
};

export function parseHashRoute(hash: string): RouteState {
  const cleaned = hash.replace(/^#/, '').replace(/^\/+/, '');
  if (!cleaned) {
    return { page: 'home' };
  }

  const parts = cleaned.split('/').filter(Boolean);
  const head = parts[0].toLowerCase();

  switch (head) {
    case 'features':
      return { page: 'features' };
    case 'how-it-works':
      return { page: 'how-it-works' };
    case 'docs':
      return { page: 'docs', docSlug: parts[1] };
    case 'download':
      return { page: 'download' };
    case 'releases':
      return { page: 'releases' };
    case 'faq':
      return { page: 'faq' };
    case 'community':
      return { page: 'community' };
    default:
      return { page: 'home' };
  }
}

export function buildHashHref(page: PageId, subPath?: string): string {
  if (page === 'home') {
    return '#/';
  }
  if (subPath) {
    return `#/${page}/${subPath}`;
  }
  return `#/${page}`;
}

export function getRouteTitle(route: RouteState): string {
  return ROUTE_TITLES[route.page];
}
