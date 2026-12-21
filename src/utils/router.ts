import { DOC_ARTICLES } from '../data/documentation';

export type PageId =
  | 'home'
  | 'features'
  | 'how-it-works'
  | 'docs'
  | 'download'
  | 'releases'
  | 'faq'
  | 'error';

export interface RouteState {
  page: PageId;
  docSlug?: string;
  errorCode?: number;
}

const VITE_BASE_PATH =
  (import.meta as ImportMeta & { env?: { BASE_URL?: string } }).env?.BASE_URL ?? '/';

function normalizeBasePath(value: string): string {
  const leading = value.startsWith('/') ? value : `/${value}`;
  return leading.endsWith('/') ? leading : `${leading}/`;
}

export const SITE_BASE_PATH = normalizeBasePath(VITE_BASE_PATH);

const KNOWN_ERROR_CODES = new Set([
  400, 401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412,
  413, 414, 415, 416, 417, 418, 421, 422, 423, 424, 425, 426, 428,
  429, 431, 451, 500, 501, 502, 503, 504, 505, 506, 507, 508, 510, 511,
]);

const ROUTE_TITLES: Record<Exclude<PageId, 'error'>, string> = {
  home: 'Agentic Systems — Autonomous Multi-Agent Software Development',
  features: 'Features — Agentic Systems',
  'how-it-works': 'How It Works — Agentic Systems',
  docs: 'Documentation — Agentic Systems',
  download: 'Download for Windows — Agentic Systems',
  releases: 'Releases — Agentic Systems',
  faq: 'Frequently Asked Questions — Agentic Systems',
};

export function parsePathRoute(
  pathname: string,
  basePath: string = SITE_BASE_PATH,
): RouteState {
  const base = normalizeBasePath(basePath);
  let localPath = pathname.startsWith(base)
    ? pathname.slice(base.length)
    : pathname.replace(/^\/+/, '');

  localPath = localPath.replace(/^\/+|\/+$/g, '');
  if (!localPath) return { page: 'home' };

  const parts = localPath.split('/').filter(Boolean);
  const head = parts[0]?.toLowerCase();

  if (head === 'errors') {
    const code = Number(parts[1]);
    return KNOWN_ERROR_CODES.has(code)
      ? { page: 'error', errorCode: code }
      : { page: 'error', errorCode: 404 };
  }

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
    default:
      return { page: 'error', errorCode: 404 };
  }
}

/**
 * Historical export name retained to avoid breaking existing page components.
 * It now returns ordinary crawlable paths, not hash fragments.
 */
export function buildPathHref(page: PageId, subPath?: string): string {
  const base = SITE_BASE_PATH;
  if (page === 'home') return base;
  if (page === 'error') {
    const code = subPath ? Number(subPath) : 404;
    return `${base}errors/${KNOWN_ERROR_CODES.has(code) ? code : 404}/`;
  }
  if (subPath) return `${base}${page}/${encodeURIComponent(subPath)}/`;
  return `${base}${page}/`;
}

export function getRouteTitle(route: RouteState): string {
  if (route.page === 'error') {
    return `${route.errorCode ?? 404} — Agentic Systems`;
  }
  if (route.page === 'docs' && route.docSlug) {
    const article = DOC_ARTICLES.find((item) => item.slug === route.docSlug);
    if (article) return `${article.title} — Agentic Systems Documentation`;
  }
  return ROUTE_TITLES[route.page];
}
