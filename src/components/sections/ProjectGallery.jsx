'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import { projectTypes, projects as fallbackProjects } from '@/data/projekter';
import { site } from '@/data/site';
import styles from './ProjectGallery.module.css';

export default function ProjectGallery({ projects = fallbackProjects }) {
  const [filter, setFilter] = useState('Alle');
  const [open, setOpen] = useState(-1);
  const dialogRef = useRef(null);

  const used = [...new Set(projects.map((p) => p.type))];
  const filters = [
    'Alle',
    ...projectTypes.filter((t) => used.includes(t)),
    ...used.filter((t) => !projectTypes.includes(t)),
  ];

  const list = filter === 'Alle' ? projects : projects.filter((p) => p.type === filter);
  const current = open >= 0 ? list[open] : null;

  const step = (d) => setOpen((i) => (i + d + list.length) % list.length);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (current && !dialog.open) dialog.showModal();
    if (!current && dialog.open) dialog.close();
  }, [current]);

  const touchX = useRef(0);
  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  const onBackdrop = (e) => {
    if (e.target === dialogRef.current) dialogRef.current.close();
  };

  const facts = current
    ? [
        ['Område', current.place],
        ['Kategori', current.type],
        ['Materiale', current.material],
        ['Omfang', current.size],
        ['Varighed', current.duration],
      ].filter(([, v]) => v)
    : [];

  const rest = list.length % 3;
  const wide = list.length < 2 ? [] : rest === 1 ? [0, list.length - 1] : rest === 2 ? [0] : [];

  return (
    <>
      <section className={styles.gallery}>
        <div className={`container ${styles.head}`}>
          <div className={styles.headText}>
            <span className={`label ${styles.count}`}>
              {list.length} sager · {site.area}
            </span>
            <h1>Udført arbejde</h1>
            <p>Et udvalg af opgaver for private boligejere. Vælg et billede for at se detaljer om opgaven.</p>
          </div>
          <div className={styles.filters} role="group" aria-label="Filtrér projekter">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                className={styles.filter}
                aria-pressed={f === filter}
                onClick={() => {
                  setFilter(f);
                  setOpen(-1);
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className={`container ${styles.gridWrap}`}>
          <div className={styles.grid}>
            {list.map((p, i) => (
              <button
                key={p.src}
                type="button"
                className={`${styles.tile} ${wide.includes(i) ? styles.wide : ''} ${i === 0 && list.length >= 4 ? styles.feature : ''}`}
                onClick={() => setOpen(i)}
                aria-label={`Se detaljer: ${p.title}`}
              >
                <Image src={p.src} alt={p.title} fill sizes="(max-width: 879px) 100vw, 33vw" className={styles.tileImage} />
                <span className={styles.tileOverlay}>
                  <span className={`label ${styles.tileType}`}>{p.type}</span>
                  <span className={styles.tileTitle}>{p.title}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="projekt-titel"
        onClose={() => setOpen(-1)}
        onClick={onBackdrop}
        onKeyDown={onKeyDown}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {current && (
          <>
            <button type="button" className={styles.closeFloating} onClick={() => setOpen(-1)} aria-label="Luk" autoFocus>
              <Icon name="x" size={20} />
            </button>
            <div className={styles.dialogMedia}>
              <Image src={current.src} alt={current.title} fill sizes="(max-width: 879px) 100vw, 60vw" className={styles.dialogImage} />
            </div>
            <div className={styles.dialogBody}>
              <div className={styles.dialogTop}>
                <span className={`label ${styles.pos}`}>
                  {String(open + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}
                </span>
                <button type="button" className={styles.closeText} onClick={() => setOpen(-1)}>
                  Luk
                  <Icon name="x" size={18} />
                </button>
              </div>
              <span className={`label ${styles.dialogType}`}>{current.type}</span>
              <h2 id="projekt-titel">{current.title}</h2>
              {current.text && <p>{current.text}</p>}
              <dl className={styles.facts}>
                {facts.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <div className={styles.stepButtons}>
                <button type="button" className={styles.prev} onClick={() => step(-1)}>
                  <Icon name="arrow-left" size={18} />
                  Forrige
                </button>
                <button type="button" className={styles.next} onClick={() => step(1)}>
                  Næste
                  <Icon name="arrow-right" size={18} />
                </button>
              </div>
              <Button href="/kontakt" icon="arrow-right" fullWidth>
                Få et lignende tilbud
              </Button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
