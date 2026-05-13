import type { Metadata } from 'next';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { ContactForm } from '@/components/sections/ContactForm';
import { BUSINESS, SERVICE_AREAS, SITE_URL } from '@/lib/constants';
import { BreadcrumbSchema } from '@/components/seo/StructuredData';

export const metadata: Metadata = {
  title: 'Contact Us — Get a Free Electrical Quote in Tucson AZ',
  description:
    'Request a free quote from All About Electric — licensed master electricians in Oro Valley, Tucson & SaddleBrooke. Call (520) 591-5446 or fill out our form for a 24-hour response.',
  alternates: { canonical: '/contact' },
};

const MAP_SRC =
  'https://www.google.com/maps?q=Oro+Valley,+AZ&t=&z=10&ie=UTF8&iwloc=&output=embed';

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: SITE_URL },
          { name: 'Contact', url: `${SITE_URL}/contact` },
        ]}
      />

      <section className="bg-gradient-to-b from-brand-50/60 to-white">
        <div className="container-prose pt-16 pb-10 sm:pt-24 sm:pb-14">
          <span className="eyebrow">Contact</span>
          <h1 className="heading-hero mt-3 max-w-3xl">
            Get a quote — usually within 24 hours
          </h1>
          <p className="lead mt-6 max-w-2xl">
            Send us a few details and we&apos;ll call you back with next steps. For urgent service
            calls, the fastest path is to dial us directly.
          </p>
        </div>
      </section>

      <section className="bg-white pb-20">
        <div className="container-prose grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-ink/10 bg-ink-soft p-7 shadow-card">
              <h2 className="text-lg font-bold text-ink">Talk to us directly</h2>
              <ul className="mt-5 space-y-4 text-sm">
                <li>
                  <a
                    href={BUSINESS.phoneHref}
                    className="group flex items-center gap-3 rounded-lg bg-white border border-ink/10 px-4 py-3 hover:border-brand hover:shadow-card transition-all"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand text-white shrink-0">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-xs uppercase tracking-wider text-ink-muted font-semibold">
                        Call
                      </span>
                      <span className="text-base font-bold text-ink group-hover:text-brand">
                        {BUSINESS.phone}
                      </span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS.emailHref}
                    className="group flex items-center gap-3 rounded-lg bg-white border border-ink/10 px-4 py-3 hover:border-brand hover:shadow-card transition-all"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand text-white shrink-0">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="flex flex-col min-w-0">
                      <span className="text-xs uppercase tracking-wider text-ink-muted font-semibold">
                        Email
                      </span>
                      <span className="text-sm font-semibold text-ink group-hover:text-brand truncate">
                        {BUSINESS.email}
                      </span>
                    </span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-ink/10 bg-white p-7 shadow-card">
              <h2 className="text-lg font-bold text-ink flex items-center gap-2">
                <Clock className="h-5 w-5 text-brand" aria-hidden="true" />
                Hours
              </h2>
              <ul className="mt-4 space-y-2 text-sm">
                {BUSINESS.hours.display.map((h) => (
                  <li
                    key={h.day}
                    className="flex justify-between gap-3 border-b border-ink/5 pb-2 last:border-0 last:pb-0"
                  >
                    <span className="text-ink-body">{h.day}</span>
                    <span className="font-semibold text-ink">{h.hours}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-ink/10 bg-white p-7 shadow-card">
              <h2 className="text-lg font-bold text-ink flex items-center gap-2">
                <MapPin className="h-5 w-5 text-brand" aria-hidden="true" />
                Service area
              </h2>
              <ul className="mt-4 space-y-2 text-sm">
                {SERVICE_AREAS.map((a) => (
                  <li key={a.city} className="text-ink-body">
                    <span className="font-semibold text-ink">{a.city}</span>
                    {a.zips.length > 0 && (
                      <span className="text-ink-muted"> · {a.zips.join(', ')}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <div className="container-prose mt-16">
          <div className="overflow-hidden rounded-2xl border border-ink/10 shadow-card bg-ink-soft">
            <iframe
              src={MAP_SRC}
              title="Service area map — Oro Valley, Tucson & SaddleBrooke, Arizona"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-80 sm:h-96 border-0"
              aria-label="Map showing the Oro Valley, Tucson and SaddleBrooke service area"
            />
          </div>
        </div>
      </section>
    </>
  );
}
