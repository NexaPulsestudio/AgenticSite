import { useState } from 'react';
import { ArrowDownToLine, ArrowRight } from 'lucide-react';
import { LIFECYCLE_STAGES } from '../data/features';
import { buildPathHref } from '../utils/router';

export function HowItWorksPage() {
  const [activeStep, setActiveStep] = useState(0);
  const current = LIFECYCLE_STAGES[activeStep];

  return (
    <div className="bg-transparent">
      <section className="border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
            How Agentic Systems turns an objective into inspected work
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#b4b4bc]">
            Whether you write code every day or guide software projects at a
            high level, every task follows the same structured, observable
            seven-stage lifecycle.
          </p>
        </div>
      </section>

      {/* Interactive 7-step lifecycle diagram */}
      <section className="border-b border-white/[0.08] bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="mb-3 text-xs font-medium text-[#7c7c85]">
                Lifecycle Stages (Select a step to inspect)
              </p>
              <ol className="space-y-2">
                {LIFECYCLE_STAGES.map((stage, index) => {
                  const isActive = index === activeStep;
                  return (
                    <li key={stage.title}>
                      <button
                        type="button"
                        onClick={() => setActiveStep(index)}
                        className={`flex w-full items-center gap-3.5 rounded-md border px-4 py-3 text-left transition-colors duration-150 ${
                          isActive
                            ? 'border-[#52525b] bg-[#1c1c1f] text-[#f4f4f5]'
                            : 'border-[#252529] bg-[#141416] text-[#a1a1aa] hover:bg-[#18181b] hover:text-[#f4f4f5]'
                        }`}
                      >
                        <span className="text-sm font-medium">
                          {stage.title}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="lg:col-span-7">
              <div className="flex h-full flex-col justify-between rounded-lg border border-[#252529] bg-[#141416] p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-end border-b border-[#252529] pb-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={activeStep === 0}
                        onClick={() => setActiveStep((s) => Math.max(0, s - 1))}
                        className="rounded border border-[#2c2c31] bg-[#1a1a1d] px-2.5 py-1 text-xs font-medium text-[#d4d4d8] disabled:opacity-40 hover:bg-[#212125]"
                      >
                        Previous
                      </button>
                      <button
                        type="button"
                        disabled={activeStep === LIFECYCLE_STAGES.length - 1}
                        onClick={() =>
                          setActiveStep((s) =>
                            Math.min(LIFECYCLE_STAGES.length - 1, s + 1),
                          )
                        }
                        className="rounded border border-[#2c2c31] bg-[#1a1a1d] px-2.5 py-1 text-xs font-medium text-[#d4d4d8] disabled:opacity-40 hover:bg-[#212125]"
                      >
                        Next
                      </button>
                    </div>
                  </div>

                  <h2 className="mt-6 text-2xl font-semibold text-[#f4f4f5]">
                    {current.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#b4b4bc] sm:text-base">
                    {current.summary}
                  </p>

                  <div className="mt-6 space-y-3">
                    <h3 className="text-xs font-semibold tracking-wider text-[#a1a1aa]">
                      What happens in this stage
                    </h3>
                    <ul className="space-y-2.5">
                      {current.whatHappens.map((item) => (
                        <li
                          key={item}
                          className="rounded border border-[#252529] bg-[#0d0d0e] px-4 py-3 text-sm text-[#d4d4d8]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 rounded border border-[#2c2c31] bg-[#1a1a1d] p-4">
                  <p className="text-xs font-medium text-[#7c7c85]">
                    Your Control
                  </p>
                  <p className="mt-1 text-sm text-[#f4f4f5]">
                    {current.userControl}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual flow summary */}
      <section className="border-b border-white/[0.08] bg-transparent">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-[#f4f4f5]">
                Complete 7-Stage Overview
              </h2>
              <p className="mt-1 text-sm text-[#a1a1aa]">
                Every stage keeps local files, tool execution, and verification
                results transparent.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={buildPathHref('docs', 'starting-development-tasks')}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#36363c] bg-[#141416] px-4 py-2 text-sm font-medium text-[#f4f4f5] hover:bg-[#1a1a1d]"
              >
                <span>Task Guide</span>
                <ArrowRight size={14} aria-hidden="true" />
              </a>
              <a
                href={buildPathHref('download')}
                className="inline-flex items-center gap-2 rounded-md bg-[#f4f4f5] px-4 py-2 text-sm font-medium text-[#0d0d0e] hover:bg-white"
              >
                <ArrowDownToLine size={14} aria-hidden="true" />
                <span>Download for Windows</span>
              </a>
            </div>
          </div>

          <div className="mt-8 divide-y divide-[#252529] rounded-lg border border-[#252529] bg-[#141416]">
            {LIFECYCLE_STAGES.map((stage) => (
              <div
                key={stage.title}
                className="grid gap-4 p-5 sm:grid-cols-12 sm:items-center"
              >
                <div className="sm:col-span-4">
                  <h3 className="text-base font-semibold text-[#f4f4f5]">
                    {stage.title}
                  </h3>
                </div>
                <p className="text-sm text-[#b4b4bc] sm:col-span-5">
                  {stage.summary}
                </p>
                <p className="text-xs text-[#a1a1aa] sm:col-span-3 sm:text-right">
                  {stage.userControl}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

