import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { FAQ_ITEMS } from '../data/faq';
import { buildPathHref } from '../utils/router';

export function FaqPage() {
  const [openIds, setOpenIds] = useState<string[]>([FAQ_ITEMS[0].id]);
  const allExpanded = openIds.length === FAQ_ITEMS.length;

  const toggleItem = (id: string) => {
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };
  const toggleAll = () => setOpenIds(allExpanded ? [] : FAQ_ITEMS.map((item) => item.id));

  return (
    <div>
      <PageHeader
        title="Questions & answers"
        description="Straightforward answers about what Agentic Systems does, how it runs on Windows, and how files, providers, and permissions work."
      >
        <button
          type="button"
          onClick={toggleAll}
          className="rounded-xl border border-[#36363c] px-4 py-2.5 text-sm font-medium text-[#d4d4d8] transition-colors hover:bg-white/[0.05] hover:text-[#f4f4f5]"
        >
          {allExpanded ? 'Collapse all' : 'Expand all'}
        </button>
      </PageHeader>

      <section className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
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
                      className="flex w-full items-center justify-between gap-6 py-6 text-left"
                    >
                      <span
                        className={`text-xl font-semibold tracking-tight transition-colors sm:text-2xl ${
                          isOpen ? 'text-[#f4f4f5]' : 'text-[#a1a1aa] hover:text-[#f4f4f5]'
                        }`}
                      >
                        {item.question}
                      </span>
                      {isOpen ? (
                        <Minus size={22} aria-hidden="true" className="shrink-0 text-[#f4f4f5]" />
                      ) : (
                        <Plus size={22} aria-hidden="true" className="shrink-0 text-[#7c7c85]" />
                      )}
                    </button>
                    {isOpen && (
                      <div
                        id={panelId}
                        className="max-w-2xl space-y-4 pb-8 text-base leading-relaxed text-[#b4b4bc]"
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
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-3xl border border-white/[0.1] bg-[#141416] p-7 lg:sticky lg:top-32">
              <h2 className="text-xl font-semibold tracking-tight text-[#f4f4f5]">
                Looking for detailed setup instructions?
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#a1a1aa]">
                Browse installation, permissions, multimodal inputs, and troubleshooting guides in
                Documentation.
              </p>
              <a
                href={buildPathHref('docs')}
                className="mt-6 inline-flex min-h-[48px] items-center rounded-xl bg-[#f4f4f5] px-5 py-3 text-sm font-medium text-[#0d0d0e] transition-colors hover:bg-white"
              >
                Documentation
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
