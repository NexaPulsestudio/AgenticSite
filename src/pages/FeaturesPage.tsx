import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FEATURE_DETAILS } from '../data/features';
import { buildPathHref } from '../utils/router';

export function FeaturesPage() {
  const [selectedFeatureId, setSelectedFeatureId] = useState<string>(
    FEATURE_DETAILS[0].id,
  );

  const selected =
    FEATURE_DETAILS.find((f) => f.id === selectedFeatureId) ??
    FEATURE_DETAILS[0];

  return (
    <div className="bg-transparent">
      <section className="border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
            Capabilities built around real software execution
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#b4b4bc]">
            Agentic Systems combines autonomous task planning, multi-agent
            collaboration, workspace file and command execution, multimodal
            perception, reusable skills, and live execution monitoring.
          </p>
        </div>
      </section>

      {/* Interactive capability spotlight */}
      <section className="border-b border-white/[0.08] bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="mb-3 text-xs font-medium text-[#7c7c85]">
                Select a capability area
              </p>
              <div
                role="tablist"
                aria-label="Feature categories"
                className="flex flex-col gap-1.5"
              >
                {FEATURE_DETAILS.map((item) => {
                  const active = item.id === selected.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedFeatureId(item.id)}
                      className={`flex items-center justify-between rounded-md border px-4 py-3 text-left text-sm font-medium transition-colors duration-150 ${
                        active
                          ? 'border-[#52525b] bg-[#1c1c1f] text-[#f4f4f5]'
                          : 'border-[#252529] bg-[#141416] text-[#a1a1aa] hover:bg-[#18181b] hover:text-[#f4f4f5]'
                      }`}
                    >
                      <span>{item.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-8">
              <div
                role="tabpanel"
                className="flex h-full flex-col justify-between rounded-lg border border-[#252529] bg-[#141416] p-6 sm:p-8"
              >
                <div>
                  <h2 className="text-2xl font-semibold text-[#f4f4f5]">
                    {selected.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#b4b4bc] sm:text-base">
                    {selected.description}
                  </p>

                  <h3 className="mt-7 text-xs font-semibold tracking-wider text-[#a1a1aa]">
                    Implemented Behaviour
                  </h3>
                  <ul className="mt-3 space-y-2.5 border-t border-[#252529] pt-4">
                    {selected.capabilities.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm text-[#d4d4d8]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#a1a1aa]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-col gap-3 border-t border-[#252529] pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-[#7c7c85]">
                    Operational scope: {selected.boundaryNote}
                  </p>
                  <a
                    href={buildPathHref('docs')}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#f4f4f5] whitespace-nowrap hover:underline"
                  >
                    <span>Explore documentation</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 6-section specification grid */}
      <section className="border-b border-white/[0.08] bg-transparent">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-xl font-semibold text-[#f4f4f5] sm:text-2xl">
            Complete Capability Reference
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {FEATURE_DETAILS.map((item) => (
              <article
                key={item.id}
                className="rounded-lg border border-[#252529] bg-[#141416] p-6"
              >
                <h3 className="text-lg font-semibold text-[#f4f4f5]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#b4b4bc]">
                  {item.description}
                </p>
                <ul className="mt-4 space-y-1.5 border-t border-[#252529] pt-4 text-xs text-[#a1a1aa]">
                  {item.capabilities.map((cap) => (
                    <li key={cap}>Â· {cap}</li>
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

