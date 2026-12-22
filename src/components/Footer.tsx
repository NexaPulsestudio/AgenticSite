import { buildPathHref } from '../utils/router';
import { Wordmark } from './Wordmark';

const COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Features', page: 'features' as const },
      { label: 'How It Works', page: 'how-it-works' as const },
      { label: 'Download status', page: 'download' as const },
      { label: 'Releases', page: 'releases' as const },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', page: 'docs' as const },
      { label: 'FAQ', page: 'faq' as const },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative z-10 mt-8 overflow-hidden border-t border-white/[0.08]">
      <div className="mx-auto max-w-[1400px] px-5 pt-16 sm:px-8 lg:px-12 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <a href={buildPathHref('home')} className="inline-block">
              <Wordmark size="md" />
            </a>
            <p className="max-w-md text-lg leading-relaxed text-[#a1a1aa]">
              A Windows desktop workspace for directing coordinated AI agents through software
              development tasks, with project tools, multimodal inspection, and configurable
              execution permissions.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 lg:col-span-5 lg:col-start-8">
            {COLUMNS.map((column) => (
              <div key={column.title} className="space-y-5">
                <h2 className="text-sm text-[#7c7c85]">{column.title}</h2>
                <ul className="space-y-3.5 text-base text-[#d4d4d8]">
                  {column.links.map((link) => (
                    <li key={link.page}>
                      <a
                        href={buildPathHref(link.page)}
                        className="transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-white/[0.08] pt-6 text-sm text-[#7c7c85] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} NexaPulse. All rights reserved.</p>
          <p>Designed for Windows 10 / 11 (64-bit, x64).</p>
        </div>
      </div>

      <div aria-hidden="true" className="footer-wordmark mt-6 px-2 pb-4 text-center sm:mt-10">
        AGENTIC
      </div>
    </footer>
  );
}
