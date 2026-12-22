import { useState } from 'react';
import { ArrowDownToLine, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { LIFECYCLE_STAGES } from '../data/features';
import { buildPathHref } from '../utils/router';

const CONTAINER = 'mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12';
const pad = (n: number) => String(n + 1).padStart(2, '0');

export function HowItWorksPage() {
  const [activeStep, setActiveStep] = useState(0);
  const current = LIFECYCLE_STAGES[activeStep];

  return (
    <div>
      <PageHeader
        title="How Agentic Systems turns an objective into inspected work"
        description="Whether you write code every day or guide software projects at a high level, every task follows the same structured, observable seven-stage lifecycle."
      />

      {/* Interactive lifecycle */}
      <section className="border-b border-white/[0.08]">
        <div className={`${CONTAINER} py-16 lg:py-24`}>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="mb-4 text-sm text-[#7c7c85]">Select a stage to inspect it</p>
              <ol className="flex flex-col">
                {LIFECYCLE_STAGES.map((stage, index) => {
                  const isActive = index === activeStep;
                  return (
                    <li key={stage.title} className="border-t border-white/[0.08] first:border-t-0">
                      <button
                        type="button"
                        onClick={() => setActiveStep(index)}
                        aria-current={isActive ? 'step' : undefined}
                        className={`flex w-full items-baseline gap-5 py-4 text-left transition-colors duration-150 ${
                          isActive ? 'text-[#f4f4f5]' : 'text-[#52525b] hover:text-[#a1a1aa]'
                        }`}
                      >
                        <span className="font-mono text-base tabular-nums">{pad(index)}</span>
                        <span className="text-xl font-semibold tracking-tight sm:text-2xl">{stage.title}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="lg:col-span-7">
              <div className="flex h-full flex-col justify-between gap-10 rounded-3xl border border-white/[0.08] bg-[#141416] p-6 sm:p-10">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-sm text-[#7c7c85] tabular-nums">
                      Stage {pad(activeStep)} of {pad(LIFECYCLE_STAGES.length - 1)}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={activeStep === 0}
                        onClick={() => setActiveStep((s) => Math.max(0, s - 1))}
                        className="rounded-lg border border-[#36363c] px-3.5 py-2 text-sm font-medium text-[#d4d4d8] transition-colors hover:bg-white/[0.05] disabled:opacity-35"
                      >
                        Previous
                      </button>
                      <button
                        type="button"
                        disabled={activeStep === LIFECYCLE_STAGES.length - 1}
                        onClick={() => setActiveStep((s) => Math.min(LIFECYCLE_STAGES.length - 1, s + 1))}
                        className="rounded-lg border border-[#36363c] px-3.5 py-2 text-sm font-medium text-[#d4d4d8] transition-colors hover:bg-white/[0.05] disabled:opacity-35"
                      >
                        Next
                      </button>
                    </div>
                  </div>

                  <h2 className="mt-8 text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
                    {current.title}
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed text-[#b4b4bc]">{current.summary}</p>

                  <h3 className="mt-10 text-sm text-[#7c7c85]">What happens in this stage</h3>
                  <ul className="mt-4 space-y-3">
                    {current.whatHappens.map((item) => (
                      <li
                        key={item}
                        className="rounded-2xl border border-white/[0.08] bg-[#0d0d0e] px-5 py-4 text-base leading-relaxed text-[#d4d4d8]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#36363c] bg-[#1a1a1d] p-5">
                  <p className="text-sm text-[#7c7c85]">Your control</p>
                  <p className="mt-1.5 text-base text-[#f4f4f5]">{current.userControl}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full overview */}
      <section>
        <div className={`${CONTAINER} py-16 lg:py-24`}>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="display-md text-[#f4f4f5]">Complete 7-stage overview</h2>
              <p className="mt-4 max-w-xl text-lg text-[#a1a1aa]">
                Every stage keeps local files, tool execution, and verification results transparent.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={buildPathHref('docs', 'starting-development-tasks')}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-[#36363c] px-5 py-3 text-sm font-medium text-[#f4f4f5] transition-colors hover:bg-white/[0.05]"
              >
                <span>Task guide</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href={buildPathHref('download')}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#f4f4f5] px-5 py-3 text-sm font-medium text-[#0d0d0e] transition-colors hover:bg-white"
              >
                <ArrowDownToLine size={16} aria-hidden="true" />
                <span>Download for Windows</span>
              </a>
            </div>
          </div>

          <div className="mt-12 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {LIFECYCLE_STAGES.map((stage, index) => (
              <div key={stage.title} className="grid gap-4 py-7 lg:grid-cols-12 lg:items-baseline lg:gap-10">
                <div className="flex items-baseline gap-5 lg:col-span-4">
                  <span className="font-mono text-base text-[#52525b] tabular-nums">{pad(index)}</span>
                  <h3 className="text-xl font-semibold tracking-tight text-[#f4f4f5]">{stage.title}</h3>
                </div>
                <p className="text-base leading-relaxed text-[#b4b4bc] lg:col-span-5">{stage.summary}</p>
                <p className="text-sm leading-relaxed text-[#7c7c85] lg:col-span-3">{stage.userControl}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
