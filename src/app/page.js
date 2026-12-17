import Hero from '@/components/sections/Hero';
import Process from '@/components/sections/Process';
import Services from '@/components/sections/Services';
import FeaturedWork from '@/components/sections/FeaturedWork';
import ContactCta from '@/components/sections/ContactCta';
import Faq from '@/components/sections/Faq';
import { faqGeneral } from '@/data/faq';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Process />
      <Services />
      <FeaturedWork />
      <ContactCta />
      <Faq items={faqGeneral} />
    </>
  );
}
