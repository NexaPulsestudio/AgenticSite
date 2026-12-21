import { buildPathHref } from '../utils/router';

export function ReleasesPage() {
  return (
    <div className="bg-transparent">
      <section className="border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <h1 className="text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">Releases</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#b4b4bc]">
            Official version history and release notes for Agentic Systems.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="rounded-lg border border-[#252529] bg-[#141416] p-6 sm:p-8">
          <p className="text-xs font-medium uppercase tracking-wider text-[#a1a1aa]">Release status</p>
          <h2 className="mt-3 text-xl font-semibold text-[#f4f4f5]">No public releases yet</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#b4b4bc]">
            There are currently no public desktop releases to list. When a verified
            release is published, this page will show its version, publication date,
            release notes, known issues, and available download assets.
          </p>
          <a href={buildPathHref('download')} className="mt-6 inline-flex min-h-[40px] items-center rounded-md bg-[#f4f4f5] px-4 py-2 text-sm font-medium text-[#0d0d0e] transition-colors hover:bg-white">
            View download status
          </a>
        </div>
      </section>
    </div>
  );
}

