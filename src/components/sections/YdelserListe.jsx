'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import styles from './YdelserListe.module.css';

const GAP = 40;

export default function YdelserListe({ services }) {
  const [active, setActive] = useState(0);
  const trackRef = useRef(null);
  const total = String(services.length).padStart(2, '0');

  const goTo = (i) => {
    const n = Math.max(0, Math.min(services.length - 1, i));
    const track = trackRef.current;
    track.scrollTo({ left: n * (track.clientWidth + GAP), behavior: 'smooth' });
  };

  const onScroll = () => {
    const track = trackRef.current;
    setActive(Math.round(track.scrollLeft / (track.clientWidth + GAP)));
  };

  return (
    <div className={styles.wrap}>
      <nav className={styles.chips} aria-label="Vælg ydelse">
        {services.map((s, i) => (
          <button
            key={s.id}
            type="button"
            className={styles.chip}
            aria-current={i === active ? 'true' : undefined}
            onClick={() => goTo(i)}
          >
            {s.short}
          </button>
        ))}
      </nav>

      <div ref={trackRef} className={styles.track} onScroll={onScroll}>
        {services.map((s, i) => (
          <article key={s.id} id={s.id} className={styles.article}>
            <div className={styles.text}>
              <span className={`label ${styles.kicker}`}>
                {String(i + 1).padStart(2, '0')} / {total}
                {s.specialty && ' · Speciale'}
              </span>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
              <ul className={styles.points}>
                {s.points.map((p) => (
                  <li key={p}>
                    <Icon name="check" size={16} color="var(--orange-700)" />
                    {p}
                  </li>
                ))}
              </ul>
              <Link href={s.cta.href} className={styles.cta}>
                {s.cta.label}
                <Icon name="arrow-right" size={16} color="var(--orange-700)" />
              </Link>
            </div>
            <div className={styles.image}>
              <Image src={s.image.src} alt={s.image.alt} fill sizes="(max-width: 879px) 100vw, 40vw" />
            </div>
          </article>
        ))}
      </div>

      <div className={styles.controls}>
        <div className={styles.dots} aria-hidden="true">
          {services.map((s, i) => (
            <span key={s.id} className={i === active ? styles.dotActive : styles.dot} />
          ))}
        </div>
        <div className={styles.arrows}>
          <button type="button" className={styles.arrow} onClick={() => goTo(active - 1)} aria-label="Forrige ydelse">
            <Icon name="arrow-left" size={18} />
          </button>
          <button type="button" className={styles.arrow} onClick={() => goTo(active + 1)} aria-label="Næste ydelse">
            <Icon name="arrow-right" size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
