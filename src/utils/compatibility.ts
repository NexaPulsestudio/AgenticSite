export type CheckStatus = 'pass' | 'verify' | 'fail';

export interface CompatibilitySignalInput {
  userAgent: string;
  platform: string;
  uaDataPlatform?: string;
  uaDataPlatformVersion?: string;
  uaDataArchitecture?: string;
  uaDataBitness?: string;
  deviceMemoryGb?: number;
}

export interface CompatibilityCriterion {
  id: 'os' | 'architecture';
  label: string;
  required: string;
  detected: string;
  status: CheckStatus;
  detail: string;
}

export interface CompatibilityReport {
  overallStatus: CheckStatus;
  verdictTitle: string;
  verdictSummary: string;
  recommendedAction: string;
  detectionSource: 'client-hints' | 'user-agent';
  detectedOs: string;
  detectedArchitecture: string;
  criteria: CompatibilityCriterion[];
}

function parseMajorVersion(version: string | undefined): number | null {
  if (!version) return null;
  const match = version.trim().match(/^(\d+)/);
  if (!match) return null;
  const parsed = Number.parseInt(match[1], 10);
  return Number.isFinite(parsed) ? parsed : null;
}

function detectArchitecture(input: CompatibilitySignalInput): {
  label: string;
  status: CheckStatus;
  detail: string;
} {
  const arch = (input.uaDataArchitecture || '').toLowerCase();
  const bitness = (input.uaDataBitness || '').trim();
  const ua = input.userAgent || '';
  const platform = input.platform || '';

  if (arch) {
    if (arch === 'x86' && bitness === '64') {
      return {
        label: 'x64 (64-bit)',
        status: 'pass',
        detail: 'Matches the required 64-bit x86_64 instruction set.',
      };
    }
    if (arch === 'x86' && bitness === '32') {
      return {
        label: 'x86 (32-bit)',
        status: 'fail',
        detail:
          'Agentic Systems requires a 64-bit (x64) processor and operating system.',
      };
    }
    if (arch === 'arm' && bitness === '64') {
      return {
        label: 'ARM64 (64-bit)',
        status: 'verify',
        detail:
          'Published builds target x64. Windows 11 on ARM64 can run x64 apps via emulation, though native x64 is recommended.',
      };
    }
    if (arch === 'arm') {
      return {
        label: bitness ? `ARM (${bitness}-bit)` : 'ARM',
        status: 'fail',
        detail: '32-bit ARM is not supported; 64-bit x64 is required.',
      };
    }
  }

  if (/arm64|aarch64/i.test(ua) || /arm64|aarch64/i.test(platform)) {
    return {
      label: 'ARM64 (64-bit)',
      status: 'verify',
      detail:
        'Published builds target x64. Windows on ARM64 requires x64 emulation support.',
    };
  }

  if (/win64|x64|amd64|x86_64|wow64/i.test(ua) || /x86_64|win64/i.test(platform)) {
    return {
      label: 'x64 (64-bit)',
      status: 'pass',
      detail: '64-bit x64 architecture detected via browser environment.',
    };
  }

  if (/windows/i.test(ua) || /^win32$/i.test(platform)) {
    // 32-bit Windows or privacy-reduced UA on Windows where Win64/x64 is omitted
    if (/\bi686\b|\bi386\b/i.test(ua) || /\bi686\b|\bi386\b/i.test(platform)) {
      return {
        label: 'x86 (32-bit)',
        status: 'fail',
        detail:
          'Agentic Systems requires a 64-bit (x64) Windows installation.',
      };
    }
    return {
      label: 'Unconfirmed (possible 32-bit or masked UA)',
      status: 'verify',
      detail:
        'Browser did not expose 64-bit CPU bitness. Verify "64-bit operating system, x64-based processor" in Windows Settings > System > About.',
    };
  }

  if (/macintosh|mac os x|macintel/i.test(ua) || /mac/i.test(platform)) {
    return {
      label: 'Apple Silicon / x64 (macOS host)',
      status: 'verify',
      detail: 'Desktop builds require a Windows x64 host environment.',
    };
  }

  return {
    label: 'Not exposed by browser',
    status: 'verify',
    detail:
      'Confirm the target Windows PC uses a 64-bit x64 processor in System > About.',
  };
}

