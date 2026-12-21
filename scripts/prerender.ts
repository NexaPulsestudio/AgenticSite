import fs from 'node:fs/promises';
import path from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const ORIGIN = 'https://nexapulsestudio.github.io';
const BASE_PATH = process.env.VITE_BASE_PATH || '/';
const NORMALIZED_BASE = BASE_PATH.endsWith('/') ? BASE_PATH : `${BASE_PATH}/`;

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
  metadata: { title: string; description: string; canonical: string; noIndex?: boolean },
): string {
  let html = template.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(metadata.title)}</title>`);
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

  if (metadata.noIndex) {
    html = replaceMeta(
      html,
      /<meta\s+name="robots"[\s\S]*?>/i,
      '<meta name="robots" content="noindex, nofollow" />',
    );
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
  const { FAQ_ITEMS } = await vite.ssrLoadModule('/src/data/faq.ts');

  const routes: Array<{
    path: string;
    route: { page: string; docSlug?: string; errorCode?: number };
    title: string;
    description: string;
  }> = [
    {
      path: '',
      route: { page: 'home' },
      title: 'Agentic Systems — Autonomous Multi-Agent Software Development',
      description: 'Agentic Systems is a Windows desktop workspace for coordinating autonomous AI agents across software planning, coding, testing, debugging, and review.',
    },
    {
      path: 'features',
      route: { page: 'features' },
      title: 'Features — Agentic Systems',
      description: 'Explore Agentic Systems capabilities: coordinated AI agents, local project tools, execution monitoring, multimodal perception, reusable skills, and permissions.',
    },
    {
      path: 'how-it-works',
      route: { page: 'how-it-works' },
      title: 'How Agentic Systems Works — Agentic Systems',
      description: 'See how Agentic Systems takes a software development objective through planning, coordinated execution, testing, debugging, and review.',
    },
    {
      path: 'download',
      route: { page: 'download' },
      title: 'Download Agentic Systems for Windows — Release Status',
      description: 'Check the public Windows release status for Agentic Systems. No verified installer or portable package has been published yet.',
    },
    {
      path: 'releases',
      route: { page: 'releases' },
      title: 'Releases and Version History — Agentic Systems',
      description: 'Check official Agentic Systems release availability, version history, release notes, and verified Windows download assets.',
    },
    {
      path: 'faq',
      route: { page: 'faq' },
      title: 'Frequently Asked Questions — Agentic Systems',
      description: 'Answers about Agentic Systems, Windows support, autonomous agents, local project files, AI providers, multimodal inputs, and permissions.',
    },
    {
      path: 'docs',
      route: { page: 'docs' },
      title: 'Agentic Systems Documentation',
      description: 'Read the Agentic Systems user documentation, including setup, projects, agents, tools, permissions, multimodal capabilities, skills, and troubleshooting.',
    },
  ];

  for (const article of DOC_ARTICLES) {
    routes.push({
      path: `docs/${article.slug}`,
      route: { page: 'docs', docSlug: article.slug },
      title: `${article.title} — Agentic Systems Documentation`,
      description: article.summary,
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
      title: `${code} Error — Agentic Systems`,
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
