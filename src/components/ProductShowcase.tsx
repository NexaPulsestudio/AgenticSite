import { useState } from 'react';

type IllustrativeScenario = 'plan' | 'execution' | 'multimodal';

const SCENARIOS: Record<
  IllustrativeScenario,
  {
    label: string;
    objective: string;
    metrics: Array<{ label: string; value: string; sub: string }>;
    agents: Array<{ role: string; state: string; detail: string }>;
    logLines: string[];
  }
> = {
  plan: {
    label: 'Plan & Coordinate',
    objective:
      'Add input validation and unit tests for the CSV export module.',
    metrics: [
      { label: 'Active agents', value: '3', sub: '1 idle' },
      { label: 'Open tasks', value: '4', sub: '2 done' },
      { label: 'Tokens', value: '18.4k', sub: '12 requests' },
      { label: 'Failed tasks', value: '0', sub: '0 blocked' },
    ],
    agents: [
      {
        role: 'Planner',
        state: 'Completed',
        detail: 'Mapped export pipeline and test suite entry points',
      },
      {
        role: 'Developer',
        state: 'Active',
        detail: 'Updating src/export/csvWriter.ts with header escaping',
      },
      {
        role: 'Verifier',
        state: 'Queued',
        detail: 'Pending test run across edge-case inputs',
      },
    ],
    logLines: [
      'Inspected project manifest and directory tree (14 files)',
      'Created task sequence: schema check -> writer update -> test coverage',
      'Scoped file write permissions to workspace root',
    ],
  },
  execution: {
    label: 'File Edit & Terminal',
    objective: 'Run build verification and resolve strict TypeScript errors.',
    metrics: [
      { label: 'Active agents', value: '2', sub: '0 idle' },
      { label: 'Open tasks', value: '1', sub: '5 done' },
      { label: 'Tokens', value: '11.2k', sub: '8 requests' },
      { label: 'Failed tasks', value: '0', sub: '0 blocked' },
    ],
    agents: [
      {
        role: 'Developer',
        state: 'Completed',
        detail: 'Applied targeted type guard to parser return value',
      },
      {
        role: 'Test Runner',
        state: 'Active',
        detail: 'Executing project test suite inside workspace shell',
      },
    ],
    logLines: [
      'Modified src/utils/parser.ts (lines 42-58)',
      'Executed approved command: npm run lint',
      'Executed approved command: npm test — all assertions passing',
    ],
  },
  multimodal: {
    label: 'Multimodal Inspection',
    objective:
      'Diagnose dropdown clipping shown in screen recording between 00:04 and 00:07.',
    metrics: [
      { label: 'Active agents', value: '2', sub: '1 idle' },
      { label: 'Open tasks', value: '2', sub: '3 done' },
      { label: 'Tokens', value: '24.6k', sub: '9 requests' },
      { label: 'Failed tasks', value: '0', sub: '0 blocked' },
    ],
    agents: [
      {
        role: 'Inspector',
        state: 'Completed',
        detail: 'Analyzed 12 extracted video frames with timestamps (00:01–00:09)',
      },
      {
        role: 'Developer',
        state: 'Active',
        detail: 'Adjusting container overflow rule in HeaderMenu component',
      },
    ],
    logLines: [
      'Frame 00:04.200: Dropdown opens behind adjacent panel border',
      'Frame 00:06.100: Clipping observed at 1280px viewport width',
      'Identified parent overflow constraint in layout container',
    ],
  },
};

export function ProductShowcase() {
  const [scenario, setScenario] = useState<IllustrativeScenario>('plan');
  const currentScenario = SCENARIOS[scenario];

  return (
    <div className="overflow-hidden rounded-3xl border border-white/[0.1] bg-[#141416] shadow-[0_40px_100px_-40px_rgba(0,0,0,0.95)]">
      {/* Window bar: scenario tabs left, honesty note right */}
      <div className="flex flex-col gap-4 border-b border-white/[0.08] px-5 pt-4 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div role="tablist" aria-label="Illustrative scenarios" className="-mb-px flex flex-wrap gap-x-6 gap-y-1">
          {(Object.keys(SCENARIOS) as IllustrativeScenario[]).map((key) => {
            const active = scenario === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setScenario(key)}
                className={`whitespace-nowrap border-b-2 pb-3 pt-1 text-sm font-medium transition-colors duration-150 ${
                  active
                    ? 'border-[#f4f4f5] text-[#f4f4f5]'
                    : 'border-transparent text-[#7c7c85] hover:text-[#d4d4d8]'
                }`}
              >
                {SCENARIOS[key].label}
              </button>
            );
          })}
        </div>
        <p className="pb-3 text-xs text-[#7c7c85]">
          Illustrative interface mockup, not an actual product screenshot
        </p>
      </div>

      <div className="space-y-8 p-5 sm:p-8">
        <div>
          <p className="text-sm text-[#7c7c85]">Objective</p>
          <h3 className="mt-2 max-w-3xl text-xl font-semibold leading-snug tracking-tight text-[#f4f4f5] sm:text-2xl">
            {currentScenario.objective}
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/[0.08] sm:grid-cols-4">
          {currentScenario.metrics.map((metric) => (
            <div key={metric.label} className="bg-[#0d0d0e] p-5">
              <p className="text-sm text-[#7c7c85]">{metric.label}</p>
              <p className="mt-4 font-mono text-4xl font-medium tracking-tighter text-[#f4f4f5] tabular-nums sm:text-5xl">
                {metric.value}
              </p>
              <p className="mt-2 text-sm text-[#7c7c85]">{metric.sub}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="mb-3 text-sm text-[#a1a1aa]">Coordinated agents</p>
            <div className="divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-[#0d0d0e]">
              {currentScenario.agents.map((agent) => (
                <div key={agent.role} className="flex items-start justify-between gap-4 p-4">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#f4f4f5]">{agent.role}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#a1a1aa]">{agent.detail}</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-[#b4b4bc]">{agent.state}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="mb-3 text-sm text-[#a1a1aa]">Execution activity log</p>
            <div className="h-[calc(100%-1.75rem)] rounded-2xl border border-white/[0.08] bg-[#0d0d0e] p-4 font-mono text-[13px] leading-relaxed text-[#b4b4bc]">
              <ul className="space-y-3">
                {currentScenario.logLines.map((line) => (
                  <li key={line} className="flex items-start gap-3">
                    <span aria-hidden="true" className="select-none text-[#52525b]">&gt;</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
