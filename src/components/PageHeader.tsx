import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  description?: string;
  children?: ReactNode;
}

/** Shared header for interior pages: oversized title left, supporting copy right. */
export function PageHeader({ title, description, children }: PageHeaderProps) {
  return (
    <section className="border-b border-white/[0.08]">
      <div className="mx-auto max-w-[1400px] px-5 pb-16 pt-20 sm:px-8 lg:px-12 lg:pb-24 lg:pt-28">
        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <h1 className="display-lg max-w-4xl text-[#f4f4f5] lg:col-span-8">{title}</h1>
          {(description || children) && (
            <div className="space-y-6 lg:col-span-4">
              {description && (
                <p className="text-lg leading-relaxed text-[#b4b4bc]">{description}</p>
              )}
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
