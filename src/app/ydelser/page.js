import PageIntro from '@/components/ui/PageIntro';
import Faq from '@/components/sections/Faq';
import YdelserListe from '@/components/sections/YdelserListe';
import { services } from '@/data/ydelser';
import { faqServices } from '@/data/faq';
import { site } from '@/data/site';
import styles from './page.module.css';

export const metadata = {
  title: 'Ydelser',
  description:
    `Terrasser, hegn, carporte og udvendig beklædning samt vinduer, døre, gulve og reparationer i ${site.area}.`,
};

export default function YdelserPage() {
  return (
    <>
      <PageIntro label="Ydelser" title="Det jeg laver">
        <p className={styles.leadLong}>
          Mine specialer er terrasser, hegn og udvendig beklædning, men jeg løser de fleste opgaver i træ. Som uddannet
          bygningskonstruktør rådgiver jeg også om konstruktion og bæredygtige materialer.
        </p>
        <p className={styles.leadShort}>Mine specialer er terrasser, hegn og udvendig beklædning.</p>
      </PageIntro>

      <section className={styles.body}>
        <div className={`container ${styles.layout}`}>
          <aside className={styles.toc}>
            <span className={`label ${styles.tocLabel}`}>Indhold</span>
            {services.map((s, i) => (
              <a key={s.id} href={`#${s.id}`}>
                <span className={styles.tocNum}>{String(i + 1).padStart(2, '0')}</span>
                {s.title}
              </a>
            ))}
            <a href="#faq">
              <span className={styles.tocNum}>?</span>
              Spørgsmål og svar
            </a>
          </aside>

          <YdelserListe services={services} />
        </div>
      </section>

      <Faq id="faq" items={faqServices} link={{ href: '/kontakt', label: 'Få et gratis tilbud' }} />
    </>
  );
}
