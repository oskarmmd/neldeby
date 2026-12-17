'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '@/components/ui/Icon';
import { site } from '@/data/site';
import styles from './MobileBar.module.css';

export default function MobileBar() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > lastY.current && y > 240);
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (pathname === '/kontakt') return <div className={styles.spacer} aria-hidden="true" />;

  return (
    <>
      <div className={styles.spacer} aria-hidden="true" />
      <div className={`${styles.bar} ${hidden ? styles.hidden : ''}`}>
        <a href={site.phoneHref} className={styles.call}>
          <Icon name="phone" size={18} color="var(--orange-700)" />
          Ring
        </a>
        <Link href="/kontakt" className={styles.quote}>
          Få et gratis tilbud
        </Link>
      </div>
    </>
  );
}
