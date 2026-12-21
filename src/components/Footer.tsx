import { SITE_CONFIG } from '../config/site';
import { buildHashHref } from '../utils/router';
import { Wordmark } from './Wordmark';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-black/35">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <a href="#/" className="inline-block">
              <Wordmark size="sm" />
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-[#a1a1aa]">
              Autonomous AI software development platform for Windows. Plan,
              build, test, debug, and review software projects with coordinated
              agents inside a shared execution environment.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div className="space-y-3">
              <h2 className="text-xs font-semibold tracking-wider text-[#f4f4f5]">
                Platform
              </h2>
              <ul className="space-y-2.5 text-sm text-[#a1a1aa]">
                <li>
                  <a
                    href={buildHashHref('home')}
                    className="hover:text-[#f4f4f5] transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href={buildHashHref('features')}
                    className="hover:text-[#f4f4f5] transition-colors"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href={buildHashHref('how-it-works')}
                    className="hover:text-[#f4f4f5] transition-colors"
                  >
                    How It Works
                  </a>
                </li>
                <li>
                  <a
                    href={buildHashHref('download')}
                    className="hover:text-[#f4f4f5] transition-colors"
                  >
                    Download for Windows
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-xs font-semibold tracking-wider text-[#f4f4f5]">
                Resources
              </h2>
              <ul className="space-y-2.5 text-sm text-[#a1a1aa]">
                <li>
                  <a
                    href={buildHashHref('docs')}
                    className="hover:text-[#f4f4f5] transition-colors"
                  >
                    Documentation
                  </a>
                </li>
                <li>
                  <a
                    href={buildHashHref('releases')}
                    className="hover:text-[#f4f4f5] transition-colors"
                  >
                    Releases
                  </a>
                </li>
                <li>
                  <a
                    href={buildHashHref('faq')}
                    className="hover:text-[#f4f4f5] transition-colors"
                  >
                    FAQ
                  </a>
                </li>
                <li>
                  <a
                    href={buildHashHref('community')}
                    className="hover:text-[#f4f4f5] transition-colors"
                  >
                    Community
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-xs font-semibold tracking-wider text-[#f4f4f5]">
                Repositories
              </h2>
              <ul className="space-y-2.5 text-sm text-[#a1a1aa]">
                <li>
                  <a
                    href={SITE_CONFIG.repositories.appUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#f4f4f5] transition-colors"
                  >
                    Application Source
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.repositories.appReleasesPageUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#f4f4f5] transition-colors"
                  >
                    GitHub Releases
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.repositories.websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#f4f4f5] transition-colors"
                  >
                    Website Repository
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#252529] pt-6 text-xs text-[#7c7c85] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} NexaPulse. All rights reserved.</p>
          <p>Windows 10 / 11 (64-bit) · Installer and Portable distributions</p>
        </div>
      </div>
    </footer>
  );
}
