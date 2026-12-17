import ProjectGallery from '@/components/sections/ProjectGallery';
import CtaStrip from '@/components/ui/CtaStrip';
import Faq from '@/components/sections/Faq';
import { faqGeneral } from '@/data/faq';
import { getProjekter } from '@/lib/projekter';
import { site } from '@/data/site';

export const metadata = {
  title: 'Projekter',
  description: `Udført tømrerarbejde for private boligejere i ${site.area}: terrasser, carporte, beklædning, døre og gulve.`,
};

export const revalidate = 60;

export default async function ProjekterPage() {
  const projects = await getProjekter();

  return (
    <>
      <ProjectGallery projects={projects} />
      <CtaStrip text="Har du en lignende opgave?" secondary={{ href: '/ydelser', label: 'Se ydelser' }} />
      <Faq items={faqGeneral} />
    </>
  );
}
