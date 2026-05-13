import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/ui/Reveal';
import { SERVICES } from '@/lib/constants';

export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="section bg-white">
      <div className="container-prose">
        <div className="max-w-2xl">
          <span className="eyebrow">What we do</span>
          <h2 id="services-heading" className="heading-h2 mt-3">
            Full-service electrical work, done right the first time
          </h2>
          <p className="lead mt-4">
            From a single flickering outlet to a 200-amp panel upgrade, we handle the residential
            and commercial electrical work Tucson and Oro Valley homes and businesses rely on.
          </p>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal as="li" key={s.slug} delay={i * 0.05}>
                <Link
                  href={`/services#${s.slug}`}
                  className="group block h-full focus-visible:outline-none"
                  aria-label={`Learn more about ${s.title}`}
                >
                  <Card className="h-full flex flex-col group-focus-visible:ring-2 group-focus-visible:ring-brand">
                    <div
                      aria-hidden="true"
                      className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-brand-50 text-brand group-hover:bg-brand group-hover:text-white transition-colors"
                    >
                      <Icon className="h-6 w-6" strokeWidth={2} />
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-ink leading-snug">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-ink-body leading-relaxed">{s.short}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                      Learn more
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Card>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
