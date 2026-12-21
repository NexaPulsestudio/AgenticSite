import { ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { buildHashHref } from '../utils/router';

export function CommunityPage() {
  return (
    <div className="bg-transparent">
      <section className="border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
            Repositories, issue reporting, and community channels
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#b4b4bc]">
            Connect with the Agentic Systems repositories on GitHub to report
            issues, propose enhancements, participate in discussions, or review
            contribution guidelines.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SITE_CONFIG.communityLinks.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-lg border border-[#252529] bg-[#141416] p-6"
            >
              <div>
                <h2 className="text-lg font-semibold text-[#f4f4f5]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#b4b4bc]">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#252529] pt-4">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#f4f4f5] hover:underline underline-offset-4"
                >
                  <span>{item.actionLabel}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
                {item.status === 'pending' && (
                  <span className="text-xs text-[#7c7c85]">
                    Pending activation
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-lg border border-[#252529] bg-[#141416] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-semibold text-[#f4f4f5]">
                Before opening a bug report
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-[#a1a1aa]">
                Check the Troubleshooting guides in Documentation and verify you
                are running the latest Windows Installer or Portable build from
                Releases.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={buildHashHref('docs', 'installation-problems')}
                className="inline-flex min-h-[40px] items-center rounded-md border border-[#36363c] bg-[#1a1a1d] px-4 py-2 text-sm font-medium text-[#f4f4f5] hover:bg-[#212125]"
              >
                Troubleshooting Docs
              </a>
              <a
                href={buildHashHref('releases')}
                className="inline-flex min-h-[40px] items-center rounded-md bg-[#f4f4f5] px-4 py-2 text-sm font-medium text-[#0d0d0e] hover:bg-white"
              >
                Check Releases
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
