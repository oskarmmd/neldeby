import Link from 'next/link';
import Accordion from '@/components/ui/Accordion';
import Icon from '@/components/ui/Icon';
import styles from './Faq.module.css';

export default function Faq({ items, link = { href: '/ydelser#faq', label: 'Flere spørgsmål' }, id }) {
  return (
    <section id={id} className={styles.faq}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.head}>
          <h2>Spørgsmål og svar</h2>
          {link && (
            <Link href={link.href} className={styles.link}>
              {link.label}
              <Icon name="arrow-right" size={18} color="var(--orange-700)" />
            </Link>
          )}
        </div>
        <Accordion items={items} />
      </div>
    </section>
  );
}
