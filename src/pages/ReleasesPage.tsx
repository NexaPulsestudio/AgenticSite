import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowDownToLine, ExternalLink, RefreshCw } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import {
  fetchAgenticReleases,
  type NormalizedRelease,
  type ReleasesFetchResult,
} from '../utils/releases';
import { buildHashHref } from '../utils/router';

type ChannelFilter = 'all' | 'stable' | 'prerelease';

function ReleaseSectionBlock({
  heading,
  items,
}: {
  heading: string;
  items: string[];
}) {
  if (items.length === 0) return null;
  return (
    <div>
      <h3 className="text-xs font-semibold tracking-wider text-[#a1a1aa]">
        {heading}
      </h3>
      <ul className="mt-2 space-y-1.5 text-sm text-[#d4d4d8]">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <span
              aria-hidden="true"
              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#7c7c85]"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ReleaseEntryCard({ release }: { release: NormalizedRelease }) {
  const assets = [
    release.installer,
    release.portable,
    release.checksumAsset,
    ...release.otherAssets,
  ].filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <article className="rounded-lg border border-[#252529] bg-[#141416] p-6 sm:p-8">
      <header className="flex flex-col gap-3 border-b border-[#252529] pb-5 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-[#f4f4f5]">
            {release.title}
          </h2>
          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-[#7c7c85]">
            <span className="font-mono text-[#d4d4d8]">{release.version}</span>
            <span aria-hidden="true">·</span>
            <span>{release.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{release.prerelease ? 'Pre-release' : 'Stable Release'}</span>
          </div>
        </div>

        <a
          href={release.htmlUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#d4d4d8] whitespace-nowrap hover:text-white"
        >
          <span>View on GitHub</span>
          <ExternalLink size={13} aria-hidden="true" />
        </a>
      </header>

      <div className="mt-6 space-y-6">
        {release.sections.summary && (
          <p className="text-sm leading-relaxed text-[#b4b4bc]">
            {release.sections.summary}
          </p>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          <ReleaseSectionBlock
            heading="New Features"
            items={release.sections.newFeatures}
          />
          <ReleaseSectionBlock
            heading="Improvements"
            items={release.sections.improvements}
          />
          <ReleaseSectionBlock
            heading="Bug Fixes"
            items={release.sections.bugFixes}
          />
          <ReleaseSectionBlock
            heading="Known Issues"
            items={release.sections.knownIssues}
          />
        </div>

        <div className="border-t border-[#252529] pt-5">
          <h3 className="text-xs font-semibold tracking-wider text-[#a1a1aa]">
            Download Assets
          </h3>
          {assets.length > 0 ? (
            <div className="mt-3 divide-y divide-[#252529] rounded border border-[#252529] bg-[#0d0d0e]">
              {assets.map((asset) => (
                <div
                  key={asset.name}
                  className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-mono text-sm text-[#f4f4f5]">
                      {asset.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#7c7c85]">
                      {asset.formatLabel} · {asset.sizeFormatted}
                    </p>
                    {asset.sha256 && (
                      <p className="mt-1 break-all font-mono text-[11px] text-[#a1a1aa]">
                        SHA-256: {asset.sha256}
                      </p>
                    )}
                  </div>
                  <a
                    href={asset.downloadUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[38px] items-center justify-center gap-2 rounded border border-[#36363c] bg-[#1a1a1d] px-3.5 py-2 text-xs font-medium text-[#f4f4f5] whitespace-nowrap shrink-0 hover:bg-[#212125]"
                  >
                    <ArrowDownToLine size={14} aria-hidden="true" />
                    <span>Download</span>
                  </a>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-sm text-[#7c7c85]">
              No downloadable binary assets attached to this release tag.
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

export function ReleasesPage() {
  const [filter, setFilter] = useState<ChannelFilter>('all');
  const [state, setState] = useState<{
    loading: boolean;
    result: ReleasesFetchResult | null;
  }>({ loading: true, result: null });

  const loadReleases = useCallback(async (signal?: AbortSignal) => {
    setState((prev) => ({ ...prev, loading: true }));
    const result = await fetchAgenticReleases(signal);
    setState({ loading: false, result });
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadReleases(controller.signal).catch(() => {});
    return () => controller.abort();
  }, [loadReleases]);

  const filteredReleases = useMemo(() => {
    const list = state.result?.releases ?? [];
    if (filter === 'stable') return list.filter((r) => !r.prerelease);
    if (filter === 'prerelease') return list.filter((r) => r.prerelease);
    return list;
  }, [state.result, filter]);

  return (
    <div className="bg-transparent">
      <section className="border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
                Releases
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#b4b4bc]">
                Official release notes, improvements, bug fixes, known issues,
                and verified Windows assets fetched directly from GitHub
                Releases.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label="Filter releases by channel"
                className="inline-flex rounded-md border border-[#252529] bg-[#141416] p-1"
              >
                {(['all', 'stable', 'prerelease'] as ChannelFilter[]).map(
                  (channel) => (
                    <button
                      key={channel}
                      type="button"
                      onClick={() => setFilter(channel)}
                      className={`rounded px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                        filter === channel
                          ? 'bg-[#212125] text-[#f4f4f5]'
                          : 'text-[#a1a1aa] hover:text-[#f4f4f5]'
                      }`}
                    >
                      {channel === 'prerelease' ? 'Pre-release' : channel}
                    </button>
                  ),
                )}
              </div>

              <button
                type="button"
                onClick={() => loadReleases()}
                disabled={state.loading}
                className="inline-flex min-h-[38px] items-center gap-2 rounded-md border border-[#36363c] bg-[#141416] px-3.5 py-2 text-xs font-medium text-[#f4f4f5] hover:bg-[#1a1a1d] disabled:opacity-50"
              >
                <RefreshCw
                  size={13}
                  aria-hidden="true"
                  className={state.loading ? 'animate-spin' : ''}
                />
                <span>Refresh</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {state.loading ? (
          <div className="rounded-lg border border-[#252529] bg-[#141416] p-8 text-sm text-[#a1a1aa]">
            Querying GitHub Releases for{' '}
            <span className="font-mono text-[#d4d4d8]">
              {SITE_CONFIG.repositories.appOwner}/
              {SITE_CONFIG.repositories.appRepo}
            </span>
            ...
          </div>
        ) : filteredReleases.length > 0 ? (
          <div className="space-y-8">
            {filteredReleases.map((release) => (
              <ReleaseEntryCard key={release.id} release={release} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-[#252529] bg-[#141416] p-8 sm:p-10">
            <h2 className="text-xl font-semibold text-[#f4f4f5]">
              No Published Releases Available Yet
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#b4b4bc]">
              {state.result?.message ??
                'No public releases have been published for Agentic Systems yet.'}{' '}
              When versions are published on GitHub Releases, each entry here
              will display its version tag, publication date, new features,
              improvements, bug fixes, known issues, and Windows Installer /
              Portable assets.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.repositories.appReleasesPageUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#f4f4f5] px-4 py-2 text-sm font-medium text-[#0d0d0e] hover:bg-white"
              >
                <span>Open GitHub Releases</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
              <a
                href={buildHashHref('download')}
                className="inline-flex min-h-[40px] items-center rounded-md border border-[#36363c] bg-[#1a1a1d] px-4 py-2 text-sm font-medium text-[#f4f4f5] hover:bg-[#212125]"
              >
                Go to Download Page
              </a>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
