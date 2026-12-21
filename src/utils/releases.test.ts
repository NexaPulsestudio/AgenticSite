import test from 'node:test';
import assert from 'node:assert/strict';
import {
  classifyWindowsAssets,
  extractSha256,
  formatBytes,
  formatReleaseDate,
  parseReleaseSections,
  processRawReleases,
  type GitHubReleaseRaw,
} from './releases';

const SAMPLE_HASH_INSTALLER =
  'a1b2c3d4e5f60718293a4b5c6d7e8f90123456789abcdef0123456789abcdef0';
const SAMPLE_HASH_PORTABLE =
  '0fedcba9876543210fedcba9876543210fedcba9876543210fedcba987654321';

test('formatBytes formats byte counts cleanly', () => {
  assert.equal(formatBytes(0), 'Size unavailable');
  assert.equal(formatBytes(1024 * 1024 * 84), '84.0 MB');
  assert.equal(formatBytes(1024 * 1024 * 142), '142 MB');
});

test('formatReleaseDate renders UTC human-readable dates', () => {
  assert.equal(formatReleaseDate('2026-11-15T14:30:00Z'), 'November 15, 2026');
  assert.equal(formatReleaseDate(null), 'Date pending');
});

test('classifyWindowsAssets separates installer and portable builds and extracts hashes', () => {
  const body = [
    '## New Features',
    '- Multi-agent review pipeline',
    '',
    '## Checksums (SHA-256)',
    `- \`Agentic-Systems-Setup-0.9.0.exe\`: ${SAMPLE_HASH_INSTALLER}`,
    `- \`Agentic-Systems-Portable-0.9.0.zip\`: ${SAMPLE_HASH_PORTABLE}`,
  ].join('\n');

  const result = classifyWindowsAssets(
    [
      {
        id: 1,
        name: 'Agentic-Systems-Setup-0.9.0.exe',
        size: 1024 * 1024 * 96,
        browser_download_url: 'https://example.test/setup.exe',
      },
      {
        id: 2,
        name: 'Agentic-Systems-Portable-0.9.0.zip',
        size: 1024 * 1024 * 112,
        browser_download_url: 'https://example.test/portable.zip',
      },
      {
        id: 3,
        name: 'SHA256SUMS.txt.sha256',
        size: 256,
        browser_download_url: 'https://example.test/sums.sha256',
      },
    ],
    body,
  );

  assert.ok(result.installer);
  assert.equal(result.installer.name, 'Agentic-Systems-Setup-0.9.0.exe');
  assert.equal(result.installer.sha256, SAMPLE_HASH_INSTALLER);
  assert.equal(result.installer.formatLabel, 'Windows Installer (.exe)');

  assert.ok(result.portable);
  assert.equal(result.portable.name, 'Agentic-Systems-Portable-0.9.0.zip');
  assert.equal(result.portable.sha256, SAMPLE_HASH_PORTABLE);
  assert.equal(result.portable.formatLabel, 'Portable Archive (.zip)');

  assert.ok(result.checksumAsset);
});

test('extractSha256 falls back to generic SHA-256 line when filename is omitted', () => {
  const hash = extractSha256(`SHA-256: ${SAMPLE_HASH_INSTALLER}`);
  assert.equal(hash, SAMPLE_HASH_INSTALLER);
});

test('parseReleaseSections splits features, improvements, fixes, and known issues', () => {
  const parsed = parseReleaseSections(`
Initial desktop release for Windows.

### New Features
- Multimodal image and video timestamp analysis
- Reusable skill directory support

### Improvements
- Faster workspace file indexing

### Bug Fixes
- Fixed terminal scrollback truncation

### Known Issues
- Large monorepos may require additional indexing time on first open
`);

  assert.equal(parsed.summary, 'Initial desktop release for Windows.');
  assert.deepEqual(parsed.newFeatures, [
    'Multimodal image and video timestamp analysis',
    'Reusable skill directory support',
  ]);
  assert.deepEqual(parsed.improvements, ['Faster workspace file indexing']);
  assert.deepEqual(parsed.bugFixes, ['Fixed terminal scrollback truncation']);
  assert.deepEqual(parsed.knownIssues, [
    'Large monorepos may require additional indexing time on first open',
  ]);
});

test('processRawReleases excludes drafts and handles empty releases honestly', () => {
  const draftOnly: GitHubReleaseRaw[] = [
    {
      id: 10,
      tag_name: 'v0.1.0-draft',
      name: 'Draft',
      published_at: null,
      body: '',
      html_url: 'https://example.test/draft',
      prerelease: true,
      draft: true,
      assets: [],
    },
  ];

  const emptyResult = processRawReleases(draftOnly);
  assert.equal(emptyResult.status, 'empty');
  assert.equal(emptyResult.latestRelease, null);
  assert.equal(emptyResult.releases.length, 0);
});
