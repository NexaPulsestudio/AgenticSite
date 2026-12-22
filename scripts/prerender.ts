import fs from 'node:fs/promises';
import path from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
// Set SITE_ORIGIN (for example https://example.com) if the site is served from another host.
const ORIGIN = (process.env.SITE_ORIGIN || 'https://nexapulsestudio.github.io').replace(/\/+$/, '');
const TEMPLATE_SITE_URL = 'https://nexapulsestudio.github.io/AgenticSite/';
const ORG_NAME = 'NexaPulse';
const BASE_PATH = process.env.VITE_BASE_PATH || '/';
const NORMALIZED_BASE = BASE_PATH.endsWith('/') ? BASE_PATH : `${BASE_PATH}/`;
const SITE_URL = `${ORIGIN}${NORMALIZED_BASE}`;
const IMAGE_URL = `${SITE_URL}og-image.png`;
const LOGO_URL = `${SITE_URL}apple-touch-icon.png`;

type JsonLd = Record<string, unknown>;

function jsonLdScript(data: JsonLd): string {
  // Escape "<" so the JSON can never close the script element early.
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">${json}</script>`;
}

function breadcrumbList(trail: Array<{ name: string; url: string }>): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

const vite = await createServer({
  configFile: path.join(ROOT, 'vite.config.ts'),
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function replaceMeta(html: string, expression: RegExp, replacement: string): string {
  if (expression.test(html)) return html.replace(expression, replacement);
  return html.replace('</head>', `    ${replacement}\n  </head>`);
}

function applyMetadata(
  template: string,
  metadata: {
    title: string;
    description: string;
    canonical: string;
    noIndex?: boolean;
    ogType?: 'website' | 'article';
    jsonLd?: JsonLd[];
  },
): string {
  let html = template.replaceAll(TEMPLATE_SITE_URL, SITE_URL).replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(metadata.title)}</title>`);
  html = replaceMeta(
    html,
    /<meta\s+name="description"[\s\S]*?>/i,
    `<meta name="description" content="${escapeHtml(metadata.description)}" />`,
  );
  if (metadata.noIndex) {
    html = html.replace(/<link\s+rel="canonical"[\s\S]*?>/i, '');
  } else {
    html = replaceMeta(
      html,
      /<link\s+rel="canonical"[\s\S]*?>/i,
      `<link rel="canonical" href="${escapeHtml(metadata.canonical)}" />`,
    );
  }
  html = replaceMeta(
    html,
    /<meta\s+property="og:url"[\s\S]*?>/i,
    `<meta property="og:url" content="${escapeHtml(metadata.canonical)}" />`,
  );
  html = replaceMeta(
    html,
    /<meta\s+property="og:title"[\s\S]*?>/i,
    `<meta property="og:title" content="${escapeHtml(metadata.title)}" />`,
  );
  html = replaceMeta(
    html,
    /<meta\s+property="og:description"[\s\S]*?>/i,
    `<meta property="og:description" content="${escapeHtml(metadata.description)}" />`,
  );
  html = replaceMeta(
    html,
    /<meta\s+name="twitter:title"[\s\S]*?>/i,
    `<meta name="twitter:title" content="${escapeHtml(metadata.title)}" />`,
  );
  html = replaceMeta(
    html,
    /<meta\s+name="twitter:description"[\s\S]*?>/i,
    `<meta name="twitter:description" content="${escapeHtml(metadata.description)}" />`,
  );

  html = replaceMeta(
    html,
    /<meta\s+property="og:image"\s+content=[\s\S]*?>/i,
    `<meta property="og:image" content="${IMAGE_URL}" />`,
  );
  html = replaceMeta(
    html,
    /<meta\s+name="twitter:image"\s+content=[\s\S]*?>/i,
    `<meta name="twitter:image" content="${IMAGE_URL}" />`,
  );
  html = replaceMeta(
    html,
    /<meta\s+property="og:type"[\s\S]*?>/i,
    `<meta property="og:type" content="${metadata.ogType ?? 'website'}" />`,
  );

  if (metadata.noIndex) {
    html = replaceMeta(
      html,
      /<meta\s+name="robots"[\s\S]*?>/i,
      '<meta name="robots" content="noindex, nofollow" />',
    );
  }

  if (metadata.jsonLd?.length) {
    const scripts = metadata.jsonLd.map((block) => `    ${jsonLdScript(block)}`).join('\n');
    html = html.replace('</head>', `${scripts}\n  </head>`);
  }
  return html;
}

function routeUrl(relativePath: string): string {
  const suffix = relativePath ? `${relativePath.replace(/^\/+|\/+$/g, '')}/` : '';
  return `${NORMALIZED_BASE}${suffix}`;
}

async function main() {
  const { default: App } = await vite.ssrLoadModule('/src/App.tsx');
  const { DOC_ARTICLES } = await vite.ssrLoadModule('/src/data/documentation.ts');
  const { ROUTE_SEO, docArticleTitle, errorTitle } = await vite.ssrLoadModule('/src/data/seo.ts');

  const organization: JsonLd = {
    '@type': 'Organization',
    '@id': `${SITE_URL}#organization`,
    name: ORG_NAME,
    logo: LOGO_URL,
  };

  const routes: Array<{
    path: string;
    route: { page: string; docSlug?: string; errorCode?: number };
    title: string;
    description: string;
    ogType?: 'website' | 'article';
    jsonLd: JsonLd[];
  }> = [];

  const corePages: Array<{ id: string; path: string }> = [
    { id: 'home', path: '' },
    { id: 'features', path: 'features' },
    { id: 'how-it-works', path: 'how-it-works' },
    { id: 'download', path: 'download' },
    { id: 'releases', path: 'releases' },
    { id: 'faq', path: 'faq' },
    { id: 'docs', path: 'docs' },
  ];

  for (const page of corePages) {
    const seo = ROUTE_SEO[page.id];
    const url = `${ORIGIN}${routeUrl(page.path)}`;
    const jsonLd: JsonLd[] =
      page.id === 'home'
        ? [
            {
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'WebSite',
                  '@id': `${SITE_URL}#website`,
                  url: SITE_URL,
                  name: 'Agentic Systems',
                  inLanguage: 'en',
                  publisher: { '@id': `${SITE_URL}#organization` },
                },
                organization,
              ],
            },
          ]
        : [
            breadcrumbList([
              { name: ROUTE_SEO.home.breadcrumb, url: SITE_URL },
              { name: seo.breadcrumb, url },
            ]),
          ];
    routes.push({
      path: page.path,
      route: { page: page.id },
      title: seo.title,
      description: seo.description,
      jsonLd,
    });
  }

  for (const article of DOC_ARTICLES) {
    const url = `${ORIGIN}${routeUrl(`docs/${article.slug}`)}`;
    const title = docArticleTitle(article.title);
    routes.push({
      path: `docs/${article.slug}`,
      route: { page: 'docs', docSlug: article.slug },
      title,
      description: article.summary,
      ogType: 'article',
      jsonLd: [
        breadcrumbList([
          { name: ROUTE_SEO.home.breadcrumb, url: SITE_URL },
          { name: ROUTE_SEO.docs.breadcrumb, url: `${ORIGIN}${routeUrl('docs')}` },
          { name: article.title, url },
        ]),
        {
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: article.title,
          description: article.summary,
          mainEntityOfPage: url,
          image: IMAGE_URL,
          inLanguage: 'en',
          publisher: { '@id': `${SITE_URL}#organization`, '@type': 'Organization', name: ORG_NAME, logo: LOGO_URL },
        },
      ],
    });
  }

  const template = await fs.readFile(path.join(DIST, 'index.html'), 'utf8');
  const sitemapUrls: string[] = [];

  for (const item of routes) {
    const routePath = routeUrl(item.path);
    const markup = renderToString(createElement(App, { initialRoute: item.route }));
    let html = template.replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
    html = applyMetadata(html, {
      title: item.title,
      description: item.description,
      canonical: `${ORIGIN}${routePath}`,
      ogType: item.ogType,
      jsonLd: item.jsonLd,
    });

    const outputPath = item.path
      ? path.join(DIST, item.path, 'index.html')
      : path.join(DIST, 'index.html');

    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, html, 'utf8');
    sitemapUrls.push(`${ORIGIN}${routePath}`);
  }

  const errorCodes = [
    400, 401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412,
    413, 414, 415, 416, 417, 418, 421, 422, 423, 424, 425, 426, 428,
    429, 431, 451, 500, 501, 502, 503, 504, 505, 506, 507, 508, 510, 511,
  ];

  for (const code of errorCodes) {
    const route = { page: 'error', errorCode: code };
    const markup = renderToString(createElement(App, { initialRoute: route }));
    let html = template.replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
    html = applyMetadata(html, {
      title: errorTitle(code),
      description: `Error ${code} information for Agentic Systems.`,
      canonical: `${ORIGIN}${routeUrl(`errors/${code}`)}`,
      noIndex: true,
    });

    const outputPath = path.join(DIST, 'errors', String(code), 'index.html');
    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, html, 'utf8');
  }

  const notFoundMarkup = renderToString(
    createElement(App, { initialRoute: { page: 'error', errorCode: 404 } }),
  );
  let notFoundHtml = template.replace(
    '<div id="root"></div>',
    `<div id="root">${notFoundMarkup}</div>`,
  );
  notFoundHtml = applyMetadata(notFoundHtml, {
    title: '404 — Page Not Found | Agentic Systems',
    description: 'The requested Agentic Systems page could not be found.',
    canonical: `${ORIGIN}${NORMALIZED_BASE}`,
    noIndex: true,
  });
  await fs.writeFile(path.join(DIST, '404.html'), notFoundHtml, 'utf8');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    sitemapUrls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n') +
    `\n</urlset>\n`;
  await fs.writeFile(path.join(DIST, 'sitemap.xml'), sitemap, 'utf8');

  const robots = `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}${NORMALIZED_BASE}sitemap.xml\n`;
  await fs.writeFile(path.join(DIST, 'robots.txt'), robots, 'utf8');

  console.log(`Prerendered ${routes.length} public routes and ${errorCodes.length} error pages.`);
  console.log('Generated sitemap.xml, robots.txt, and the GitHub Pages 404.html page.');
  console.log(`Base path: ${NORMALIZED_BASE}`);
}

try {
  await main();
} finally {
  await vite.close();
}
