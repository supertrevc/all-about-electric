import Link from 'next/link';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { BUSINESS, NAV_LINKS, SERVICE_AREAS, SERVICES } from '@/lib/constants';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-prose py-16 lg:py-20">
        <div className="grid gap-12 lg:gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="dark" />
            <p className="mt-5 text-sm leading-relaxed text-white/70 max-w-sm">
              Family-owned, licensed master electricians serving Oro Valley, Tucson, and SaddleBrooke
              for {BUSINESS.credentials.years} years. We answer the phone and do the job right.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2 text-white hover:text-accent transition-colors"
                >
                  <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                  {BUSINESS.phone}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.emailHref}
                  className="inline-flex items-center gap-2 text-white hover:text-accent transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-accent shrink-0" aria-hidden="true" />
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-start gap-2 text-white/80">
                <MapPin className="h-4 w-4 mt-0.5 text-accent shrink-0" aria-hidden="true" />
                <address className="not-italic">{BUSINESS.address.full}</address>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white/90 mb-4">
              Company
            </h2>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white/90 mb-4">
              Services
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white/90 mb-4">
              Service Areas
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SERVICE_AREAS.map((a) => (
                <li key={a.city} className="text-white/70">
                  <span className="text-white">{a.city}</span>
                  {a.zips.length > 0 && (
                    <span className="block text-white/50 text-xs mt-0.5">
                      {a.zips.join(' · ')}
                    </span>
                  )}
                </li>
              ))}
            </ul>

            <h2 className="mt-8 text-sm font-semibold uppercase tracking-wider text-white/90 mb-3 flex items-center gap-2">
              <Clock className="h-4 w-4 text-accent" aria-hidden="true" />
              Hours
            </h2>
            <ul className="space-y-1.5 text-xs text-white/70">
              {BUSINESS.hours.display.map((h) => (
                <li key={h.day} className="flex justify-between gap-2">
                  <span>{h.day}</span>
                  <span className="text-white/90">{h.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved. {BUSINESS.license}.
          </p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
