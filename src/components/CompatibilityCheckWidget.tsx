import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  MonitorCheck,
  RefreshCw,
  Terminal,
  XCircle,
} from 'lucide-react';
import {
  inspectBrowserCompatibility,
  type CheckStatus,
  type CompatibilityReport,
} from '../utils/compatibility';

const POWERSHELL_CHECK_CMD =
  'Write-Output "OS: $((Get-CimInstance Win32_OperatingSystem).Caption) | 64-bit: $([Environment]::Is64BitOperatingSystem) | Arch: $env:PROCESSOR_ARCHITECTURE"';

function getStatusLabel(status: CheckStatus): string {
  if (status === 'pass') return 'Requirement met';
  if (status === 'verify') return 'Verify manually';
  return 'Not supported';
}

function StatusIcon({ status }: { status: CheckStatus }) {
  if (status === 'pass') {
    return (
      <CheckCircle2
        size={16}
        aria-hidden="true"
        className="shrink-0 text-[#f4f4f5]"
      />
    );
  }
  if (status === 'verify') {
    return (
      <AlertCircle
        size={16}
        aria-hidden="true"
        className="shrink-0 text-[#b4b4bc]"
      />
    );
  }
  return (
    <XCircle
      size={16}
      aria-hidden="true"
      className="shrink-0 text-[#7c7c85]"
    />
  );
}

export function CompatibilityCheckWidget() {
  const [report, setReport] = useState<CompatibilityReport | null>(null);
  const [checking, setChecking] = useState(true);
  const [lastCheckedAt, setLastCheckedAt] = useState<string>('');
  const [showManualCmd, setShowManualCmd] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const runCheck = useCallback(async () => {
    setChecking(true);
    try {
      const nextReport = await inspectBrowserCompatibility();
      setReport(nextReport);
      setLastCheckedAt(
        new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }),
      );
    } finally {
      setChecking(false);
    }
  }, []);

  useEffect(() => {
    runCheck().catch(() => {});
  }, [runCheck]);

  const handleCopyCommand = async () => {
    try {
      await navigator.clipboard.writeText(POWERSHELL_CHECK_CMD);
      setCopiedCmd(true);
      window.setTimeout(() => setCopiedCmd(false), 1800);
    } catch {
      setCopiedCmd(false);
    }
  };

  return (
    <section
      aria-label="System compatibility check"
      className="mt-8 rounded-lg border border-[#252529] bg-[#141416] p-5 sm:p-6"
    >
      <div className="flex flex-col gap-4 border-b border-[#252529] pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <MonitorCheck
            size={20}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-[#d4d4d8]"
          />
          <div>
            <h2 className="text-base font-semibold text-[#f4f4f5]">
              System Compatibility Check
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#a1a1aa]">
              Checks browser-reported Windows version and 64-bit x64 architecture. This is a preliminary check, not a full hardware or application compatibility test.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => runCheck()}
          disabled={checking}
          className="inline-flex min-h-[38px] shrink-0 items-center gap-2 self-start rounded-md border border-[#36363c] bg-[#1a1a1d] px-3.5 py-2 text-xs font-medium text-[#f4f4f5] transition-colors duration-150 hover:border-[#52525b] hover:bg-[#212125] disabled:opacity-50 sm:self-auto"
        >
          <RefreshCw
            size={13}
            aria-hidden="true"
            className={checking ? 'animate-spin' : ''}
          />
          <span>{checking ? 'Checking...' : 'Re-run Check'}</span>
        </button>
      </div>

      {report ? (
        <div className="mt-5 space-y-5">
          {/* Overall verdict */}
          <div
            role="status"
            aria-live="polite"
            className={`rounded-md border p-4 ${
              report.overallStatus === 'pass'
                ? 'border-[#52525b] bg-[#1a1a1d]'
                : 'border-[#2c2c31] bg-[#0d0d0e]'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5">
                <StatusIcon status={report.overallStatus} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#f4f4f5]">
                    {report.verdictTitle}
                  </p>
                  <span className="font-mono text-xs text-[#a1a1aa]">
                    {getStatusLabel(report.overallStatus)}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#b4b4bc]">
                  {report.verdictSummary}
                </p>
                <p className="mt-2 text-xs text-[#a1a1aa]">
                  {report.recommendedAction}
                </p>
              </div>
            </div>
          </div>

          {/* Individual OS & architecture verification cards */}
          <div className="grid gap-4 md:grid-cols-2">
            {report.criteria.map((item) => (
              <div
                key={item.id}
                className="rounded-md border border-[#252529] bg-[#0d0d0e] p-4"
              >
                <div className="flex items-center justify-between gap-3 border-b border-[#252529] pb-2.5">
                  <div className="flex items-center gap-2">
                    <StatusIcon status={item.status} />
                    <h3 className="text-sm font-semibold text-[#f4f4f5]">
                      {item.label}
                    </h3>
                  </div>
                  <span className="text-xs font-medium text-[#b4b4bc]">
                    {getStatusLabel(item.status)}
                  </span>
                </div>

                <dl className="mt-3 space-y-2 text-xs">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-[#7c7c85]">Detected</dt>
                    <dd className="text-right font-mono font-medium text-[#f4f4f5]">
                      {item.detected}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-[#7c7c85]">Required</dt>
                    <dd className="text-right text-[#b4b4bc]">
                      {item.required}
                    </dd>
                  </div>
                </dl>

                <p className="mt-3 border-t border-[#252529] pt-2.5 text-xs leading-relaxed text-[#a1a1aa]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Metadata & manual PowerShell check toggle */}
          <div className="flex flex-col gap-3 border-t border-[#252529] pt-4 text-xs text-[#7c7c85] sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>
                Source:{' '}
                {report.detectionSource === 'client-hints'
                  ? 'Browser Client Hints'
                  : 'User-Agent Environment'}
              </span>
              {lastCheckedAt && (
                <span className="font-mono tabular-nums">
                  Checked at {lastCheckedAt}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowManualCmd((prev) => !prev)}
              aria-expanded={showManualCmd}
              className="inline-flex items-center gap-1.5 self-start font-medium text-[#b4b4bc] transition-colors hover:text-[#f4f4f5] sm:self-auto"
            >
              <Terminal size={13} aria-hidden="true" />
              <span>
                {showManualCmd
                  ? 'Hide Windows PowerShell check'
                  : 'Verify directly in Windows PowerShell'}
              </span>
            </button>
          </div>

          {showManualCmd && (
            <div className="rounded-md border border-[#252529] bg-[#0d0d0e] p-3.5">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-[#a1a1aa]">
                  Run in Windows PowerShell on the target machine to inspect the
                  exact Windows edition and 64-bit status:
                </p>
                <button
                  type="button"
                  onClick={handleCopyCommand}
                  className="inline-flex shrink-0 items-center gap-1.5 self-start rounded border border-[#36363c] bg-[#141416] px-2.5 py-1 text-xs font-medium text-[#f4f4f5] hover:bg-[#1a1a1d] sm:self-auto"
                >
                  {copiedCmd ? (
                    <>
                      <Check size={12} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} aria-hidden="true" />
                      <span>Copy Command</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="mt-2.5 overflow-x-auto rounded border border-[#252529] bg-[#141416] p-2.5 font-mono text-[11px] text-[#d4d4d8]">
                <code>{POWERSHELL_CHECK_CMD}</code>
              </pre>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-5 rounded-md border border-[#252529] bg-[#0d0d0e] p-4 text-xs text-[#a1a1aa]">
          Inspecting operating system and architecture signals...
        </div>
      )}
    </section>
  );
}
