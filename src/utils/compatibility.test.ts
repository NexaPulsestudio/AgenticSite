import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateSystemCompatibility } from './compatibility';

test('passes Windows 11 x64 reported via Client Hints', () => {
  const report = evaluateSystemCompatibility({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    platform: 'Win32',
    uaDataPlatform: 'Windows',
    uaDataPlatformVersion: '15.0.0',
    uaDataArchitecture: 'x86',
    uaDataBitness: '64',
  });

  assert.equal(report.overallStatus, 'pass');
  assert.equal(report.detectedOs, 'Windows 11');
  assert.equal(report.detectedArchitecture, 'x64 (64-bit)');
  assert.equal(report.detectionSource, 'client-hints');
});

test('passes Windows 10 x64 reported via Client Hints', () => {
  const report = evaluateSystemCompatibility({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    platform: 'Win32',
    uaDataPlatform: 'Windows',
    uaDataPlatformVersion: '10.0.0',
    uaDataArchitecture: 'x86',
    uaDataBitness: '64',
  });

  assert.equal(report.overallStatus, 'pass');
  assert.equal(report.detectedOs, 'Windows 10');
  assert.equal(report.detectedArchitecture, 'x64 (64-bit)');
});

test('fails legacy Windows 7 / 8.1 via Client Hints and User-Agent', () => {
  const legacyHints = evaluateSystemCompatibility({
    userAgent: 'Mozilla/5.0 (Windows NT 6.1; Win64; x64)',
    platform: 'Win32',
    uaDataPlatform: 'Windows',
    uaDataPlatformVersion: '0.1.0',
    uaDataArchitecture: 'x86',
    uaDataBitness: '64',
  });
  assert.equal(legacyHints.overallStatus, 'fail');
  assert.match(legacyHints.detectedOs, /Legacy Windows/);

  const legacyUa = evaluateSystemCompatibility({
    userAgent: 'Mozilla/5.0 (Windows NT 6.3; Win64; x64)',
    platform: 'Win32',
  });
  assert.equal(legacyUa.overallStatus, 'fail');
  assert.equal(legacyUa.detectedOs, 'Windows 8.1');
  assert.equal(legacyUa.detectionSource, 'user-agent');
});

test('passes Windows 10 / 11 x64 via User-Agent fallback', () => {
  const report = evaluateSystemCompatibility({
    userAgent:
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:131.0) Gecko/20100101 Firefox/131.0',
    platform: 'Win32',
  });

  assert.equal(report.overallStatus, 'pass');
  assert.equal(report.detectedOs, 'Windows 10 / Windows 11');
  assert.equal(report.detectedArchitecture, 'x64 (64-bit)');
});

test('fails 32-bit Windows builds', () => {
  const report = evaluateSystemCompatibility({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0)',
    platform: 'Win32',
    uaDataPlatform: 'Windows',
    uaDataPlatformVersion: '13.0.0',
    uaDataArchitecture: 'x86',
    uaDataBitness: '32',
  });

  assert.equal(report.overallStatus, 'fail');
  assert.equal(report.detectedArchitecture, 'x86 (32-bit)');
  assert.equal(report.criteria[1].status, 'fail');
});

test('flags Windows ARM64 for manual verification', () => {
  const report = evaluateSystemCompatibility({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; ARM64)',
    platform: 'Win32',
    uaDataPlatform: 'Windows',
    uaDataPlatformVersion: '15.0.0',
    uaDataArchitecture: 'arm',
    uaDataBitness: '64',
  });

  assert.equal(report.overallStatus, 'verify');
  assert.equal(report.detectedArchitecture, 'ARM64 (64-bit)');
  assert.equal(report.criteria[0].status, 'pass');
  assert.equal(report.criteria[1].status, 'verify');
});

test('fails non-Windows operating systems while reporting architecture accurately', () => {
  const linux = evaluateSystemCompatibility({
    userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36',
    platform: 'Linux x86_64',
  });
  assert.equal(linux.overallStatus, 'fail');
  assert.equal(linux.detectedOs, 'Linux');
  assert.equal(linux.detectedArchitecture, 'x64 (64-bit)');
  assert.equal(linux.criteria[1].status, 'pass');

  const macos = evaluateSystemCompatibility({
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
    platform: 'MacIntel',
  });
  assert.equal(macos.overallStatus, 'fail');
  assert.equal(macos.detectedOs, 'macOS');
});
