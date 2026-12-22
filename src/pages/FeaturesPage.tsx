import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { FEATURE_DETAILS } from '../data/features';
import { buildPathHref } from '../utils/router';

const CONTAINER = 'mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12';

export function FeaturesPage() {
  const [selectedFeatureId, setSelectedFeatureId] = useState<string>(FEATURE_DETAILS[0].id);
  const selected = FEATURE_DETAILS.find((f) => f.id === selectedFeatureId) ?? FEATURE_DETAILS[0];

  return (
    <div>
      <PageHeader
        title="Capabilities built around real software execution"
        description="Agentic Systems combines autonomous task planning, multi-agent collaboration, workspace file and command execution, multimodal perception, reusable skills, and live execution monitoring."
      />

      {/* Spotlight: a typographic tab list beside a large detail panel */}
      <section className="border-b border-white/[0.08]">
        <div className={`${CONTAINER} py-16 lg:py-24`}>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div role="tablist" aria-label="Feature categories" className="flex flex-col">
                {FEATURE_DETAILS.map((item) => {
                  const active = item.id === selected.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedFeatureId(item.id)}
                      className={`border-t border-white/[0.08] py-5 text-left text-2xl font-semibold tracking-tight transition-colors duration-150 first:border-t-0 sm:text-3xl ${
                        active ? 'text-[#f4f4f5]' : 'text-[#52525b] hover:text-[#a1a1aa]'
                      }`}
                    >
                      {item.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div
                role="tabpanel"
                className="flex h-full flex-col justify-between gap-10 rounded-3xl border border-white/[0.08] bg-[#141416] p-6 sm:p-10"
              >
                <div>
                  <h2 className="text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
                    {selected.title}
                  </h2>
                  <p className="mt-5 text-lg leading-relaxed text-[#b4b4bc]">{selected.description}</p>

                  <h3 className="mt-10 text-sm text-[#7c7c85]">Implemented behaviour</h3>
                  <ul className="mt-4 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                    {selected.capabilities.map((point) => (
                      <li key={point} className="py-3.5 text-base text-[#d4d4d8]">
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-[#7c7c85]">Operational scope: {selected.boundaryNote}</p>
                  <a
                    href={buildPathHref('docs')}
                    className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium text-[#f4f4f5] transition-colors hover:text-white"
                  >
                    <span>Explore documentation</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reference sheet */}
      <section>
        <div className={`${CONTAINER} py-16 lg:py-24`}>
          <h2 className="display-md text-[#f4f4f5]">Complete capability reference</h2>
          <div className="mt-12 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {FEATURE_DETAILS.map((item) => (
              <article key={item.id} className="grid gap-6 py-10 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-5">
                  <h3 className="text-2xl font-semibold tracking-tight text-[#f4f4f5]">{item.title}</h3>
                  <p className="mt-3 max-w-md text-base leading-relaxed text-[#a1a1aa]">
                    {item.description}
                  </p>
                </div>
                <ul className="grid gap-x-10 gap-y-3 text-[15px] text-[#d4d4d8] sm:grid-cols-2 lg:col-span-7">
                  {item.capabilities.map((cap) => (
                    <li key={cap} className="flex gap-3">
                      <span aria-hidden="true" className="select-none font-mono text-[#52525b]">
                        +
                      </span>
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
