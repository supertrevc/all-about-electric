import type { Metadata } from 'next';
import { LegalPage } from '@/components/sections/LegalPage';
import { BUSINESS } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Terms of service for All About Electric Service & Maintenance LLC — terms governing the use of our website and services.',
  alternates: { canonical: '/terms' },
  // Inherits the root layout's robots, which is driven by SITE_SEARCH_VISIBILITY.
  // Hardcoding index here overrode it and made this page claim to be indexable
  // while the rest of the prospect demo was noindex.
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="January 2026">
      <p>
        These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use of the website
        and services provided by {BUSINESS.name} (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or
        &ldquo;us&rdquo;). By using our website or engaging us for electrical services, you agree
        to these Terms.
      </p>

      <h2>Use of the website</h2>
      <p>
        You agree to use this website only for lawful purposes and in a way that does not infringe
        the rights of, restrict, or inhibit anyone else&apos;s use and enjoyment of the website.
      </p>

      <h2>Quotes and estimates</h2>
      <p>
        Any quote, estimate, or pricing information provided through this website, by phone, or by
        email is preliminary and based on the information available at the time. Final pricing
        and scope of work are confirmed in a written or signed agreement before work begins.
      </p>

      <h2>Services</h2>
      <p>
        We provide licensed electrical contracting services in the service areas listed on our
        website. All work is performed by or under the supervision of a Master Electrician in
        accordance with applicable Arizona electrical code and our licensing requirements.
      </p>

      <h2>Workmanship</h2>
      <p>
        We stand behind our workmanship. Any specific warranty terms are set out in the written
        agreement for your project. Manufacturer warranties on equipment and materials are
        provided separately by the manufacturer.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, our total liability for any claim arising out of
        or related to your use of this website or our services is limited to the amount you paid
        us for the work giving rise to the claim. We are not liable for indirect, incidental, or
        consequential damages.
      </p>

      <h2>Third-party links</h2>
      <p>
        Our website may contain links to third-party websites. We do not control and are not
        responsible for the content or practices of those websites.
      </p>

      <h2>Intellectual property</h2>
      <p>
        All content on this website — including text, graphics, logos, and images — is the
        property of {BUSINESS.name} or its licensors and is protected by applicable copyright and
        trademark law. You may not reproduce or use any content without prior written permission.
      </p>

      <h2>Governing law</h2>
      <p>
        These Terms are governed by the laws of the State of Arizona, without regard to its
        conflict-of-law provisions. Any dispute will be resolved in the state or federal courts
        located in Pima County, Arizona.
      </p>

      <h2>Changes to these Terms</h2>
      <p>
        We may update these Terms from time to time. When we do, we will revise the &ldquo;last
        updated&rdquo; date at the top of this page. Continued use of the website after changes
        are posted constitutes acceptance of the updated Terms.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these Terms? Contact us at{' '}
        <a href={BUSINESS.emailHref}>{BUSINESS.email}</a> or{' '}
        <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>.
      </p>
    </LegalPage>
  );
}
