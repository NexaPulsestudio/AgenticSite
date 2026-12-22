import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Wordmark } from './Wordmark';
import { buildPathHref, type PageId } from '../utils/router';

interface NavbarProps {
  currentPage: PageId;
}

const PRIMARY_LINKS: Array<{ id: PageId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'features', label: 'Features' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'docs', label: 'Documentation' },
  { id: 'download', label: 'Download' },
  { id: 'releases', label: 'Releases' },
];

export function Navbar({ currentPage }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPage]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-4 z-40 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl rounded-2xl border border-white/[0.1] bg-[#0d0d0e]/92 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl">
        <div className="flex h-16 items-center justify-between gap-6 pl-5 pr-3">
          <a
            href={buildPathHref('home')}
            aria-label="Agentic Systems Home"
            className="inline-flex shrink-0 items-center whitespace-nowrap py-1"
          >
            <Wordmark size="md" />
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {PRIMARY_LINKS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={buildPathHref(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-white/[0.08] text-[#f4f4f5]'
                      : 'text-[#a1a1aa] hover:bg-white/[0.04] hover:text-[#f4f4f5]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={buildPathHref('download')}
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#f4f4f5] px-4 py-2.5 text-sm font-medium text-[#0d0d0e] transition-colors duration-150 hover:bg-white sm:inline-flex"
            >
              Download
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1] text-[#f4f4f5] transition-colors duration-150 hover:bg-white/[0.06] lg:hidden"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            className="border-t border-white/[0.08] p-3 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {[...PRIMARY_LINKS, { id: 'faq' as PageId, label: 'FAQ' }].map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <a
                    key={item.id}
                    href={buildPathHref(item.id)}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[48px] items-center rounded-xl px-4 py-2 text-base font-medium transition-colors duration-150 ${
                      isActive
                        ? 'bg-white/[0.08] text-[#f4f4f5]'
                        : 'text-[#b4b4bc] hover:bg-white/[0.04] hover:text-[#f4f4f5]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href={buildPathHref('download')}
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 flex min-h-[48px] items-center justify-center rounded-xl bg-[#f4f4f5] px-4 py-2.5 text-base font-medium text-[#0d0d0e] hover:bg-white"
              >
                Check release status
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
