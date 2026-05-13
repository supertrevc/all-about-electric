import { Phone, ArrowRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { BUSINESS } from '@/lib/constants';

export function FinalCTA() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-ink text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 30%, rgba(245,158,11,0.25), transparent 45%), radial-gradient(circle at 80% 70%, rgba(30,58,138,0.45), transparent 50%)',
        }}
      />
      <div className="container-prose section relative">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            Same-day response · Mon–Fri
          </span>
          <h2 id="cta-heading" className="mt-5 font-extrabold tracking-tight text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.05]">
            Need an electrician today?
          </h2>
          <p className="mt-5 text-lg text-white/75 max-w-xl">
            Call now and talk to Michael directly. No phone tree, no callback game — just a
            straight answer about what it&apos;ll take to fix your problem.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-3 sm:items-center">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-lg font-bold text-ink shadow-lift hover:bg-accent-300 transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              <Phone className="h-6 w-6" aria-hidden="true" strokeWidth={2.5} />
              {BUSINESS.phone}
            </a>
            <ButtonLink href="/contact" variant="outline-light" size="lg">
              Request quote online
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
