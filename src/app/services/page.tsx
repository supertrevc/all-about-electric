import type { Metadata } from 'next';
import { ArrowRight, Phone } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { BUSINESS, SERVICES, SITE_URL } from '@/lib/constants';
import { BreadcrumbSchema } from '@/components/seo/StructuredData';

export const metadata: Metadata = {
  title: 'Electrical Services — Panel Upgrades, Smart Home, Repairs | Tucson AZ',
  description:
    'Residential & commercial electrical services in Oro Valley, Tucson & SaddleBrooke: panel upgrades, smart home automation, troubleshooting, new installs. Licensed master electrician.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: SITE_URL },
          { name: 'Services', url: `${SITE_URL}/services` },
        ]}
      />

      <section className="bg-gradient-to-b from-brand-50/60 to-white">
        <div className="container-prose pt-16 pb-12 sm:pt-24 sm:pb-16">
          <span className="eyebrow">Services</span>
          <h1 className="heading-hero mt-3 max-w-3xl">
            Residential &amp; commercial electrical work for Northwest Tucson
          </h1>
          <p className="lead mt-6 max-w-2xl">
            From a flickering outlet to a full panel upgrade, we handle the kind of work that
            keeps homes and small businesses running. Every job led by a Master Electrician,
            every quote honored.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-prose">
          <nav aria-label="Service quick links" className="mb-12">
            <ul className="flex flex-wrap gap-2">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <a
                    href={`#${s.slug}`}
                    className="inline-block rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-brand hover:bg-brand-50 hover:text-brand transition-colors"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-16 sm:space-y-20">
            {SERVICES.map((s, i) => {
              const Icon = s.icon;
              const reversed = i % 2 === 1;
              return (
                <Reveal as="article" key={s.slug}>
                  <div
                    id={s.slug}
                    className="scroll-mt-24 grid gap-10 lg:grid-cols-12 lg:gap-16 items-center"
                  >
                    <div
                      className={`lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}
                    >
                      <div
                        className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-brand text-white"
                        aria-hidden="true"
                      >
                        <Icon className="h-7 w-7" strokeWidth={2} />
                      </div>
                      <h2 className="heading-h3 mt-5">{s.title}</h2>
                      <p className="mt-4 text-lg leading-relaxed text-ink-body">
                        {s.long}
                      </p>
                      <div className="mt-7 flex flex-col sm:flex-row gap-3">
                        <ButtonLink href="/contact" variant="primary" size="md">
                          Request Quote
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </ButtonLink>
                        <ButtonLink
                          href={BUSINESS.phoneHref}
                          variant="ghost"
                          size="md"
                        >
                          <Phone className="h-4 w-4" aria-hidden="true" />
                          Call {BUSINESS.phone}
                        </ButtonLink>
                      </div>
                    </div>

                    <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}>
                      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-brand to-brand-700 shadow-lift">
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 opacity-30"
                          style={{
                            backgroundImage:
                              'radial-gradient(rgba(255,255,255,0.4) 1.5px, transparent 1.5px)',
                            backgroundSize: '20px 20px',
                          }}
                        />
                        <div
                          aria-hidden="true"
                          className="absolute -bottom-10 -right-10 h-60 w-60 rounded-full bg-accent/20 blur-3xl"
                        />
                        <div className="relative h-full flex items-center justify-center p-10">
                          <Icon
                            className="h-32 w-32 text-white/80"
                            aria-hidden="true"
                            strokeWidth={1.25}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section bg-ink-soft border-t border-ink/5">
        <div className="container-prose">
          <div className="rounded-3xl bg-ink text-white p-10 sm:p-14 shadow-lift">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  Don&apos;t see your job listed?
                </h2>
                <p className="mt-3 text-white/75 text-lg max-w-xl">
                  If it involves wires, breakers, or outlets, we probably handle it. Give us a
                  call and describe what&apos;s going on.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                <ButtonLink href={BUSINESS.phoneHref} variant="accent" size="lg">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  {BUSINESS.phone}
                </ButtonLink>
                <ButtonLink href="/contact" variant="outline-light" size="lg">
                  Request Quote
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
