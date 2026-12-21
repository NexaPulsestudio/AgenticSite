export interface DocSectionBlock {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  note?: string;
}

export interface DocArticle {
  slug: string;
  title: string;
  categoryId: string;
  categoryTitle: string;
  summary: string;
  sections: DocSectionBlock[];
}

export interface DocCategory {
  id: string;
  title: string;
  description: string;
}

export interface DocSearchMatch {
  article: DocArticle;
  matchSource: 'title' | 'category' | 'summary' | 'content';
}

export function flattenCategoriesToArticles(
  articles: DocArticle[],
  categories: DocCategory[],
): DocArticle[] {
  const order = new Map(categories.map((c, idx) => [c.id, idx]));
  return [...articles].sort(
    (a, b) => (order.get(a.categoryId) ?? 99) - (order.get(b.categoryId) ?? 99),
  );
}

export function findDocBySlug(
  articles: DocArticle[],
  slug: string | undefined,
): DocArticle {
  if (!slug) {
    return articles[0];
  }
  return articles.find((a) => a.slug === slug) ?? articles[0];
}

export function getAdjacentArticles(
  orderedArticles: DocArticle[],
  currentSlug: string,
): { previous: DocArticle | null; next: DocArticle | null } {
  const index = orderedArticles.findIndex((a) => a.slug === currentSlug);
  if (index === -1) {
    return { previous: null, next: orderedArticles[1] ?? null };
  }
  return {
    previous: index > 0 ? orderedArticles[index - 1] : null,
    next:
      index < orderedArticles.length - 1 ? orderedArticles[index + 1] : null,
  };
}

export function searchDocumentation(
  articles: DocArticle[],
  rawQuery: string,
): DocSearchMatch[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return [];
  }

  const tokens = query.split(/\s+/).filter(Boolean);
  const matches: Array<DocSearchMatch & { score: number }> = [];

  for (const article of articles) {
    const titleLower = article.title.toLowerCase();
    const categoryLower = article.categoryTitle.toLowerCase();
    const summaryLower = article.summary.toLowerCase();
    const bodyLower = article.sections
      .map((s) =>
        [
          s.heading,
          ...s.paragraphs,
          ...(s.bullets ?? []),
          s.note ?? '',
        ].join(' '),
      )
      .join(' ')
      .toLowerCase();

    const combined = `${titleLower} ${categoryLower} ${summaryLower} ${bodyLower}`;
    const allTokensPresent = tokens.every((token) => combined.includes(token));
    if (!allTokensPresent) {
      continue;
    }

    let matchSource: DocSearchMatch['matchSource'] = 'content';
    let score = 1;

    if (tokens.every((t) => titleLower.includes(t))) {
      matchSource = 'title';
      score = 4;
    } else if (tokens.every((t) => categoryLower.includes(t))) {
      matchSource = 'category';
      score = 3;
    } else if (tokens.every((t) => summaryLower.includes(t))) {
      matchSource = 'summary';
      score = 2;
    }

    matches.push({ article, matchSource, score });
  }

  matches.sort((a, b) => b.score - a.score);
  return matches.map(({ article, matchSource }) => ({ article, matchSource }));
}