function detectOperatingSystem(input: CompatibilitySignalInput): {
  label: string;
  status: CheckStatus;
  detail: string;
  isWindows: boolean;
} {
  const uaPlatform = (input.uaDataPlatform || '').trim();
  const ua = input.userAgent || '';
  const platform = input.platform || '';

  if (uaPlatform) {
    if (uaPlatform.toLowerCase() === 'windows') {
      const major = parseMajorVersion(input.uaDataPlatformVersion);
      if (major !== null) {
        if (major >= 13) {
          return {
            label: 'Windows 11',
            status: 'pass',
            detail: `Verified via platform version ${input.uaDataPlatformVersion} (Windows 11).`,
            isWindows: true,
          };
        }
        if (major >= 1) {
          return {
            label: 'Windows 10',
            status: 'pass',
            detail: `Verified via platform version ${input.uaDataPlatformVersion} (Windows 10).`,
            isWindows: true,
          };
        }
        return {
          label: 'Legacy Windows (Windows 7 / 8 / 8.1)',
          status: 'fail',
          detail:
            'Windows 10 (64-bit) or Windows 11 is required. Older Windows releases are not supported.',
          isWindows: true,
        };
      }

      return {
        label: 'Windows (version masked by browser)',
        status: 'verify',
        detail:
          'Windows detected, but browser withheld the exact build version. Confirm Windows 10 (64-bit) or Windows 11 via winver.',
        isWindows: true,
      };
    }

    return {
      label: uaPlatform,
      status: 'fail',
      detail: `Detected ${uaPlatform}. Agentic Systems desktop installers run exclusively on Windows 10 (64-bit) or Windows 11.`,
      isWindows: false,
    };
  }

  // Fallback to User-Agent & navigator.platform
  if (/windows nt 10\.0/i.test(ua)) {
    return {
      label: 'Windows 10 / Windows 11',
      status: 'pass',
      detail:
        'Browser reports Windows NT 10.0 (used by both Windows 10 and Windows 11).',
      isWindows: true,
    };
  }

  if (/windows nt 6\.3/i.test(ua)) {
    return {
      label: 'Windows 8.1',
      status: 'fail',
      detail: 'Windows 10 (64-bit) or Windows 11 is required.',
      isWindows: true,
    };
  }

  if (/windows nt 6\.2/i.test(ua)) {
    return {
      label: 'Windows 8',
      status: 'fail',
      detail: 'Windows 10 (64-bit) or Windows 11 is required.',
      isWindows: true,
    };
  }

  if (/windows nt 6\.1/i.test(ua)) {
    return {
      label: 'Windows 7',
      status: 'fail',
      detail: 'Windows 10 (64-bit) or Windows 11 is required.',
      isWindows: true,
    };
  }

  if (/windows/i.test(ua) || /^win/i.test(platform)) {
    return {
      label: 'Windows (version unconfirmed)',
      status: 'verify',
      detail:
        'Verify that this machine runs Windows 10 (64-bit) or Windows 11 using winver.',
      isWindows: true,
    };
  }

  if (/android/i.test(ua)) {
    return {
      label: 'Android',
      status: 'fail',
      detail:
        'Mobile browsers cannot run the Windows desktop application. Visit from a Windows 10 or Windows 11 PC to install.',
      isWindows: false,
    };
  }

  if (/iphone|ipad|ipod/i.test(ua)) {
    return {
      label: 'iOS / iPadOS',
      status: 'fail',
      detail:
        'Agentic Systems requires a Windows 10 (64-bit) or Windows 11 desktop PC.',
      isWindows: false,
    };
  }

  if (/macintosh|mac os x/i.test(ua) || /mac/i.test(platform)) {
    return {
      label: 'macOS',
      status: 'fail',
      detail:
        'Detected macOS. Agentic Systems currently provides Windows 10 / 11 (x64) distributions only.',
      isWindows: false,
    };
  }

  if (/linux|x11/i.test(ua) || /linux/i.test(platform)) {
    return {
      label: 'Linux',
      status: 'fail',
      detail:
        'Detected Linux. Agentic Systems currently provides Windows 10 / 11 (x64) distributions only.',
      isWindows: false,
    };
  }

  return {
    label: 'Unknown operating system',
    status: 'verify',
    detail:
      'Browser did not disclose OS metadata. Confirm Windows 10 (64-bit) or Windows 11 before installing.',
    isWindows: false,
  };
}

