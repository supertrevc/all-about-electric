import type { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { Services } from '@/components/sections/Services';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { ServiceAreas } from '@/components/sections/ServiceAreas';
import { Testimonials } from '@/components/sections/Testimonials';
import { Stats } from '@/components/sections/Stats';
import { FAQ } from '@/components/sections/FAQ';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { LocalBusinessSchema, FAQSchema } from '@/components/seo/StructuredData';

export const metadata: Metadata = {
  title: 'Tucson AZ Master Electrician | Oro Valley & SaddleBrooke Electrical Service',
  description:
    'Trusted master electricians serving Oro Valley, Tucson & SaddleBrooke for 17+ years. Panel upgrades, smart home, repairs. BuildZoom 98, licensed & insured.',
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <WhyChooseUs />
      <Stats />
      <ServiceAreas />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <LocalBusinessSchema />
      <FAQSchema />
    </>
  );
}
