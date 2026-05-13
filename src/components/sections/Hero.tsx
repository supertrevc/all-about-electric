import { Phone, ArrowRight, ShieldCheck, Star } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { BUSINESS } from '@/lib/constants';

export function Hero() {
  return (
    <section
      aria-label="Hero"
      className="relative isolate overflow-hidden bg-gradient-to-b from-brand-50/70 via-white to-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(30,58,138,0.15) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage: 'radial-gradient(ellipse at top, black 30%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse at top, black 30%, transparent 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 -z-10 h-[480px] w-[480px] rounded-full bg-brand/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 -z-10 h-[420px] w-[420px] rounded-full bg-accent/10 blur-3xl"
      />

      <div className="container-prose pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white/80 backdrop-blur px-3 py-1.5 text-xs font-semibold text-brand shadow-card">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Licensed AZ Master Electrician · 17+ Years
          </div>

          <h1 className="heading-hero mt-5">
            Tucson&apos;s Trusted{' '}
            <span className="text-brand">Master Electricians</span>{' '}
            for 17+ Years
          </h1>

          <p className="lead mt-6 max-w-2xl">
            Licensed, top-rated electrical service for Oro Valley, Tucson, and SaddleBrooke homes
            and businesses. We answer the phone, show up on time, and get it done right.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:items-center">
            <ButtonLink href="/contact" size="lg" variant="primary">
              Request a Quote
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={BUSINESS.phoneHref} size="lg" variant="secondary">
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call {BUSINESS.phone}
            </ButtonLink>
          </div>

          <div className="mt-8 flex items-center gap-2.5 text-sm text-ink-muted">
            <div className="flex" aria-label="5 star rating">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-4 w-4 fill-accent text-accent" aria-hidden="true" />
              ))}
            </div>
            <span>BuildZoom 98 · Top 16% of AZ contractors</span>
          </div>
        </div>
      </div>

      <TrustBar />
    </section>
  );
}

function TrustBar() {
  const items = [
    '17+ years experience',
    'BuildZoom score 98',
    'Top 16% of AZ contractors',
    'Licensed & insured',
  ];
  return (
    <div className="border-y border-ink/10 bg-white/60 backdrop-blur">
      <div className="container-prose py-5">
        <ul className="grid grid-cols-2 gap-y-3 gap-x-6 sm:flex sm:flex-wrap sm:justify-between sm:gap-6">
          {items.map((t) => (
            <li
              key={t}
              className="flex items-center gap-2 text-sm font-semibold text-ink"
            >
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
              />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
