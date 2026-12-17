import Button from '@/components/ui/Button';
import { site } from '@/data/site';
import styles from './not-found.module.css';

export const metadata = {
  title: 'Siden findes ikke',
};

export default function NotFound() {
  return (
    <section className={styles.page}>
      <div className={`container ${styles.inner}`}>
        <span className={`label ${styles.code}`}>Fejl 404</span>
        <h1>Siden findes ikke</h1>
        <p>
          Siden er måske flyttet, eller adressen er skrevet forkert. Gå til forsiden, eller ring på{' '}
          <a href={site.phoneHref}>{site.phone}</a>, hvis du leder efter noget bestemt.
        </p>
        <div className={styles.buttons}>
          <Button href="/" size="lg" icon="arrow-right">
            Til forsiden
          </Button>
          <Button href="/kontakt" size="lg" variant="outline">
            Få et gratis tilbud
          </Button>
        </div>
      </div>
    </section>
  );
}
