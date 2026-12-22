import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  FilePen,
  FlaskConical,
  ListChecks,
  Puzzle,
  ScanEye,
  Terminal,
  Users,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { ProductShowcase } from '../components/ProductShowcase';
import { SITE_CONFIG } from '../config/site';
import { HOMEPAGE_CAPABILITIES, HOMEPAGE_WORKFLOW } from '../data/features';
import { buildPathHref } from '../utils/router';

const CAPABILITY_ICONS: Array<ComponentType<{ size?: number; className?: string }>> = [
  Bot,
  Users,
  ListChecks,
  FilePen,
  Terminal,
  FlaskConical,
  ScanEye,
  Puzzle,
];

/** Bento placement: first card is the feature tile, the last one runs wide. */
function capabilitySpan(index: number, total: number): string {
  if (index === 0) return 'lg:col-span-2 lg:row-span-2';
  if (index === total - 1) return 'lg:col-span-2';
  return '';
}

const CONTAINER = 'mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12';

export function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-white/[0.08]">
        <div className={`${CONTAINER} pb-20 pt-20 sm:pt-24 lg:pb-28 lg:pt-32`}>
          <h1 className="display-xl max-w-6xl text-[#f4f4f5]">
            Build software with an autonomous team of AI agents.
          </h1>

          <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-lg leading-relaxed text-[#b4b4bc] sm:text-xl">
                Agentic Systems brings together autonomous agents, development tools and a shared
                execution environment to plan, build, test, debug and review software projects.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={buildPathHref('download')}
                  className="inline-flex min-h-[52px] items-center gap-2.5 whitespace-nowrap rounded-xl bg-[#f4f4f5] px-6 py-3 text-base font-medium text-[#0d0d0e] transition-colors duration-150 hover:bg-white"
                >
                  <ArrowDownToLine size={18} aria-hidden="true" />
                  <span>Check release availability</span>
                </a>
                <a
                  href={buildPathHref('docs')}
                  className="inline-flex min-h-[52px] items-center gap-2.5 whitespace-nowrap rounded-xl border border-[#36363c] px-6 py-3 text-base font-medium text-[#f4f4f5] transition-colors duration-150 hover:border-[#52525b] hover:bg-white/[0.04]"
                >
                  <BookOpen size={18} aria-hidden="true" />
                  <span>Explore documentation</span>
                </a>
              </div>
            </div>

            <dl className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-6 lg:col-start-7">
              <div className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <dt className="text-sm text-[#7c7c85]">Platform</dt>
                <dd className="font-mono text-sm text-[#e4e4e7]">
                  {SITE_CONFIG.windowsSupport.osRequirement}
                </dd>
              </div>
              <div className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <dt className="text-sm text-[#7c7c85]">Architecture</dt>
                <dd className="font-mono text-sm text-[#e4e4e7]">
                  {SITE_CONFIG.windowsSupport.architecture}
                </dd>
              </div>
              <div className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <dt className="text-sm text-[#7c7c85]">Planned formats</dt>
                <dd className="font-mono text-sm text-[#e4e4e7]">Installer and portable package</dd>
              </div>
              <div className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <dt className="text-sm text-[#7c7c85]">Release status</dt>
                <dd className="font-mono text-sm text-[#e4e4e7]">First public release in preparation</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className={`${CONTAINER} pb-20 lg:pb-28`}>
          <ProductShowcase />
        </div>
      </section>

      {/* Capabilities: bento */}
      <section className="border-b border-white/[0.08]">
        <div className={`${CONTAINER} py-20 lg:py-32`}>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 className="display-md max-w-3xl text-[#f4f4f5]">
              Designed to support core software development workflows
            </h2>
            <a
              href={buildPathHref('features')}
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-base font-medium text-[#d4d4d8] transition-colors hover:text-white"
            >
              <span>Inspect all capabilities</span>
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-3">
            {HOMEPAGE_CAPABILITIES.map((cap, index) => {
              const Icon = CAPABILITY_ICONS[index % CAPABILITY_ICONS.length];
              const featured = index === 0;
              return (
                <article
                  key={cap.title}
                  className={`group flex flex-col justify-between gap-10 rounded-3xl border border-white/[0.08] bg-[#141416] p-6 transition-colors duration-150 hover:border-white/[0.18] hover:bg-[#18181b] sm:p-8 ${capabilitySpan(
                    index,
                    HOMEPAGE_CAPABILITIES.length,
                  )}`}
                >
                  <Icon
                    size={featured ? 32 : 24}
                    aria-hidden="true"
                    className="text-[#7c7c85] transition-colors group-hover:text-[#f4f4f5]"
                  />
                  <div>
                    <h3
                      className={`font-semibold tracking-tight text-[#f4f4f5] ${
                        featured ? 'text-3xl sm:text-4xl' : 'text-xl'
                      }`}
                    >
                      {cap.title}
                    </h3>
                    <p
                      className={`mt-3 leading-relaxed text-[#a1a1aa] ${
                        featured ? 'max-w-md text-lg' : 'text-[15px]'
                      }`}
                    >
                      {cap.summary}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Workflow: a true sequence, so the steps are numbered */}
      <section className="border-b border-white/[0.08]">
        <div className={`${CONTAINER} py-20 lg:py-32`}>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <h2 className="display-md text-[#f4f4f5]">
                  How Agentic moves from objective to verified code
                </h2>
                <a
                  href={buildPathHref('how-it-works')}
                  className="mt-8 inline-flex items-center gap-2 whitespace-nowrap text-base font-medium text-[#d4d4d8] transition-colors hover:text-white"
                >
                  <span>View full 7-step lifecycle</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
              </div>
            </div>

            <ol className="lg:col-span-8">
              {HOMEPAGE_WORKFLOW.map((item, idx) => (
                <li
                  key={item.title}
                  className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-white/[0.08] py-8 first:border-t-0 first:pt-0 sm:grid-cols-[6rem_1fr] sm:py-10"
                >
                  <span className="font-mono text-2xl text-[#52525b] tabular-nums sm:text-4xl">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight text-[#f4f4f5] sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-base leading-relaxed text-[#a1a1aa] sm:text-lg">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Oversight */}
      <section className="border-b border-white/[0.08]">
        <div className={`${CONTAINER} py-20 lg:py-32`}>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="display-md text-[#f4f4f5]">
                Built for direct oversight of autonomous work
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-[#b4b4bc]">
                The Agentic desktop workspace exposes agent counts, task queues, token usage, and
                failed tasks directly in the Overview screen so nothing runs invisibly.
              </p>

              <dl className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {[
                  {
                    term: 'Overview Metrics',
                    detail:
                      'Live counters track active and idle agents, open and completed tasks, token requests, and failed or blocked work.',
                  },
                  {
                    term: 'Workforce Control',
                    detail:
                      'Spawn agents directly or open the Workforce view to inspect active assignments and progress.',
                  },
                  {
                    term: 'Transparent Execution',
                    detail:
                      'Every file operation, command run, and review cycle remains traceable inside your local Windows workspace.',
                  },
                ].map((row) => (
                  <div key={row.term} className="py-5">
                    <dt className="text-base font-semibold text-[#f4f4f5]">{row.term}</dt>
                    <dd className="mt-1.5 text-[15px] leading-relaxed text-[#a1a1aa]">{row.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-7">
              <div className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-white/[0.08] bg-[#141416] p-5 sm:p-8">
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/[0.08]">
                    {[
                      { label: 'Active agents', sub: '0 idle' },
                      { label: 'Open tasks', sub: '0 done' },
                      { label: 'Tokens', sub: '0 requests' },
                      { label: 'Failed tasks', sub: '0 blocked' },
                    ].map((m) => (
                      <div key={m.label} className="bg-[#0d0d0e] p-5">
                        <p className="text-sm text-[#7c7c85]">{m.label}</p>
                        <p className="mt-4 font-mono text-5xl font-medium tracking-tighter text-[#f4f4f5] tabular-nums sm:text-6xl">
                          0
                        </p>
                        <p className="mt-2 text-sm text-[#7c7c85]">{m.sub}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-[#0d0d0e] p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm font-semibold text-[#f4f4f5]">Workforce</p>
                      <p className="mt-1 text-sm text-[#7c7c85]">
                        No active agents running until a task or agent is spawned.
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-xl border border-[#36363c] bg-[#1a1a1d] px-4 py-2.5 text-sm font-medium text-[#f4f4f5]">
                      Spawn agent
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-2 text-sm text-[#7c7c85] sm:flex-row sm:items-center sm:justify-between">
                  <span>
                    Illustrative layout. Media demonstrations will be published alongside Windows
                    releases.
                  </span>
                  <a
                    href={buildPathHref('docs', 'understanding-the-dashboard')}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-[#d4d4d8] transition-colors hover:text-white"
                  >
                    Read dashboard documentation
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA: the one inverted block on the site */}
      <section>
        <div className={`${CONTAINER} py-20 lg:py-28`}>
          <div className="rounded-[2.5rem] bg-[#f4f4f5] px-7 py-14 text-[#0d0d0e] sm:px-14 sm:py-20 lg:px-20 lg:py-28">
            <h2 className="display-lg max-w-4xl">Ready to run Agentic Systems on Windows</h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#3f3f46] sm:text-xl">
              Check Windows Installer and Portable release availability, verify checksums, or walk
              through setup in the Documentation Centre.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href={buildPathHref('download')}
                className="inline-flex min-h-[52px] items-center gap-2.5 whitespace-nowrap rounded-xl bg-[#0d0d0e] px-6 py-3 text-base font-medium text-[#f4f4f5] transition-colors duration-150 hover:bg-[#27272a]"
              >
                <ArrowDownToLine size={18} aria-hidden="true" />
                <span>Download for Windows</span>
              </a>
              <a
                href={buildPathHref('docs')}
                className="inline-flex min-h-[52px] items-center gap-2.5 whitespace-nowrap rounded-xl border border-[#0d0d0e]/25 px-6 py-3 text-base font-medium text-[#0d0d0e] transition-colors duration-150 hover:bg-[#0d0d0e]/[0.06]"
              >
                <span>Read documentation</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
