import QuoteForm from '@/components/sections/QuoteForm/QuoteForm';
import Faq from '@/components/sections/Faq';
import { faqGeneral } from '@/data/faq';

export const metadata = {
  title: 'Få et gratis tilbud',
  description: 'Se en vejledende pris på din opgave med det samme, og få et gratis besøg og tilbud. Svar inden for 24 timer.',
};

export default function KontaktPage() {
  return (
    <>
      <QuoteForm />
      <Faq items={faqGeneral} />
    </>
  );
}
