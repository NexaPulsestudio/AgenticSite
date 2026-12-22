import { CompatibilityCheckWidget } from '../components/CompatibilityCheckWidget';
import { PageHeader } from '../components/PageHeader';
import { buildPathHref } from '../utils/router';

const CONTAINER = 'mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12';

export function DownloadPage() {
  return (
    <div>
      <PageHeader
        title="Downloads"
        description="Agentic Systems is being prepared for its first public Windows release. No verified installer or portable package is available for download yet."
      />

      <section className={`${CONTAINER} py-16 lg:py-24`}>
        <div className="grid gap-10 rounded-3xl border border-white/[0.1] bg-[#141416] p-6 sm:p-10 lg:grid-cols-12 lg:gap-16 lg:p-14">
          <div className="lg:col-span-7">
            <p className="text-sm text-[#7c7c85]">Release status</p>
            <h2 className="display-md mt-3 text-[#f4f4f5]">No public build has been published</h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#b4b4bc]">
              Downloads will be listed only after a build is packaged, checked, and attached to an
              official public release. Each release entry will show its actual version, publication
              date, file size, and SHA-256 checksum when available.
            </p>
            <a
              href={buildPathHref('releases')}
              className="mt-8 inline-flex min-h-[48px] items-center rounded-xl border border-[#36363c] px-5 py-3 text-sm font-medium text-[#f4f4f5] transition-colors hover:bg-white/[0.05]"
            >
              View release status
            </a>
          </div>

          <div className="space-y-3 lg:col-span-5">
            <p className="text-sm text-[#7c7c85]">Planned Windows distribution formats</p>
            {[
              { name: 'Installer', note: 'Standard Windows installer' },
              { name: 'Portable package', note: 'Standalone, no installation' },
            ].map((format) => (
              <div
                key={format.name}
                className="flex items-center justify-between gap-4 rounded-2xl border border-dashed border-[#36363c] bg-[#0d0d0e] p-5"
              >
                <div>
                  <p className="text-base font-semibold text-[#f4f4f5]">{format.name}</p>
                  <p className="mt-1 text-sm text-[#7c7c85]">{format.note}</p>
                </div>
                <span className="shrink-0 font-mono text-xs text-[#7c7c85]">Not available yet</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <CompatibilityCheckWidget />
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#7c7c85]">
            This browser-based check reports operating-system and architecture signals only. It does
            not test hardware performance or guarantee that a future desktop build will run on this
            device.
          </p>
        </div>
      </section>
    </div>
  );
}
