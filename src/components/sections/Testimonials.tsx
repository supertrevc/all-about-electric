import { Quote, Star } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { TESTIMONIALS } from '@/lib/constants';

export function Testimonials() {
  const [primary, ...rest] = TESTIMONIALS;
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="section bg-ink-soft border-y border-ink/5"
    >
      <div className="container-prose">
        <div className="max-w-2xl mx-auto text-center">
          <span className="eyebrow justify-center">What customers say</span>
          <h2 id="testimonials-heading" className="heading-h2 mt-3">
            Reviews from real Oro Valley &amp; SaddleBrooke neighbors
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3 items-start">
          <Reveal className="lg:col-span-3 lg:row-start-1">
            <figure className="relative overflow-hidden rounded-2xl bg-white border border-ink/10 shadow-card p-8 sm:p-12">
              <Quote
                className="absolute -top-2 -right-2 h-32 w-32 text-brand-50 -rotate-12"
                aria-hidden="true"
                strokeWidth={1.5}
              />
              <div className="relative">
                <div className="flex" aria-label="5 star rating">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-accent text-accent"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="mt-6 text-xl sm:text-2xl leading-relaxed text-ink font-medium">
                  &ldquo;{primary.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white text-sm font-bold">
                    {primary.author.charAt(0)}
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{primary.author}</p>
                    <p className="text-sm text-ink-muted">{primary.location}</p>
                  </div>
                </figcaption>
              </div>
            </figure>
          </Reveal>

          {rest.map((t, i) => (
            <Reveal key={t.author + i} delay={0.05 * (i + 1)} className="lg:col-span-1 lg:row-start-2 first:lg:col-start-1">
              <figure className="h-full rounded-2xl bg-white border border-ink/10 shadow-card p-7">
                <div className="flex" aria-label="5 star rating">
                  {[0, 1, 2, 3, 4].map((j) => (
                    <Star key={j} className="h-4 w-4 fill-accent text-accent" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-4 text-ink leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 text-sm">
                  <p className="font-semibold text-ink">{t.author}</p>
                  <p className="text-ink-muted">{t.location}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