export function evaluateSystemCompatibility(
  input: CompatibilitySignalInput,
): CompatibilityReport {
  const osResult = detectOperatingSystem(input);
  const archResult = detectArchitecture(input);

  const criteria: CompatibilityCriterion[] = [
    {
      id: 'os',
      label: 'Windows Version',
      required: 'Windows 10 (64-bit) or Windows 11',
      detected: osResult.label,
      status: osResult.status,
      detail: osResult.detail,
    },
    {
      id: 'architecture',
      label: 'OS Architecture',
      required: 'x64 (64-bit)',
      detected: archResult.label,
      status: archResult.status,
      detail: archResult.detail,
    },
  ];

  let overallStatus: CheckStatus = 'pass';
  if (osResult.status === 'fail' || archResult.status === 'fail') {
    overallStatus = 'fail';
  } else if (osResult.status === 'verify' || archResult.status === 'verify') {
    overallStatus = 'verify';
  }

  let verdictTitle = 'Compatible with Agentic Systems';
  let verdictSummary =
    'Your system meets both the Windows version and 64-bit x64 architecture requirements.';
  let recommendedAction =
    'Choose the Windows Installer for guided setup, or the Windows Portable build for standalone extraction.';

  if (overallStatus === 'verify') {
    verdictTitle = 'Manual Verification Recommended';
    verdictSummary =
      'One or more system signals were masked by your browser or use non-x64 architecture.';
    recommendedAction =
      'Confirm "Windows 10/11" and "64-bit operating system, x64-based processor" in Settings > System > About before running an installer.';
  } else if (overallStatus === 'fail') {
    if (!osResult.isWindows) {
      verdictTitle = 'Unsupported Operating System';
      verdictSummary = `Detected ${osResult.label}. Agentic Systems desktop releases require Windows 10 (64-bit) or Windows 11 on x64.`;
      recommendedAction =
        'You can still download or inspect release assets here to transfer them to a compatible Windows PC.';
    } else {
      verdictTitle = 'System Requirements Not Met';
      verdictSummary =
        'Your current Windows version or CPU architecture does not meet the minimum 64-bit Windows 10 / 11 requirement.';
      recommendedAction =
        'Upgrade to Windows 10 (64-bit) or Windows 11 on x64 hardware before installing.';
    }
  }

  return {
    overallStatus,
    verdictTitle,
    verdictSummary,
    recommendedAction,
    detectionSource: input.uaDataPlatform ? 'client-hints' : 'user-agent',
    detectedOs: osResult.label,
    detectedArchitecture: archResult.label,
    criteria,
  };
}

interface NavigatorUAData {
  platform?: string;
  getHighEntropyValues?: (
    hints: string[],
  ) => Promise<{
    platform?: string;
    platformVersion?: string;
    architecture?: string;
    bitness?: string;
  }>;
}

export async function inspectBrowserCompatibility(): Promise<CompatibilityReport> {
  if (typeof navigator === 'undefined') {
    return evaluateSystemCompatibility({ userAgent: '', platform: '' });
  }

  const nav = navigator as Navigator & {
    userAgentData?: NavigatorUAData;
    deviceMemory?: number;
  };

  const baseInput: CompatibilitySignalInput = {
    userAgent: nav.userAgent || '',
    platform: nav.platform || '',
    deviceMemoryGb:
      typeof nav.deviceMemory === 'number' ? nav.deviceMemory : undefined,
  };

  if (nav.userAgentData?.getHighEntropyValues) {
    try {
      const highEntropy = await nav.userAgentData.getHighEntropyValues([
        'platform',
        'platformVersion',
        'architecture',
        'bitness',
      ]);
      return evaluateSystemCompatibility({
        ...baseInput,
        uaDataPlatform: highEntropy.platform || nav.userAgentData.platform,
        uaDataPlatformVersion: highEntropy.platformVersion,
        uaDataArchitecture: highEntropy.architecture,
        uaDataBitness: highEntropy.bitness,
      });
    } catch {
      return evaluateSystemCompatibility({
        ...baseInput,
        uaDataPlatform: nav.userAgentData.platform,
      });
    }
  }

  if (nav.userAgentData?.platform) {
    baseInput.uaDataPlatform = nav.userAgentData.platform;
  }

  return evaluateSystemCompatibility(baseInput);
}
