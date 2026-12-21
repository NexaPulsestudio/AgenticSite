import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Search,
  X,
} from 'lucide-react';
import { DOC_ARTICLES, DOC_CATEGORIES } from '../data/documentation';
import {
  findDocBySlug,
  flattenCategoriesToArticles,
  getAdjacentArticles,
  searchDocumentation,
} from '../utils/docsSearch';
import { buildPathHref } from '../utils/router';

interface DocsPageProps {
  docSlug?: string;
}

export function DocsPage({ docSlug }: DocsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const orderedArticles = useMemo(
    () => flattenCategoriesToArticles(DOC_ARTICLES, DOC_CATEGORIES),
    [],
  );

  const activeArticle = useMemo(
    () => findDocBySlug(orderedArticles, docSlug),
    [orderedArticles, docSlug],
  );

  const { previous, next } = useMemo(
    () => getAdjacentArticles(orderedArticles, activeArticle.slug),
    [orderedArticles, activeArticle.slug],
  );

  const searchResults = useMemo(
    () => searchDocumentation(orderedArticles, searchQuery),
    [orderedArticles, searchQuery],
  );

  useEffect(() => {
    setMobileNavOpen(false);
  }, [activeArticle.slug]);

  return (
    <div className="bg-transparent">
      {/* Documentation Search & Mobile Bar */}
      <div className="border-b border-white/[0.08] bg-white/[0.02]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <h1 className="text-xl font-semibold text-[#f4f4f5] sm:text-2xl">
              Agentic Systems User Documentation
            </h1>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:w-[420px]">
            <div className="relative flex-1">
              <label htmlFor="docs-search-input" className="sr-only">
                Search documentation
              </label>
              <Search
                size={15}
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7c7c85]"
              />
              <input
                id="docs-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topics, tools, or errors..."
                className="min-h-[42px] w-full rounded-md border border-[#323238] bg-[#141416] pl-10 pr-9 text-sm text-[#f4f4f5] placeholder:text-[#7c7c85] focus:border-[#71717a] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear documentation search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#a1a1aa] hover:text-[#f4f4f5]"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-expanded={mobileNavOpen}
              className="inline-flex min-h-[42px] items-center justify-between gap-2 rounded-md border border-[#323238] bg-[#141416] px-3.5 text-sm font-medium text-[#f4f4f5] lg:hidden"
            >
              <span>Browse Topics</span>
              {mobileNavOpen ? (
                <ChevronUp size={16} aria-hidden="true" />
              ) : (
                <ChevronDown size={16} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Documentation Workspace */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Sidebar */}
          <aside
            aria-label="Documentation topics"
            className={`${
              mobileNavOpen ? 'block' : 'hidden'
            } lg:block lg:col-span-4 xl:col-span-3`}
          >
            <nav className="space-y-6 rounded-lg border border-[#252529] bg-[#141416] p-5 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7.5rem)] lg:overflow-y-auto">
              {DOC_CATEGORIES.map((category) => {
                const items = orderedArticles.filter(
                  (a) => a.categoryId === category.id,
                );
                return (
                  <div key={category.id}>
                    <h2 className="text-xs font-semibold tracking-wider text-[#f4f4f5]">
                      {category.title}
                    </h2>
                    <ul className="mt-2 space-y-1">
                      {items.map((item) => {
                        const isCurrent = item.slug === activeArticle.slug;
                        return (
                          <li key={item.slug}>
                            <a
                              href={buildPathHref('docs', item.slug)}
                              onClick={() => setMobileNavOpen(false)}
                              aria-current={isCurrent ? 'page' : undefined}
                              className={`block rounded px-2.5 py-1.5 text-sm transition-colors duration-150 ${
                                isCurrent
                                  ? 'bg-[#212125] font-medium text-[#f4f4f5]'
                                  : 'text-[#a1a1aa] hover:bg-[#1a1a1d] hover:text-[#f4f4f5]'
                              }`}
                            >
                              {item.title}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </nav>
          </aside>

          {/* Article or Search Results */}
          <div className="lg:col-span-8 xl:col-span-9">
            {searchQuery.trim() ? (
              <section aria-label="Search results" className="space-y-6">
                <div className="flex items-center justify-between border-b border-[#252529] pb-4">
                  <p className="text-sm text-[#b4b4bc]">
                    Showing{' '}
                    <span className="font-mono text-[#f4f4f5] tabular-nums">
                      {searchResults.length}
                    </span>{' '}
                    {searchResults.length === 1 ? 'result' : 'results'} for{' '}
                    <span className="font-medium text-[#f4f4f5]">
                      "{searchQuery.trim()}"
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-xs font-medium text-[#a1a1aa] hover:text-[#f4f4f5]"
                  >
                    Back to article
                  </button>
                </div>

                {searchResults.length === 0 ? (
                  <div className="rounded-lg border border-[#252529] bg-[#141416] p-8 text-center">
                    <h2 className="text-base font-semibold text-[#f4f4f5]">
                      No matching documentation topics found
                    </h2>
                    <p className="mt-2 text-sm text-[#a1a1aa]">
                      Try searching for keywords such as{' '}
                      <span className="text-[#d4d4d8]">installer</span>,{' '}
                      <span className="text-[#d4d4d8]">video</span>,{' '}
                      <span className="text-[#d4d4d8]">permissions</span>, or{' '}
                      <span className="text-[#d4d4d8]">skills</span>.
                    </p>
                  </div>
                ) : (
                  <ul className="space-y-3">
                    {searchResults.map(({ article, matchSource }) => (
                      <li key={article.slug}>
                        <a
                          href={buildPathHref('docs', article.slug)}
                          onClick={() => setSearchQuery('')}
                          className="block rounded-lg border border-[#252529] bg-[#141416] p-5 transition-colors duration-150 hover:border-[#3f3f46] hover:bg-[#18181b]"
                        >
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#7c7c85]">
                            <span>{article.categoryTitle}</span>
                            <span aria-hidden="true">Â·</span>
                            <span>Matched in {matchSource}</span>
                          </div>
                          <h3 className="mt-1.5 text-base font-semibold text-[#f4f4f5]">
                            {article.title}
                          </h3>
                          <p className="mt-1 text-sm text-[#a1a1aa]">
                            {article.summary}
                          </p>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ) : (
              <article className="max-w-3xl">
                <header className="border-b border-[#252529] pb-6">
                  <div className="flex items-center gap-2 text-xs text-[#7c7c85]">
                    <span>Documentation</span>
                    <span aria-hidden="true">/</span>
                    <span>{activeArticle.categoryTitle}</span>
                  </div>
                  <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#f4f4f5]">
                    {activeArticle.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#b4b4bc]">
                    {activeArticle.summary}
                  </p>
                </header>

                <div className="mt-8 space-y-8">
                  {activeArticle.sections.map((section) => (
                    <section key={section.heading} className="space-y-3.5">
                      <h3 className="text-lg font-semibold text-[#f4f4f5]">
                        {section.heading}
                      </h3>
                      {section.paragraphs.map((paragraph) => (
                        <p
                          key={paragraph}
                          className="text-[15px] leading-[1.7] text-[#d4d4d8]"
                        >
                          {paragraph}
                        </p>
                      ))}
                      {section.bullets && section.bullets.length > 0 && (
                        <ul className="space-y-2 rounded-lg border border-[#252529] bg-[#141416] p-5">
                          {section.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-3 text-sm leading-relaxed text-[#d4d4d8]"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#a1a1aa]"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {section.note && (
                        <div className="rounded-lg border border-[#323238] bg-[#141416] p-4 text-sm leading-relaxed text-[#b4b4bc]">
                          <span className="font-semibold text-[#f4f4f5]">
                            Note:{' '}
                          </span>
                          {section.note}
                        </div>
                      )}
                    </section>
                  ))}
                </div>

                {/* Previous / Next Navigation */}
                <nav
                  aria-label="Article pagination"
                  className="mt-12 grid gap-4 border-t border-[#252529] pt-8 sm:grid-cols-2"
                >
                  <div>
                    {previous && (
                      <a
                        href={buildPathHref('docs', previous.slug)}
                        className="flex h-full flex-col justify-between rounded-lg border border-[#252529] bg-[#141416] p-4 transition-colors duration-150 hover:border-[#3f3f46] hover:bg-[#18181b]"
                      >
                        <span className="inline-flex items-center gap-1.5 text-xs text-[#7c7c85]">
                          <ArrowLeft size={13} aria-hidden="true" />
                          <span>Previous</span>
                        </span>
                        <span className="mt-2 text-sm font-semibold text-[#f4f4f5]">
                          {previous.title}
                        </span>
                      </a>
                    )}
                  </div>
                  <div>
                    {next && (
                      <a
                        href={buildPathHref('docs', next.slug)}
                        className="flex h-full flex-col items-end justify-between rounded-lg border border-[#252529] bg-[#141416] p-4 text-right transition-colors duration-150 hover:border-[#3f3f46] hover:bg-[#18181b]"
                      >
                        <span className="inline-flex items-center gap-1.5 text-xs text-[#7c7c85]">
                          <span>Next</span>
                          <ArrowRight size={13} aria-hidden="true" />
                        </span>
                        <span className="mt-2 text-sm font-semibold text-[#f4f4f5]">
                          {next.title}
                        </span>
                      </a>
                    )}
                  </div>
                </nav>
              </article>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

