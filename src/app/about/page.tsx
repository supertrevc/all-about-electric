import type { Metadata } from 'next';
import {
  Award,
  ShieldCheck,
  Wrench,
  Phone,
  Hammer,
  Lightbulb,
  Handshake,
  TriangleAlert,
} from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { BUSINESS, SITE_URL } from '@/lib/constants';
import { BreadcrumbSchema } from '@/components/seo/StructuredData';

export const metadata: Metadata = {
  title: 'About Michael Powelson — Master Electrician in Tucson, AZ',
  description:
    'Family-owned electrical contractor led by Master Electrician Michael Powelson. 17+ years serving Oro Valley, Tucson & SaddleBrooke. Licensed, insured, BuildZoom 98.',
  alternates: { canonical: '/about' },
};

const values = [
  {
    title: 'Quality Workmanship',
    body: 'Every termination, every junction, every panel — done to code and done to last. No shortcuts hidden behind drywall.',
    icon: Hammer,
  },
  {
    title: 'Honest Pricing',
    body: 'The number we give you on the phone matches the invoice. No fine print, no "while we were in there" upcharges.',
    icon: Handshake,
  },
  {
    title: 'Reliable Communication',
    body: 'We pick up the phone, return calls the same day, and tell you what we found in plain English — not contractor-speak.',
    icon: Lightbulb,
  },
  {
    title: 'Safety First',
    body: 'Electrical work is forgiving of nothing. We follow Arizona code to the letter and pull permits when required, every time.',
    icon: TriangleAlert,
  },
];

const credentials = [
  {
    label: 'Master Electrician',
    value: `${BUSINESS.credentials.years} years`,
    icon: Award,
  },
  { label: 'BuildZoom Score', value: BUSINESS.credentials.buildZoom, icon: ShieldCheck },
  {
    label: 'Top ranking of AZ contractors',
    value: `Top ${BUSINESS.credentials.rankingTop}`,
    icon: Wrench,
  },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: SITE_URL },
          { name: 'About', url: `${SITE_URL}/about` },
        ]}
      />

      <section className="bg-gradient-to-b from-brand-50/60 to-white">
        <div className="container-prose pt-16 pb-12 sm:pt-24 sm:pb-16">
          <span className="eyebrow">About us</span>
          <h1 className="heading-hero mt-3 max-w-3xl">
            A family-owned electrical contractor built on doing the job right.
          </h1>
          <p className="lead mt-6 max-w-2xl">
            Master Electrician {BUSINESS.owner} has spent {BUSINESS.credentials.years} years wiring
            Northwest Tucson — and his reputation is built one neighbor at a time.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-prose grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          <Reveal className="lg:col-span-7">
            <h2 className="heading-h2">Our story</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink-body max-w-prose">
              <p>
                {BUSINESS.shortName} started the way most good trade businesses start: one
                customer at a time, one job done right, one referral leading to the next. Michael
                Powelson learned the trade the long way — apprentice up to journeyman, journeyman
                up to master — and he&apos;s spent {BUSINESS.credentials.years} years building a
                business around the kind of service he&apos;d want as a homeowner.
              </p>
              <p>
                Most of our work comes from Oro Valley, Tucson, and SaddleBrooke neighborhoods
                where people have been burned by contractors who quoted one price and charged
                another, or didn&apos;t show up at all. We&apos;re the boring opposite: we answer the
                phone, we show up when we said we would, and the invoice matches the estimate.
              </p>
              <p>
                That&apos;s it. That&apos;s the whole pitch. The work we&apos;re proudest of is the kind
                no one ever sees — clean panel installs, tight terminations, code-compliant
                wiring you can trust for the next 30 years.
              </p>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.1}>
            <div className="rounded-2xl border border-ink/10 bg-ink-soft p-8 shadow-card">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-brand">
                Credentials
              </h3>
              <ul className="mt-5 space-y-5">
                {credentials.map((c) => {
                  const Icon = c.icon;
                  return (
                    <li key={c.label} className="flex items-start gap-4">
                      <span
                        className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand text-white shrink-0"
                        aria-hidden="true"
                      >
                        <Icon className="h-5 w-5" strokeWidth={2.2} />
                      </span>
                      <div>
                        <div className="text-xl font-bold text-ink leading-tight">
                          {c.value}
                        </div>
                        <div className="text-sm text-ink-muted">{c.label}</div>
                      </div>
                    </li>
                  );
                })}
                <li className="flex items-start gap-4">
                  <span
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-accent text-ink shrink-0"
                    aria-hidden="true"
                  >
                    <ShieldCheck className="h-5 w-5" strokeWidth={2.2} />
                  </span>
                  <div>
                    <div className="text-base font-bold text-ink leading-snug">
                      {BUSINESS.license}
                    </div>
                    <div className="text-sm text-ink-muted">Fully insured</div>
                  </div>
                </li>
              </ul>

              <p className="mt-6 pt-6 border-t border-ink/10 text-sm text-ink-muted">
                Ranking based on BuildZoom analysis of {BUSINESS.credentials.totalAZContractors}{' '}
                licensed Arizona contractors.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-ink-soft border-y border-ink/5">
        <div className="container-prose">
          <div className="max-w-2xl">
            <span className="eyebrow">What we believe</span>
            <h2 className="heading-h2 mt-3">Four things we don&apos;t compromise on</h2>
          </div>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal as="li" key={v.title} delay={i * 0.05}>
                  <div className="h-full rounded-xl border border-ink/10 bg-white p-7 shadow-card hover:shadow-lift hover:border-brand/30 transition-all">
                    <div
                      className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-brand-50 text-brand"
                      aria-hidden="true"
                    >
                      <Icon className="h-6 w-6" strokeWidth={2} />
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-ink">{v.title}</h3>
                    <p className="mt-2 text-ink-body leading-relaxed">{v.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-prose">
          <div className="rounded-3xl bg-brand text-white p-10 sm:p-14 shadow-lift">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  Ready to talk about your project?
                </h2>
                <p className="mt-3 text-white/80 text-lg max-w-xl">
                  Tell us what you&apos;re working on. We&apos;ll give you a straight answer, a fair
                  price, and a real start date.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-stretch">
                <ButtonLink href="/contact" variant="accent" size="lg">
                  Request a Quote
                </ButtonLink>
                <ButtonLink href={BUSINESS.phoneHref} variant="outline-light" size="lg">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  {BUSINESS.phone}
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
