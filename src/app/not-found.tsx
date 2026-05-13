import { ButtonLink } from '@/components/ui/Button';
import { BUSINESS } from '@/lib/constants';
import { Phone, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="section bg-white">
      <div className="container-prose">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">404</p>
          <h1 className="heading-hero mt-3">Page not found</h1>
          <p className="lead mt-5">
            The page you&apos;re looking for moved or never existed. Let&apos;s get you back on track.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <ButtonLink href="/" variant="primary" size="lg">
              Back to home
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={BUSINESS.phoneHref} variant="secondary" size="lg">
              <Phone className="h-5 w-5" aria-hidden="true" />
              {BUSINESS.phone}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
