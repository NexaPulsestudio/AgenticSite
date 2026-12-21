export interface CommunityLinkConfig {
  id: string;
  title: string;
  description: string;
  href: string;
  status: 'active' | 'configured' | 'pending';
  actionLabel: string;
}

export const SITE_CONFIG = {
  productName: 'Agentic Systems',
  wordmarkPrimary: 'AGENTIC',
  wordmarkSecondary: 'Systems',
  websiteUrl: 'https://nexapulsestudio.github.io/Agentic-website/',
  repositories: {
    appOwner: 'nexapulsestudio',
    appRepo: 'Agentic-dashboard',
    appUrl: 'https://github.com/nexapulsestudio/Agentic-dashboard',
    appReleasesPageUrl:
      'https://github.com/nexapulsestudio/Agentic-dashboard/releases',
    appReleasesApiUrl:
      'https://api.github.com/repos/nexapulsestudio/Agentic-dashboard/releases',
    websiteOwner: 'nexapulsestudio',
    websiteRepo: 'Agentic-website',
    websiteUrl: 'https://github.com/nexapulsestudio/Agentic-website',
  },
  windowsSupport: {
    osRequirement: 'Windows 10 (64-bit) or Windows 11',
    architecture: 'x64 (64-bit)',
    minimumRam: '8 GB RAM (16 GB recommended for multi-agent projects)',
    storage: '2 GB free disk space for application and local project caches',
    network: 'Internet connection required when using cloud AI model providers',
  },
  communityLinks: [
    {
      id: 'github-repo',
      title: 'Application Repository',
      description:
        'Follow source updates, release milestones, and technical documentation for the Agentic Systems desktop application.',
      href: 'https://github.com/nexapulsestudio/Agentic-dashboard',
      status: 'configured',
      actionLabel: 'Open Repository',
    },
    {
      id: 'bug-reports',
      title: 'Bug Reports',
      description:
        'Report unexpected behaviour, installer issues, or tool execution errors through the issue tracker.',
      href: 'https://github.com/nexapulsestudio/Agentic-dashboard/issues/new?labels=bug',
      status: 'pending',
      actionLabel: 'Report an Issue',
    },
    {
      id: 'feature-requests',
      title: 'Feature Requests',
      description:
        'Propose new capabilities, workflow improvements, or supported development tools for future releases.',
      href: 'https://github.com/nexapulsestudio/Agentic-dashboard/issues/new?labels=enhancement',
      status: 'pending',
      actionLabel: 'Submit a Proposal',
    },
    {
      id: 'discussions',
      title: 'Community Discussions',
      description:
        'Ask setup questions, share reusable skills, and exchange workflow patterns with other Agentic Systems users.',
      href: 'https://github.com/nexapulsestudio/Agentic-dashboard/discussions',
      status: 'pending',
      actionLabel: 'View Discussions',
    },
    {
      id: 'contributing',
      title: 'Contribution Guidelines',
      description:
        'Review code standards, skill authoring conventions, and pull request requirements before contributing.',
      href: 'https://github.com/nexapulsestudio/Agentic-dashboard/blob/main/CONTRIBUTING.md',
      status: 'pending',
      actionLabel: 'Read Guidelines',
    },
    {
      id: 'website-repo',
      title: 'Website Repository',
      description:
        'Public source repository for this documentation and customer website, deployed via GitHub Pages.',
      href: 'https://github.com/nexapulsestudio/Agentic-website',
      status: 'configured',
      actionLabel: 'View Website Source',
    },
  ] satisfies CommunityLinkConfig[],
} as const;

export function resolvePublicAsset(relativePath: string): string {
  const clean = relativePath.replace(/^\/+/, '');
  const base =
    typeof import.meta !== 'undefined' &&
    import.meta.env &&
    typeof import.meta.env.BASE_URL === 'string'
      ? import.meta.env.BASE_URL
      : '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${clean}`;
}
