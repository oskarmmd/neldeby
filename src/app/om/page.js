import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import CtaStrip from '@/components/ui/CtaStrip';
import Faq from '@/components/sections/Faq';
import { facts, gallery, timeline } from '@/data/om';
import { faqGeneral } from '@/data/faq';
import { site } from '@/data/site';
import styles from './page.module.css';

export const metadata = {
  title: 'Om mig',
  description: `${site.owner} er tømrer og bygningskonstruktør og driver ${site.name} alene i ${site.area}.`,
};

export default function OmPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.portrait}>
            <Image
              src="/images/anton.webp"
              alt={`${site.owner}, tømrer og indehaver`}
              fill
              priority
              sizes="(max-width: 879px) 100vw, 520px"
            />
          </div>

          <div className={styles.heroText}>
            <span className={`label ${styles.label}`}>Om mig</span>
            <h1>{site.owner}</h1>
            <p className={styles.lead}>
              Jeg driver {site.name} alene. Det er et bevidst valg: du taler med den samme person fra første besøg til
              sidste skrue.
            </p>
            <dl className={styles.facts}>
              {facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
              <div>
                <dt>Telefon</dt>
                <dd>
                  <a href={site.phoneHref}>{site.phone}</a>
                </dd>
              </div>
            </dl>
            <div className={styles.buttons}>
              <Button href="/kontakt" size="lg" icon="arrow-right">
                Få et gratis tilbud
              </Button>
              <Button href="/projekter" size="lg" variant="outline">
                Se projekter
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.approach}>
        <div className={`container ${styles.twoCol}`}>
          <div className={styles.colHead}>
            <span className={`label ${styles.label}`}>Sådan arbejder jeg</span>
            <h2>Færre sager og en tidsplan, der holder</h2>
          </div>
          <div className={styles.prose}>
            <blockquote>»Jeg tager de opgaver, jeg kan nå at gøre ordentligt.«</blockquote>
            <p>
              Det betyder færre sager ad gangen og en tidsplan, der holder. Når noget uventet dukker op, ringer jeg, før
              der bliver lavet noget ud over aftalen.
            </p>
            <p>
              Jeg blev uddannet bygningskonstruktør i 2021 og udlært som tømrer i 2024. Derfor rådgiver jeg også om
              konstruktion og bæredygtige materialer, der holder længe og kan repareres frem for at blive skiftet ud. I 2026
              startede jeg for mig selv, og mine specialer er terrasser, hegn og udvendig beklædning.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.path}>
        <div className={`container ${styles.twoCol}`}>
          <div className={styles.colHead}>
            <span className={`label ${styles.label}`}>Vejen hertil</span>
            <h2>Fra uddannelse til egen virksomhed</h2>
          </div>
          <ol className={styles.timeline}>
            {timeline.map((t) => (
              <li key={t.title} className={t.current ? styles.current : undefined}>
                <span className={`label ${styles.year}`}>{t.year}</span>
                <span className={styles.stepTitle}>{t.title}</span>
                <span className={styles.stepText}>{t.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.work}>
        <div className={`container ${styles.workHead}`}>
          <h2>Udvalgt arbejde</h2>
          <Link href="/projekter" className="arrow-link">
            Se alle projekter
            <Icon name="arrow-right" size={18} color="var(--orange-700)" />
          </Link>
        </div>
        <div className={`container ${styles.stripWrap}`}>
          <div className={styles.strip}>
            {gallery.map((g) => (
              <div key={g.src} className={styles.stripItem}>
                <Image src={g.src} alt={g.alt} fill sizes="(max-width: 879px) 78vw, 400px" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.ctaWrap}>
        <CtaStrip text="Vil du have mig ud og se på din opgave?" />
      </div>

      <Faq items={faqGeneral} />
    </>
  );
}
