'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import { featuredWork } from '@/data/home';
import styles from './FeaturedWork.module.css';

export default function FeaturedWork() {
  const [index, setIndex] = useState(0);

  const onScroll = (e) => {
    const el = e.currentTarget;
    const max = el.scrollWidth - el.clientWidth;
    const i = max > 0 ? Math.round((el.scrollLeft / max) * (featuredWork.length - 1)) : 0;
    if (i !== index) setIndex(i);
  };

  return (
    <section className={styles.work}>
      <div className={`container ${styles.head}`}>
        <div className={styles.headText}>
          <h2>Udvalgt arbejde</h2>
          <p>Her kan du se eksempler på tidligere projekter og få inspiration til dit eget.</p>
        </div>
        <Link href="/projekter" className="arrow-link">
          Se alle projekter
          <Icon name="arrow-right" size={18} color="var(--orange-700)" />
        </Link>
      </div>

      <div className={`container ${styles.gridWrap}`}>
        <div className={styles.grid} onScroll={onScroll}>
          {featuredWork.map((item) => (
            <Link key={item.title} href="/projekter" className={`${styles.card} ${styles[item.size]}`}>
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes={item.size === 'large' ? '(max-width: 879px) 82vw, 50vw' : '(max-width: 879px) 82vw, 25vw'}
                className={styles.image}
              />
              <span className={styles.overlay}>
                <span className={`label ${styles.type}`}>{item.type}</span>
                <span className={styles.title}>{item.title}</span>
                <span className={styles.text}>{item.text}</span>
              </span>
              <span className={styles.arrow} aria-hidden="true">
                <Icon name="arrow-right" size={20} />
              </span>
            </Link>
          ))}
        </div>

        <div className={styles.dots} aria-hidden="true">
          {featuredWork.map((item, i) => (
            <span key={item.title} className={i === index ? styles.dotActive : undefined} />
          ))}
        </div>
      </div>
    </section>
  );
}
