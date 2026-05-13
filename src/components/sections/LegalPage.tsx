import type { ReactNode } from 'react';

type LegalPageProps = {
  title: string;
  updated: string;
  children: ReactNode;
};

export function LegalPage({ title, updated, children }: LegalPageProps) {
  return (
    <article className="bg-white">
      <header className="bg-gradient-to-b from-brand-50/60 to-white">
        <div className="container-prose pt-16 pb-10 sm:pt-20 sm:pb-12">
          <span className="eyebrow">Legal</span>
          <h1 className="heading-hero mt-3">{title}</h1>
          <p className="mt-4 text-sm text-ink-muted">Last updated: {updated}</p>
        </div>
      </header>
      <div className="container-prose py-12 sm:py-16">
        <div className="max-w-prose prose-legal space-y-6 text-ink-body leading-relaxed">
          {children}
        </div>
      </div>
    </article>
  );
}
