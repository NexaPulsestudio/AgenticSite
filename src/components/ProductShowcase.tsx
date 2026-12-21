import { useState } from 'react';
import { Layers } from 'lucide-react';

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
    <div className="rounded-lg border border-[#252529] bg-[#141416] p-3 sm:p-4">
      <div className="mb-3 flex flex-col gap-2.5 border-b border-[#252529] pb-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-[#f4f4f5]">
          <Layers size={14} aria-hidden="true" className="text-[#a1a1aa]" />
          <span>Workspace Interface Mockup</span>
        </div>

        <p className="text-xs text-[#7c7c85]">
          Illustrative interface mockup — not an actual product screenshot
        </p>
      </div>

      <div className="rounded border border-[#252529] bg-[#0d0d0e] p-4 sm:p-5">
        <div className="mb-4 flex flex-col gap-3 border-b border-[#252529] pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-[#7c7c85]">
              Illustrative Scenario
            </span>
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(SCENARIOS) as IllustrativeScenario[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setScenario(key)}
                  className={`rounded border px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                    scenario === key
                      ? 'border-[#52525b] bg-[#212125] text-[#f4f4f5]'
                      : 'border-[#252529] bg-[#141416] text-[#a1a1aa] hover:text-[#f4f4f5]'
                  }`}
                >
                  {SCENARIOS[key].label}
                </button>
              ))}
            </div>
          </div>

          <h3 className="text-sm font-semibold text-[#f4f4f5]">
            Objective: {currentScenario.objective}
          </h3>
        </div>

        {/* Illustrative Overview Strip */}
        <div className="mb-4 grid grid-cols-2 divide-y divide-[#252529] rounded border border-[#252529] bg-[#141416] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {currentScenario.metrics.map((metric) => (
            <div key={metric.label} className="p-3">
              <p className="text-[11px] text-[#7c7c85]">{metric.label}</p>
              <p className="mt-1 font-mono text-lg font-semibold text-[#f4f4f5] tabular-nums">
                {metric.value}
              </p>
              <p className="text-[11px] text-[#7c7c85]">{metric.sub}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-6">
            <p className="text-xs font-medium text-[#a1a1aa]">
              Coordinated Agents
            </p>
            <div className="divide-y divide-[#252529] rounded border border-[#252529] bg-[#141416]">
              {currentScenario.agents.map((agent) => (
                <div
                  key={agent.role}
                  className="flex items-start justify-between gap-4 p-3"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#f4f4f5]">
                      {agent.role}
                    </p>
                    <p className="mt-0.5 text-xs text-[#a1a1aa]">
                      {agent.detail}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-[#b4b4bc]">
                    {agent.state}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2 lg:col-span-6">
            <p className="text-xs font-medium text-[#a1a1aa]">
              Execution Activity Log
            </p>
            <div className="rounded border border-[#252529] bg-[#141416] p-3 font-mono text-xs leading-relaxed text-[#b4b4bc]">
              <ul className="space-y-2.5">
                {currentScenario.logLines.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#7c7c85]"
                    />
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
