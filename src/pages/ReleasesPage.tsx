import { PageHeader } from '../components/PageHeader';
import { buildPathHref } from '../utils/router';

export function ReleasesPage() {
  return (
    <div>
      <PageHeader
        title="Releases"
        description="Official version history and release notes for Agentic Systems."
      />

      <section className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="rounded-3xl border border-white/[0.1] bg-[#141416] p-6 sm:p-10 lg:p-14">
          <p className="text-sm text-[#7c7c85]">Release status</p>
          <h2 className="display-md mt-3 max-w-3xl text-[#f4f4f5]">No public releases yet</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#b4b4bc]">
            There are currently no public desktop releases to list. When a verified release is
            published, this page will show its version, publication date, release notes, known
            issues, and available download assets.
          </p>
          <a
            href={buildPathHref('download')}
            className="mt-8 inline-flex min-h-[48px] items-center rounded-xl bg-[#f4f4f5] px-5 py-3 text-sm font-medium text-[#0d0d0e] transition-colors hover:bg-white"
          >
            View download status
          </a>
        </div>
      </section>
    </div>
  );
}
