import { SITE_CONFIG } from '../config/site';

export interface GitHubAssetRaw {
  id: number;
  name: string;
  size: number;
  browser_download_url: string;
  content_type?: string;
}

export interface GitHubReleaseRaw {
  id: number;
  tag_name: string;
  name: string | null;
  published_at: string | null;
  created_at?: string;
  body: string | null;
  html_url: string;
  prerelease: boolean;
  draft: boolean;
  assets: GitHubAssetRaw[];
}

export interface ReleaseAsset {
  name: string;
  sizeBytes: number;
  sizeFormatted: string;
  downloadUrl: string;
  formatLabel: string;
  distributionKind: 'installer' | 'portable' | 'checksum' | 'other';
  sha256: string | null;
}

export interface ParsedReleaseSections {
  summary: string;
  newFeatures: string[];
  improvements: string[];
  bugFixes: string[];
  knownIssues: string[];
}

export interface NormalizedRelease {
  id: number;
  version: string;
  title: string;
  publishedDate: string;
  publishedIso: string;
  htmlUrl: string;
  prerelease: boolean;
  installer: ReleaseAsset | null;
  portable: ReleaseAsset | null;
  checksumAsset: ReleaseAsset | null;
  otherAssets: ReleaseAsset[];
  sections: ParsedReleaseSections;
  rawBody: string;
}

export type ReleasesFetchStatus =
  | 'ready'
  | 'empty'
  | 'not_found'
  | 'rate_limited'
  | 'error';

export interface ReleasesFetchResult {
  status: ReleasesFetchStatus;
  releases: NormalizedRelease[];
  latestRelease: NormalizedRelease | null;
  message: string;
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return 'Size unavailable';
  }
  const units = ['B', 'KB', 'MB', 'GB'];
  let value = bytes;
  let unitIndex = 0;
  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }
  const decimals = unitIndex === 0 ? 0 : value >= 100 ? 0 : 1;
  return `${value.toFixed(decimals)} ${units[unitIndex]}`;
}

