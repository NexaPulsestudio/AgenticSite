import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FAQ_ITEMS } from '../data/faq';
import { buildHashHref } from '../utils/router';

export function FaqPage() {
  const [openIds, setOpenIds] = useState<string[]>([FAQ_ITEMS[0].id]);

  const allExpanded = openIds.length === FAQ_ITEMS.length;

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleAll = () => {
    setOpenIds(allExpanded ? [] : FAQ_ITEMS.map((item) => item.id));
  };

  return (
    <div className="bg-transparent">
      <section className="border-b border-white/[0.08]">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
                Questions &amp; Answers
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#b4b4bc]">
                Straightforward answers about what Agentic Systems does, how it
                runs on Windows, and how files, providers, and permissions work.
              </p>
            </div>
            <button
              type="button"
              onClick={toggleAll}
              className="self-start rounded-md border border-[#36363c] bg-[#141416] px-3.5 py-2 text-xs font-medium text-[#d4d4d8] whitespace-nowrap hover:bg-[#1a1a1d] hover:text-[#f4f4f5]"
            >
              {allExpanded ? 'Collapse all' : 'Expand all'}
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="divide-y divide-[#252529] rounded-lg border border-[#252529] bg-[#141416]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openIds.includes(item.id);
            const panelId = `faq-panel-${item.id}`;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-150 hover:bg-[#18181b]"
                >
                  <span className="text-base font-medium text-[#f4f4f5]">
                    {item.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 text-[#a1a1aa]"
                    />
                  ) : (
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 text-[#7c7c85]"
                    />
                  )}
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    className="space-y-3 border-t border-[#252529] bg-[#111113] px-6 py-5 text-sm leading-relaxed text-[#b4b4bc]"
                  >
                    {item.answer.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 rounded-lg border border-[#252529] bg-[#141416] p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-[#f4f4f5]">
              Looking for detailed setup instructions?
            </h2>
            <p className="mt-1 text-sm text-[#a1a1aa]">
              Browse installation, permissions, multimodal inputs, and
              troubleshooting guides in Documentation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={buildHashHref('docs')}
              className="inline-flex min-h-[40px] items-center rounded-md bg-[#f4f4f5] px-4 py-2 text-sm font-medium text-[#0d0d0e] hover:bg-white"
            >
              Documentation
            </a>
            <a
              href={buildHashHref('community')}
              className="inline-flex min-h-[40px] items-center rounded-md border border-[#36363c] bg-[#1a1a1d] px-4 py-2 text-sm font-medium text-[#f4f4f5] hover:bg-[#212125]"
            >
              Community
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
