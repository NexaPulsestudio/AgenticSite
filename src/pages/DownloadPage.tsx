import { CompatibilityCheckWidget } from '../components/CompatibilityCheckWidget';
import { buildPathHref } from '../utils/router';

export function DownloadPage() {
  return (
    <div className="bg-transparent">
      <section className="border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <h1 className="text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">Downloads</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#b4b4bc]">
            Agentic Systems is being prepared for its first public Windows release.
            No verified installer or portable package is available for download yet.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="rounded-lg border border-[#36363c] bg-[#141416] p-6 sm:p-8">
          <p className="text-xs font-medium uppercase tracking-wider text-[#a1a1aa]">Release status</p>
          <h2 className="mt-3 text-xl font-semibold text-[#f4f4f5]">No public build has been published</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#b4b4bc]">
            Downloads will be listed only after a build is packaged, checked, and attached
            to an official public release. Each release entry will show its actual version,
            publication date, file size, and SHA-256 checksum when available.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[#a1a1aa]">
            The planned Windows distribution formats are a standard installer and a
            standalone portable package. Neither is available yet.
          </p>
          <a href={buildPathHref('releases')} className="mt-6 inline-flex min-h-[40px] items-center rounded-md border border-[#36363c] bg-[#1a1a1d] px-4 py-2 text-sm font-medium text-[#f4f4f5] transition-colors hover:bg-[#212125]">
            View release status
          </a>
        </div>
        <div className="mt-8">
          <CompatibilityCheckWidget />
          <p className="mt-3 text-xs leading-relaxed text-[#7c7c85]">
            This browser-based check reports operating-system and architecture signals only.
            It does not test hardware performance or guarantee that a future desktop build
            will run on this device.
          </p>
        </div>
      </section>
    </div>
  );
}