export function formatReleaseDate(isoString: string | null | undefined): string {
  if (!isoString) {
    return 'Date pending';
  }
  const parsed = new Date(isoString);
  if (Number.isNaN(parsed.getTime())) {
    return 'Date pending';
  }
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function extractSha256(
  body: string | null | undefined,
  assetName?: string,
): string | null {
  if (!body) {
    return null;
  }
  const lines = body.split(/\r?\n/);

  if (assetName) {
    const escaped = assetName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const namedPattern = new RegExp(
      `(?:${escaped}[^\\n]*?\\b([a-fA-F0-9]{64})\\b|\\b([a-fA-F0-9]{64})\\b[^\\n]*?${escaped})`,
      'i',
    );
    for (const line of lines) {
      const match = line.match(namedPattern);
      if (match) {
        return (match[1] || match[2]).toLowerCase();
      }
    }
  }

  for (const line of lines) {
    if (/sha[-_]?256/i.test(line)) {
      const match = line.match(/\b([a-fA-F0-9]{64})\b/);
      if (match) {
        return match[1].toLowerCase();
      }
    }
  }

  return null;
}

function detectDistributionKind(
  fileName: string,
): ReleaseAsset['distributionKind'] {
  const lower = fileName.toLowerCase();
  if (lower.endsWith('.sha256') || lower.includes('checksums')) {
    return 'checksum';
  }
  const isWindowsCandidate =
    lower.endsWith('.exe') ||
    lower.endsWith('.msi') ||
    lower.endsWith('.zip') ||
    lower.endsWith('.7z');

  if (!isWindowsCandidate) {
    return 'other';
  }

  if (lower.includes('portable') || lower.endsWith('.zip') || lower.endsWith('.7z')) {
    return 'portable';
  }

  if (
    lower.endsWith('.msi') ||
    lower.includes('setup') ||
    lower.includes('installer') ||
    lower.endsWith('.exe')
  ) {
    return 'installer';
  }

  return 'other';
}

function getFormatLabel(fileName: string, kind: ReleaseAsset['distributionKind']): string {
  const lower = fileName.toLowerCase();
  if (lower.endsWith('.msi')) return 'Windows Installer (.msi)';
  if (lower.endsWith('.exe')) {
    return kind === 'portable' ? 'Windows Portable (.exe)' : 'Windows Installer (.exe)';
  }
  if (lower.endsWith('.zip')) return 'Portable Archive (.zip)';
  if (lower.endsWith('.7z')) return 'Portable Archive (.7z)';
  if (lower.endsWith('.sha256')) return 'SHA-256 Checksum';
  return 'Release Asset';
}

export function classifyWindowsAssets(
  assets: GitHubAssetRaw[],
  releaseBody: string | null,
): {
  installer: ReleaseAsset | null;
  portable: ReleaseAsset | null;
  checksumAsset: ReleaseAsset | null;
  otherAssets: ReleaseAsset[];
} {
  let installer: ReleaseAsset | null = null;
  let portable: ReleaseAsset | null = null;
  let checksumAsset: ReleaseAsset | null = null;
  const otherAssets: ReleaseAsset[] = [];

  for (const raw of assets) {
    const kind = detectDistributionKind(raw.name);
    const normalized: ReleaseAsset = {
      name: raw.name,
      sizeBytes: raw.size,
      sizeFormatted: formatBytes(raw.size),
      downloadUrl: raw.browser_download_url,
      formatLabel: getFormatLabel(raw.name, kind),
      distributionKind: kind,
      sha256: extractSha256(releaseBody, raw.name),
    };

    if (kind === 'installer' && !installer) {
      installer = normalized;
    } else if (kind === 'portable' && !portable) {
      portable = normalized;
    } else if (kind === 'checksum' && !checksumAsset) {
      checksumAsset = normalized;
    } else {
      otherAssets.push(normalized);
    }
  }

  return { installer, portable, checksumAsset, otherAssets };
}

export function parseReleaseSections(
  body: string | null | undefined,
): ParsedReleaseSections {
  const result: ParsedReleaseSections = {
    summary: '',
    newFeatures: [],
    improvements: [],
    bugFixes: [],
    knownIssues: [],
  };

  if (!body || !body.trim()) {
    return result;
  }

  const lines = body.split(/\r?\n/);
  let currentSection:
    | 'summary'
    | 'newFeatures'
    | 'improvements'
    | 'bugFixes'
    | 'knownIssues'
    | 'ignore' = 'summary';

  const summaryLines: string[] = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    const headingMatch = line.match(/^#{1,4}\s+(.+)$/);
    if (headingMatch) {
      const heading = headingMatch[1].toLowerCase();
      if (heading.includes('feature') || heading.includes('added') || heading.includes("what's new")) {
        currentSection = 'newFeatures';
      } else if (heading.includes('improv') || heading.includes('chang') || heading.includes('enhanc')) {
        currentSection = 'improvements';
      } else if (heading.includes('fix') || heading.includes('bug')) {
        currentSection = 'bugFixes';
      } else if (heading.includes('known') || heading.includes('issue') || heading.includes('limitation')) {
        currentSection = 'knownIssues';
      } else if (heading.includes('checksum') || heading.includes('sha')) {
        currentSection = 'ignore';
      } else {
        currentSection = 'summary';
      }
      continue;
    }

    const bulletMatch = line.match(/^[-*+]\s+(.+)$/);
    if (bulletMatch) {
      const item = bulletMatch[1].trim();
      if (currentSection === 'newFeatures') result.newFeatures.push(item);
      else if (currentSection === 'improvements') result.improvements.push(item);
      else if (currentSection === 'bugFixes') result.bugFixes.push(item);
      else if (currentSection === 'knownIssues') result.knownIssues.push(item);
      else if (currentSection === 'summary') summaryLines.push(item);
      continue;
    }

    if (currentSection === 'summary') {
      summaryLines.push(line);
    }
  }

  result.summary = summaryLines.join(' ').trim();
  return result;
}

export function transformRelease(raw: GitHubReleaseRaw): NormalizedRelease {
  const { installer, portable, checksumAsset, otherAssets } =
    classifyWindowsAssets(raw.assets || [], raw.body);
  const publishedIso = raw.published_at || raw.created_at || '';

  return {
    id: raw.id,
    version: raw.tag_name,
    title: raw.name?.trim() || raw.tag_name,
    publishedDate: formatReleaseDate(publishedIso),
    publishedIso,
    htmlUrl: raw.html_url,
    prerelease: Boolean(raw.prerelease),
    installer,
    portable,
    checksumAsset,
    otherAssets,
    sections: parseReleaseSections(raw.body),
    rawBody: raw.body || '',
  };
}

export function processRawReleases(
  rawReleases: GitHubReleaseRaw[],
): ReleasesFetchResult {
  const published = rawReleases
    .filter((item) => !item.draft)
    .map(transformRelease);

  if (published.length === 0) {
    return {
      status: 'empty',
      releases: [],
      latestRelease: null,
      message:
        'No public releases have been published in the official GitHub repository yet.',
    };
  }

  return {
    status: 'ready',
    releases: published,
    latestRelease: published[0],
    message: 'Release metadata loaded from GitHub Releases.',
  };
}

export async function fetchAgenticReleases(
  signal?: AbortSignal,
): Promise<ReleasesFetchResult> {
  try {
    const response = await fetch(SITE_CONFIG.repositories.appReleasesApiUrl, {
      method: 'GET',
      headers: {
        Accept: 'application/vnd.github+json',
      },
      signal,
    });

    if (response.status === 404) {
      return {
        status: 'not_found',
        releases: [],
        latestRelease: null,
        message:
          'Public Windows releases are not yet published at the configured GitHub repository.',
      };
    }

    if (response.status === 403 || response.status === 429) {
      return {
        status: 'rate_limited',
        releases: [],
        latestRelease: null,
        message:
          'GitHub API rate limit reached for this network. Visit the GitHub Releases page directly to check published installers.',
      };
    }

    if (!response.ok) {
      return {
        status: 'error',
        releases: [],
        latestRelease: null,
        message: `Unable to query GitHub Releases (HTTP ${response.status}).`,
      };
    }

    const data = (await response.json()) as GitHubReleaseRaw[];
    if (!Array.isArray(data)) {
      return {
        status: 'error',
        releases: [],
        latestRelease: null,
        message: 'Unexpected response format received from GitHub Releases.',
      };
    }

    return processRawReleases(data);
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw error;
    }
    return {
      status: 'error',
      releases: [],
      latestRelease: null,
      message:
        'Could not reach GitHub Releases from this browser session. You can check the repository directly on GitHub.',
    };
  }
}
