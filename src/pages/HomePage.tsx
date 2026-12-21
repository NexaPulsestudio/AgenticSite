import { ArrowRight, ArrowDownToLine, BookOpen, ChevronRight } from 'lucide-react';
import { ProductShowcase } from '../components/ProductShowcase';
import { HOMEPAGE_CAPABILITIES, HOMEPAGE_WORKFLOW } from '../data/features';
import { buildPathHref } from '../utils/router';

export function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-white/[0.08] bg-transparent">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <h1 className="text-[clamp(2rem,3.4vw,3.15rem)] font-semibold leading-[1.08] tracking-tight text-[#f4f4f5]">
                Build software with an autonomous team of AI agents.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#b4b4bc]">
                Agentic Systems brings together autonomous agents, development
                tools and a shared execution environment to plan, build, test,
                debug and review software projects.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={buildPathHref('download')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#f4f4f5] px-5 py-2.5 text-sm font-medium text-[#0d0d0e] whitespace-nowrap transition-colors duration-150 hover:bg-white"
                >
                  <ArrowDownToLine size={16} aria-hidden="true" />
                  <span>Check release availability</span>
                </a>
                <a
                  href={buildPathHref('docs')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#36363c] bg-[#141416] px-5 py-2.5 text-sm font-medium text-[#f4f4f5] whitespace-nowrap transition-colors duration-150 hover:border-[#52525b] hover:bg-[#1a1a1d]"
                >
                  <BookOpen size={16} aria-hidden="true" />
                  <span>Explore Documentation</span>
                </a>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <ProductShowcase />
            </div>
          </div>
        </div>
      </section>

      {/* Capability Overview */}
      <section className="border-b border-white/[0.08] bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-semibold tracking-tight text-[#f4f4f5] sm:text-3xl">
                Designed to support core software development workflows
              </h2>
            </div>
            <a
              href={buildPathHref('features')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#d4d4d8] whitespace-nowrap hover:text-white transition-colors"
            >
              <span>Inspect all capabilities</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-[#252529] bg-[#252529] sm:grid-cols-2 lg:grid-cols-4">
            {HOMEPAGE_CAPABILITIES.map((cap) => (
              <div
                key={cap.title}
                className="flex flex-col justify-between bg-[#141416] p-6 transition-colors duration-150 hover:bg-[#18181b]"
              >
                <div>
                  <h3 className="text-base font-semibold text-[#f4f4f5]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                    {cap.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How Agentic Works */}
      <section className="border-b border-white/[0.08] bg-transparent">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-semibold tracking-tight text-[#f4f4f5] sm:text-3xl">
                How Agentic moves from objective to verified code
              </h2>
            </div>
            <a
              href={buildPathHref('how-it-works')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#d4d4d8] whitespace-nowrap hover:text-white transition-colors"
            >
              <span>View full 7-step lifecycle</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>

          <ol className="mt-10 grid gap-4 md:grid-cols-5">
            {HOMEPAGE_WORKFLOW.map((item, idx) => (
              <li
                key={item.title}
                className="relative flex flex-col rounded-lg border border-[#252529] bg-[#141416] p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold leading-snug text-[#f4f4f5]">
                    {item.title}
                  </h3>
                  {idx < HOMEPAGE_WORKFLOW.length - 1 && (
                    <ChevronRight
                      size={15}
                      aria-hidden="true"
                      className="hidden shrink-0 text-[#52525b] md:block"
                    />
                  )}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#a1a1aa]">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Product Demonstration */}
      <section className="border-b border-white/[0.08] bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-[#f4f4f5] sm:text-3xl">
                  Built for direct oversight of autonomous work
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#b4b4bc] sm:text-base">
                  The Agentic desktop workspace exposes agent counts, task
                  queues, token usage, and failed tasks directly in the
                  Overview screen so nothing runs invisibly.
                </p>
              </div>

              <dl className="mt-8 divide-y divide-[#252529] border-y border-[#252529]">
                <div className="py-3.5">
                  <dt className="text-sm font-medium text-[#f4f4f5]">
                    Overview Metrics
                  </dt>
                  <dd className="mt-1 text-xs leading-relaxed text-[#a1a1aa]">
                    Live counters track active and idle agents, open and
                    completed tasks, token requests, and failed or blocked work.
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-sm font-medium text-[#f4f4f5]">
                    Workforce Control
                  </dt>
                  <dd className="mt-1 text-xs leading-relaxed text-[#a1a1aa]">
                    Spawn agents directly or open the Workforce view to inspect
                    active assignments and progress.
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-sm font-medium text-[#f4f4f5]">
                    Transparent Execution
                  </dt>
                  <dd className="mt-1 text-xs leading-relaxed text-[#a1a1aa]">
                    Every file operation, command run, and review cycle remains
                    traceable inside your local Windows workspace.
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7">
              <div className="flex h-full flex-col justify-between rounded-lg border border-[#252529] bg-[#141416] p-5 sm:p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#252529] pb-3">
                    <h3 className="text-sm font-semibold text-[#f4f4f5]">
                      Overview &amp; Workforce Layout
                    </h3>
                    <span className="text-xs text-[#7c7c85]">
                      Illustrative structure diagram
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 divide-y divide-[#252529] rounded border border-[#252529] bg-[#0d0d0e] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
                    <div className="p-3.5">
                      <p className="text-xs text-[#7c7c85]">Active agents</p>
                      <p className="mt-1 font-mono text-xl font-semibold text-[#f4f4f5] tabular-nums">
                        0
                      </p>
                      <p className="text-[11px] text-[#7c7c85]">0 idle</p>
                    </div>
                    <div className="p-3.5">
                      <p className="text-xs text-[#7c7c85]">Open tasks</p>
                      <p className="mt-1 font-mono text-xl font-semibold text-[#f4f4f5] tabular-nums">
                        0
                      </p>
                      <p className="text-[11px] text-[#7c7c85]">0 done</p>
                    </div>
                    <div className="p-3.5">
                      <p className="text-xs text-[#7c7c85]">Tokens</p>
                      <p className="mt-1 font-mono text-xl font-semibold text-[#f4f4f5] tabular-nums">
                        0
                      </p>
                      <p className="text-[11px] text-[#7c7c85]">0 requests</p>
                    </div>
                    <div className="p-3.5">
                      <p className="text-xs text-[#7c7c85]">Failed tasks</p>
                      <p className="mt-1 font-mono text-xl font-semibold text-[#f4f4f5] tabular-nums">
                        0
                      </p>
                      <p className="text-[11px] text-[#7c7c85]">0 blocked</p>
                    </div>
                  </div>

                  <div className="mt-4 rounded border border-[#252529] bg-[#0d0d0e] p-4">
                    <div className="flex items-center justify-between border-b border-[#252529] pb-2.5">
                      <span className="text-xs font-semibold text-[#f4f4f5]">
                        Workforce
                      </span>
                      <span className="text-xs text-[#a1a1aa]">
                        Open Workforce
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-4">
                      <p className="text-xs text-[#7c7c85]">
                        No active agents running until a task or agent is spawned.
                      </p>
                      <span className="rounded border border-[#36363c] bg-[#1a1a1d] px-3 py-1.5 text-xs font-medium text-[#f4f4f5] whitespace-nowrap">
                        Spawn agent
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#252529] pt-3 text-xs text-[#7c7c85]">
                  <span>
                    Illustrative layout â€” media demonstrations will be published alongside Windows releases
                  </span>
                  <a
                    href={buildPathHref('docs', 'understanding-the-dashboard')}
                    className="font-medium text-[#b4b4bc] hover:text-[#f4f4f5] transition-colors"
                  >
                    Read dashboard documentation
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-transparent">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-8 rounded-lg border border-[#252529] bg-[#141416] p-8 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-semibold tracking-tight text-[#f4f4f5] sm:text-3xl">
                Ready to run Agentic Systems on Windows
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#b4b4bc] sm:text-base">
                Check Windows Installer and Portable release availability,
                verify checksums, or walk through setup in the Documentation
                Centre.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={buildPathHref('download')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#f4f4f5] px-5 py-2.5 text-sm font-medium text-[#0d0d0e] whitespace-nowrap transition-colors duration-150 hover:bg-white"
              >
                <ArrowDownToLine size={16} aria-hidden="true" />
                <span>Download for Windows</span>
              </a>
              <a
                href={buildPathHref('docs')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#36363c] bg-[#1a1a1d] px-5 py-2.5 text-sm font-medium text-[#f4f4f5] whitespace-nowrap transition-colors duration-150 hover:border-[#52525b] hover:bg-[#212125]"
              >
                <span>Read Documentation</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

