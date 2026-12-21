import { buildPathHref } from '../utils/router';
import { Wordmark } from './Wordmark';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#0d0d0e]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-6">
            <a href={buildPathHref('home')} className="inline-block"><Wordmark size="sm" /></a>
            <p className="max-w-md text-sm leading-relaxed text-[#a1a1aa]">
              A Windows desktop workspace for directing coordinated AI agents
              through software development tasks, with project tools,
              multimodal inspection, and configurable execution permissions.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:col-span-6">
            <div className="space-y-3">
              <h2 className="text-xs font-semibold tracking-wider text-[#f4f4f5]">Product</h2>
              <ul className="space-y-2.5 text-sm text-[#a1a1aa]">
                <li><a href={buildPathHref('features')} className="transition-colors hover:text-[#f4f4f5]">Features</a></li>
                <li><a href={buildPathHref('how-it-works')} className="transition-colors hover:text-[#f4f4f5]">How It Works</a></li>
                <li><a href={buildPathHref('download')} className="transition-colors hover:text-[#f4f4f5]">Download status</a></li>
                <li><a href={buildPathHref('releases')} className="transition-colors hover:text-[#f4f4f5]">Releases</a></li>
              </ul>
            </div>
            <div className="space-y-3">
              <h2 className="text-xs font-semibold tracking-wider text-[#f4f4f5]">Resources</h2>
              <ul className="space-y-2.5 text-sm text-[#a1a1aa]">
                <li><a href={buildPathHref('docs')} className="transition-colors hover:text-[#f4f4f5]">Documentation</a></li>
                <li><a href={buildPathHref('faq')} className="transition-colors hover:text-[#f4f4f5]">FAQ</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-[#252529] pt-5 text-xs text-[#7c7c85] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} NexaPulse. All rights reserved.</p>
          <p>Designed for Windows 10 / 11 (64-bit, x64).</p>
        </div>
      </div>
    </footer>
  );
}

