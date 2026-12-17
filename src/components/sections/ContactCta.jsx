import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import { site } from '@/data/site';
import styles from './ContactCta.module.css';

export default function ContactCta() {
  return (
    <section className={styles.cta}>
      <div className={`container ${styles.inner}`}>
        <figure className={styles.figure}>
          <div className={styles.portrait}>
            <Image
              src="/images/anton.webp"
              alt={`${site.owner}, tømrer og bygningskonstruktør`}
              fill
              sizes="(max-width: 879px) 88px, 440px"
              className={styles.portraitImage}
            />
          </div>
          <figcaption className={styles.caption}>
            <span>
              <strong>{site.owner}</strong>, tømrer og bygningskonstruktør
            </span>
            <Link href="/om">Mere om mig</Link>
          </figcaption>
        </figure>

        <div className={styles.text}>
          <h2>Har du et projekt i tankerne?</h2>
          <p>
            Jeg driver Neldeby Tømrerfirma alene, så det er mig, du taler med fra første besøg til sidste skrue. Fortæl
            kort om opgaven, så ringer jeg dig op inden for 24 timer.
          </p>
          <Button href="/kontakt" size="lg" icon="arrow-right">
            Få et gratis tilbud
          </Button>
          <div className={styles.direct}>
            <span className={styles.hours}>Hellere ringe? {site.hours}</span>
            <a href={site.phoneHref} className={styles.phone}>
              <Icon name="phone" size={18} color="var(--orange-700)" className={styles.icon} />
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className={styles.mail}>
              <Icon name="mail" size={18} color="var(--orange-700)" className={styles.icon} />
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
