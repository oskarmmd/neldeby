import Link from 'next/link';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import { otherWork, specialties } from '@/data/home';
import styles from './Services.module.css';

export default function Services() {
  return (
    <section className={styles.services}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.head}>
          <h2>Det hjælper jeg med</h2>
          <Button href="/kontakt" size="lg" icon="arrow-right" className={styles.headButton}>
            Beregn din pris
          </Button>
        </div>

        <div className={styles.list}>
          <div className={styles.listHead}>
            <span className={`label ${styles.listLabel}`}>Specialer</span>
            <span className={`label ${styles.priceCol}`}>Vejl. pris inkl. moms</span>
          </div>

          {specialties.map((item) => (
            <Link key={item.href} href={item.href} className={styles.row}>
              <span className={styles.name}>
                <Icon name={item.icon} size={26} className={styles.icon} />
                <span className={styles.title}>{item.title}</span>
              </span>
              <span className={`${styles.priceCol} ${styles.price}`}>
                <span className={styles.from}>fra</span>
                <span className={styles.amount}>{item.price}</span>
              </span>
            </Link>
          ))}

          <Link href={otherWork.href} className={`${styles.row} ${styles.rowTall}`}>
            <span className={styles.name}>
              <Icon name={otherWork.icon} size={26} className={styles.icon} />
              <span className={styles.stack}>
                <span className={styles.title}>{otherWork.title}</span>
                <span className={styles.sub}>{otherWork.text}</span>
              </span>
            </span>
            <span className={`${styles.priceCol} ${styles.afterVisit}`}>Pris efter besøg</span>
          </Link>
        </div>

        <Button href="/kontakt" size="lg" icon="arrow-right" fullWidth className={styles.footButton}>
          Beregn din pris
        </Button>
      </div>
    </section>
  );
}
