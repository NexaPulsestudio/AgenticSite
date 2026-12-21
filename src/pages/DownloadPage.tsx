import { useCallback, useEffect, useState } from 'react';
import {
  ArrowDownToLine,
  ExternalLink,
  RefreshCw,
  HardDrive,
  Package,
} from 'lucide-react';
import { CompatibilityCheckWidget } from '../components/CompatibilityCheckWidget';
import { SITE_CONFIG } from '../config/site';
import {
  fetchAgenticReleases,
  type ReleasesFetchResult,
  type ReleaseAsset,
} from '../utils/releases';
import { buildHashHref } from '../utils/router';

function DistributionCard({
  title,
  description,
  asset,
  version,
  releaseDate,
  isLoading,
}: {
  title: string;
  description: string;
  asset: ReleaseAsset | null;
  version: string | null;
  releaseDate: string | null;
  isLoading: boolean;
}) {
  return (
    <div className="flex flex-col justify-between rounded-lg border border-[#252529] bg-[#141416] p-6">
      <div>
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-xl font-semibold text-[#f4f4f5]">{title}</h2>
          {title.includes('Installer') ? (
            <HardDrive size={20} className="text-[#a1a1aa]" aria-hidden="true" />
          ) : (
            <Package size={20} className="text-[#a1a1aa]" aria-hidden="true" />
          )}
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#b4b4bc] sm:min-h-[4.25rem]">
          {description}
        </p>

        <dl className="mt-6 divide-y divide-[#252529] border-y border-[#252529] text-xs">
          <div className="flex items-center justify-between py-2.5">
            <dt className="text-[#7c7c85]">Supported OS</dt>
            <dd className="text-[#d4d4d8]">
              {SITE_CONFIG.windowsSupport.osRequirement}
            </dd>
          </div>
          <div className="flex items-center justify-between py-2.5">
            <dt className="text-[#7c7c85]">Release Version</dt>
            <dd className="font-mono text-[#d4d4d8] tabular-nums">
              {isLoading ? 'Checking...' : version ?? 'Not yet published'}
            </dd>
          </div>
          <div className="flex items-center justify-between py-2.5">
            <dt className="text-[#7c7c85]">Release Date</dt>
            <dd className="text-[#d4d4d8]">
              {isLoading ? 'Checking...' : releaseDate ?? 'Pending release'}
            </dd>
          </div>
          <div className="flex items-center justify-between py-2.5">
            <dt className="text-[#7c7c85]">Format</dt>
            <dd className="text-[#d4d4d8]">
              {asset
                ? asset.formatLabel
                : title.includes('Installer')
                  ? 'Guided Windows Installer'
                  : 'Standalone Portable Archive'}
            </dd>
          </div>
          <div className="flex items-center justify-between py-2.5">
            <dt className="text-[#7c7c85]">File Size</dt>
            <dd className="font-mono text-[#d4d4d8] tabular-nums">
              {asset ? asset.sizeFormatted : 'Available upon release'}
            </dd>
          </div>
          <div className="py-2.5">
            <dt className="text-[#7c7c85]">SHA-256 Checksum</dt>
            <dd className="mt-1 break-all font-mono text-[11px] text-[#b4b4bc]">
              {asset?.sha256
                ? asset.sha256
                : 'Published with verified GitHub Release assets'}
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-6">
        {asset ? (
          <a
            href={asset.downloadUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#f4f4f5] px-4 py-2.5 text-sm font-medium text-[#0d0d0e] transition-colors duration-150 hover:bg-white"
          >
            <ArrowDownToLine size={16} aria-hidden="true" />
            <span>Download {title}</span>
          </a>
        ) : (
          <div className="rounded-md border border-[#2c2c31] bg-[#0d0d0e] px-4 py-3 text-center text-xs text-[#a1a1aa]">
            {isLoading
              ? 'Checking official GitHub Releases...'
              : 'Release pending — no binary asset published yet'}
          </div>
        )}
      </div>
    </div>
  );
}

export function DownloadPage() {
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

  const latest = state.result?.latestRelease ?? null;
  const previousReleases = state.result?.releases.slice(1) ?? [];

  return (
    <div className="bg-transparent">
      <section className="border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
                Download Agentic Systems for Windows
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#b4b4bc]">
                Agentic Systems is distributed directly through GitHub Releases
                without requiring source cloning, Node.js, or command-line
                builds. Choose between the standard Installer or the standalone
                Portable format.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => loadReleases()}
                disabled={state.loading}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#36363c] bg-[#141416] px-4 py-2 text-xs font-medium text-[#f4f4f5] hover:bg-[#1a1a1d] disabled:opacity-50"
              >
                <RefreshCw
                  size={14}
                  aria-hidden="true"
                  className={state.loading ? 'animate-spin' : ''}
                />
                <span>Check Release Status</span>
              </button>
              <a
                href={SITE_CONFIG.repositories.appReleasesPageUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#36363c] bg-[#141416] px-4 py-2 text-xs font-medium text-[#d4d4d8] hover:bg-[#1a1a1d] hover:text-[#f4f4f5]"
              >
                <span>GitHub Releases</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
          </div>

          {!state.loading && state.result && state.result.status !== 'ready' && (
            <div
              role="status"
              className="mt-8 rounded-lg border border-[#36363c] bg-[#141416] p-5"
            >
              <p className="text-sm font-semibold text-[#f4f4f5]">
                Development Status: Windows Release Not Yet Published
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#b4b4bc]">
                {state.result.message} Both the Windows Installer and Windows
                Portable packages will appear below automatically as soon as the
                first official release is published on{' '}
                <a
                  href={SITE_CONFIG.repositories.appReleasesPageUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#f4f4f5] underline underline-offset-4"
                >
                  {SITE_CONFIG.repositories.appOwner}/
                  {SITE_CONFIG.repositories.appRepo}
                </a>
                .
              </p>
            </div>
          )}

          <CompatibilityCheckWidget />

          {/* Two Windows distribution cards */}
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <DistributionCard
              title="Windows Installer"
              description="Recommended for most Windows users. Guides you through installation, creates Start Menu and desktop shortcuts, and registers clean uninstallation through Windows Settings."
              asset={latest?.installer ?? null}
              version={latest?.version ?? null}
              releaseDate={latest?.publishedDate ?? null}
              isLoading={state.loading}
            />
            <DistributionCard
              title="Windows Portable"
              description="Self-contained build for users who prefer not to run a system installer. Download, extract to a user folder, and launch directly with no registry changes."
              asset={latest?.portable ?? null}
              version={latest?.version ?? null}
              releaseDate={latest?.publishedDate ?? null}
              isLoading={state.loading}
            />
          </div>
        </div>
      </section>

      {/* System requirements & installation instructions */}
      <section className="border-b border-white/[0.08] bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-lg border border-[#252529] bg-[#141416] p-6 lg:col-span-5">
              <h2 className="text-lg font-semibold text-[#f4f4f5]">
                System Requirements
              </h2>
              <dl className="mt-5 divide-y divide-[#252529] text-sm">
                <div className="py-3">
                  <dt className="text-xs text-[#7c7c85]">Operating System</dt>
                  <dd className="mt-1 text-[#d4d4d8]">
                    {SITE_CONFIG.windowsSupport.osRequirement}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-[#7c7c85]">Architecture</dt>
                  <dd className="mt-1 text-[#d4d4d8]">
                    {SITE_CONFIG.windowsSupport.architecture}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-[#7c7c85]">Memory</dt>
                  <dd className="mt-1 text-[#d4d4d8]">
                    {SITE_CONFIG.windowsSupport.minimumRam}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-[#7c7c85]">Storage</dt>
                  <dd className="mt-1 text-[#d4d4d8]">
                    {SITE_CONFIG.windowsSupport.storage}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-[#7c7c85]">Network</dt>
                  <dd className="mt-1 text-[#d4d4d8]">
                    {SITE_CONFIG.windowsSupport.network}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-lg border border-[#252529] bg-[#141416] p-6 lg:col-span-7">
              <h2 className="text-lg font-semibold text-[#f4f4f5]">
                Installation Instructions
              </h2>
              <div className="mt-5 grid gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="text-sm font-semibold text-[#f4f4f5]">
                    Using the Installer
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#b4b4bc]">
                    <li className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#7c7c85]"
                      />
                      <span>
                        Download the verified Windows Installer asset from this
                        page.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#7c7c85]"
                      />
                      <span>
                        Optionally compare the file SHA-256 checksum against the
                        release record.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#7c7c85]"
                      />
                      <span>
                        Run the setup executable and follow the guided prompts.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#7c7c85]"
                      />
                      <span>
                        Launch Agentic Systems from the Windows Start Menu.
                      </span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#f4f4f5]">
                    Using the Portable Build
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#b4b4bc]">
                    <li className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#7c7c85]"
                      />
                      <span>
                        Download the Windows Portable package when published.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#7c7c85]"
                      />
                      <span>
                        Extract the archive into a writable user folder (such as{' '}
                        <span className="font-mono text-xs text-[#d4d4d8]">
                          C:\Apps\Agentic
                        </span>
                        ).
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#7c7c85]"
                      />
                      <span>
                        Open the extracted folder and launch the application
                        executable.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#7c7c85]"
                      />
                      <span>
                        To update later, replace the portable folder with the
                        newer archive.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 border-t border-[#252529] pt-4 text-xs text-[#a1a1aa]">
                Need help after installation? Read{' '}
                <a
                  href={buildHashHref('docs', 'first-launch')}
                  className="text-[#f4f4f5] underline underline-offset-4"
                >
                  First launch &amp; Initial configuration
                </a>{' '}
                in the Documentation Centre.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Release notes & previous versions */}
      <section className="bg-transparent">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-xl font-semibold text-[#f4f4f5]">
                Latest Release Notes
              </h2>
              {latest ? (
                <div className="mt-4 rounded-lg border border-[#252529] bg-[#141416] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#252529] pb-4">
                    <h3 className="text-base font-semibold text-[#f4f4f5]">
                      {latest.title}
                    </h3>
                    <span className="font-mono text-xs text-[#7c7c85]">
                      {latest.version} · {latest.publishedDate}
                    </span>
                  </div>
                  {latest.sections.summary && (
                    <p className="mt-4 text-sm leading-relaxed text-[#b4b4bc]">
                      {latest.sections.summary}
                    </p>
                  )}
                  <div className="mt-4">
                    <a
                      href={buildHashHref('releases')}
                      className="text-sm font-medium text-[#f4f4f5] underline underline-offset-4"
                    >
                      View full release changelog
                    </a>
                  </div>
                </div>
              ) : (
                <div className="mt-4 rounded-lg border border-[#252529] bg-[#141416] p-6 text-sm text-[#a1a1aa]">
                  Release notes will appear here as soon as the first GitHub
                  Release is published.
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <h2 className="text-xl font-semibold text-[#f4f4f5]">
                Previous Versions
              </h2>
              <div className="mt-4 rounded-lg border border-[#252529] bg-[#141416] p-6">
                {previousReleases.length > 0 ? (
                  <ul className="divide-y divide-[#252529]">
                    {previousReleases.map((rel) => (
                      <li
                        key={rel.id}
                        className="flex items-center justify-between py-3 text-sm first:pt-0 last:pb-0"
                      >
                        <div>
                          <p className="font-mono font-medium text-[#f4f4f5]">
                            {rel.version}
                          </p>
                          <p className="text-xs text-[#7c7c85]">
                            {rel.publishedDate}
                          </p>
                        </div>
                        <a
                          href={rel.htmlUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs font-medium text-[#d4d4d8] hover:text-white"
                        >
                          GitHub Release
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-[#a1a1aa]">
                    No previous releases have been published yet. Historical
                    versions and assets will be listed here and on the{' '}
                    <a
                      href={buildHashHref('releases')}
                      className="text-[#f4f4f5] underline underline-offset-4"
                    >
                      Releases page
                    </a>
                    .
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
