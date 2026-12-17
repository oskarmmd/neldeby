import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import { nav, site } from '@/data/site';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <Image src="/images/neldeby-logo-white.png" alt={site.name} width={1000} height={597} className={styles.logo} />
          <p>Tømrerarbejde for private boligejere i {site.area}.</p>
          <span className={styles.badge}>
            <Icon name="shield-check" size={18} color="var(--orange-600)" />
            Medlem af garantiordning
          </span>
        </div>

        <div className={styles.col}>
          <span className={`label ${styles.heading}`}>Kontakt</span>
          <a href={site.phoneHref}>{site.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <span>{site.address}</span>
          <span>CVR: {site.cvr}</span>
        </div>

        <div className={styles.col}>
          <span className={`label ${styles.heading}`}>Genveje</span>
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          <a href="#">Privatlivspolitik</a>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={`container label ${styles.bottomInner}`}>
          <span>© {year} {site.name}</span>
        </div>
      </div>
    </footer>
  );
}
