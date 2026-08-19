import type { Metadata } from 'next';
import { LegalPage } from '@/components/sections/LegalPage';
import { BUSINESS } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy policy for All About Electric Service & Maintenance LLC — how we collect, use, and protect your information.',
  alternates: { canonical: '/privacy' },
  // Inherits the root layout's robots, which is driven by SITE_SEARCH_VISIBILITY.
  // Hardcoding index here overrode it and made this page claim to be indexable
  // while the rest of the prospect demo was noindex.
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="January 2026">
      <p>
        {BUSINESS.name} (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) respects your
        privacy. This Privacy Policy explains what information we collect when you visit our
        website or request a quote, how we use it, and the choices you have. By using our website,
        you agree to the practices described below.
      </p>

      <h2>Information we collect</h2>
      <p>
        We collect information you voluntarily provide when you contact us through our website,
        request a quote, or call us — including your name, phone number, email address, service
        address or ZIP code, and a description of the work you need.
      </p>
      <p>
        Our website may also automatically collect limited technical information such as your
        browser type, device type, referring page, and pages visited. We use this to keep the
        site running smoothly and improve the experience for visitors.
      </p>

      <h2>How we use your information</h2>
      <ul>
        <li>To respond to your service request and provide a quote</li>
        <li>To schedule, perform, and follow up on electrical work</li>
        <li>To communicate with you about your project and our services</li>
        <li>To comply with legal obligations and protect our rights</li>
      </ul>

      <h2>How we share information</h2>
      <p>
        We do not sell or rent your personal information. We may share information with trusted
        service providers (for example, our scheduling or email tools) strictly to operate the
        business, and we may disclose information when required by law.
      </p>

      <h2>Data retention</h2>
      <p>
        We keep your contact and project information only as long as needed to provide service,
        comply with tax and licensing record requirements, and resolve any disputes.
      </p>

      <h2>Cookies</h2>
      <p>
        Our website uses minimal cookies — primarily for basic site functionality and analytics.
        You can control cookies through your browser settings; disabling them may affect site
        functionality.
      </p>

      <h2>Your choices</h2>
      <p>
        You may request that we update or delete the personal information we hold about you at
        any time by emailing{' '}
        <a href={BUSINESS.emailHref}>{BUSINESS.email}</a> or calling{' '}
        <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>. We will respond within a reasonable
        time period.
      </p>

      <h2>Children&apos;s privacy</h2>
      <p>
        Our services are not directed to children under 13, and we do not knowingly collect
        information from children under 13.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this Privacy Policy from time to time. When we do, we will revise the
        &ldquo;last updated&rdquo; date at the top of this page.
      </p>

      <h2>Contact us</h2>
      <p>
        Questions about this Privacy Policy? Contact us at{' '}
        <a href={BUSINESS.emailHref}>{BUSINESS.email}</a> or{' '}
        <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>.
      </p>
    </LegalPage>
  );
}
