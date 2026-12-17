'use client';

import { useEffect, useState } from 'react';
import Icon from '@/components/ui/Icon';
import { supabase } from '@/lib/supabase';
import styles from './Admin.module.css';

const MAX = 45;

export default function Besked() {
  const [text, setText] = useState('');
  const [state, setState] = useState('idle');

  useEffect(() => {
    supabase
      .from('indstillinger')
      .select('besked')
      .eq('id', 1)
      .maybeSingle()
      .then(({ data }) => setText(data?.besked ?? ''));
  }, []);

  const save = async () => {
    setState('saving');
    const { error } = await supabase
      .from('indstillinger')
      .update({ besked: text.trim() || null })
      .eq('id', 1);
    setState(error ? 'error' : 'saved');
  };

  return (
    <section className={`${styles.section} ${styles.card}`} aria-labelledby="besked-titel">
      <div className={styles.intro}>
        <h2 id="besked-titel" className={styles.heading}>
          Besked på siden
        </h2>
        <p className={styles.muted}>Vises øverst på hele siden. Lad feltet stå tomt for at skjule den.</p>
      </div>

      <div className={styles.counted}>
        <label htmlFor="besked" className="visually-hidden">
          Besked
        </label>
        <textarea
          id="besked"
          rows={2}
          maxLength={MAX}
          className={styles.textarea}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setState('idle');
          }}
        />
        <span className={styles.count}>
          {text.length} / {MAX}
        </span>
      </div>

      <div className={styles.previewBlock}>
        <span className="label">Sådan ser den ud</span>
        {text.trim() ? <p className={styles.preview}>{text}</p> : <p className={styles.previewEmpty}>Ingen besked vises</p>}
      </div>

      <div className={styles.saveRow}>
        <button type="button" className={styles.navyButton} onClick={save} disabled={state === 'saving'}>
          {state === 'saving' ? 'Gemmer…' : 'Gem besked'}
        </button>
        <span role="status" className={state === 'error' ? styles.error : styles.saved}>
          {state === 'saved' && (
            <>
              <Icon name="check" size={18} />
              Gemt
            </>
          )}
          {state === 'error' && 'Ikke gemt. Prøv igen.'}
        </span>
      </div>
    </section>
  );
}
