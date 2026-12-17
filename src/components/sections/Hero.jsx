'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import { heroSlides } from '@/data/home';
import { site } from '@/data/site';
import styles from './Hero.module.css';

const INTERVAL = 6000;

export default function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = heroSlides[active];

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduce) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % heroSlides.length), INTERVAL);
    return () => clearTimeout(timer);
  }, [active, paused]);

  const pauseProps = {
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
  };

  return (
    <section className={styles.hero} aria-roledescription="karrusel">
      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <h1 className={styles.title}>
            Din lokale <br />
            tømrer <span className={styles.area}>{site.area}</span>
          </h1>
          <p className={styles.intro}>
            Som uddannet tømrer og bygningskonstruktør rådgiver jeg dig om den rigtige løsning, så du kan være tryg
            hele vejen.
          </p>

          <div className={styles.actions}>
            <Button href="/kontakt" size="lg" icon="arrow-right" className={styles.primary}>
              Få et gratis tilbud
            </Button>
            <Button href="/projekter" size="lg" variant="outline" className={styles.secondary}>
              Se projekter
            </Button>
          </div>

          <a href={site.phoneHref} className={styles.phone}>
            <Icon name="phone" size={16} className={styles.phoneIcon} />
            Eller ring på&nbsp;<strong>{site.phone}</strong>
          </a>

          <div className={styles.slider} {...pauseProps}>
            <div className={styles.dots}>
              {heroSlides.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  className={styles.dot}
                  onClick={() => setActive(i)}
                  aria-label={`Vis ${s.title}, ${s.place}`}
                  aria-pressed={i === active}
                >
                  <span />
                </button>
              ))}
            </div>
            <span className={`label ${styles.sliderTitle}`} aria-live="polite">
              {slide.title}, {slide.place}
            </span>
          </div>
        </div>

        <div className={styles.media} {...pauseProps}>
          {heroSlides.map((s, i) => (
            <Image
              key={s.src}
              src={s.src}
              alt={i === active ? `${s.title}, ${s.place}` : ''}
              fill
              priority={i === 0}
              sizes="(max-width: 879px) 100vw, 50vw"
              className={`${styles.image} ${i === active ? styles.imageActive : ''}`}
            />
          ))}

          <div className={styles.caption}>
            <div className={styles.captionText} aria-live="polite">
              <span className="label">
                {slide.type} · {slide.place}
              </span>
              <span className={styles.captionTitle}>{slide.title}</span>
            </div>
            <div className={styles.thumbs}>
              {heroSlides.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  className={styles.thumb}
                  onClick={() => setActive(i)}
                  aria-label={`Vis ${s.title}, ${s.place}`}
                  aria-pressed={i === active}
                >
                  <Image src={s.src} alt="" fill sizes="72px" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
