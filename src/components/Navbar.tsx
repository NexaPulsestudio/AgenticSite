import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Wordmark } from './Wordmark';
import { buildHashHref, type PageId } from '../utils/router';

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
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0b0b0d]/85 backdrop-blur-md shadow-[inset_0_-1px_0_rgba(255,255,255,0.04)]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#/"
          aria-label="Agentic Systems Home"
          className="inline-flex items-center whitespace-nowrap shrink-0 py-1 focus-visible:outline-2"
        >
          <Wordmark size="md" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {PRIMARY_LINKS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={buildHashHref(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#f4f4f5]'
                    : 'text-[#a1a1aa] hover:text-[#f4f4f5]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-[1px] bg-[#f4f4f5]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={buildHashHref('download')}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#f4f4f5] px-4 py-2 text-sm font-medium text-[#0d0d0e] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-white"
          >
            Download
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={
              mobileMenuOpen
                ? 'Close navigation menu'
                : 'Open navigation menu'
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#2c2c31] bg-[#141416] text-[#f4f4f5] transition-colors duration-150 hover:bg-[#1c1c1f] lg:hidden"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[#252529] bg-[#111113] px-4 py-4 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {PRIMARY_LINKS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={buildHashHref(item.id)}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between rounded-md px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#1d1d21] text-[#f4f4f5]'
                      : 'text-[#b4b4bc] hover:bg-[#18181b] hover:text-[#f4f4f5]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs text-[#7c7c85]">Active</span>
                  )}
                </a>
              );
            })}

            <div className="my-2 border-t border-[#252529]" />

            <a
              href={buildHashHref('faq')}
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-[44px] items-center rounded-md px-3 py-2 text-sm font-medium text-[#b4b4bc] hover:bg-[#18181b] hover:text-[#f4f4f5]"
            >
              FAQ
            </a>
            <a
              href={buildHashHref('community')}
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-[44px] items-center rounded-md px-3 py-2 text-sm font-medium text-[#b4b4bc] hover:bg-[#18181b] hover:text-[#f4f4f5]"
            >
              Community
            </a>

            <div className="pt-3">
              <a
                href={buildHashHref('download')}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#f4f4f5] px-4 py-2.5 text-sm font-medium text-[#0d0d0e] hover:bg-white"
              >
                Download for Windows
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
