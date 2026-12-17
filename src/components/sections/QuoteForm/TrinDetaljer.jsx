'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import Field from '@/components/ui/Field';
import Icon from '@/components/ui/Icon';
import styles from './QuoteForm.module.css';

export default function TrinDetaljer({
  type,
  size,
  setSize,
  goTo,
}) {
  const [antalBilleder, setAntalBilleder] = useState(0);

  return (
    <div className={styles.details}>
      <input type="hidden" name="opgave" value={type.name} />
      <div className={styles.chosen}>
        <span className={styles.chosenIcon}>
          <Icon name={type.icon} size={22} />
        </span>
        <div className={styles.chosenText}>
          <span className="label">Opgave</span>
          <span className={styles.chosenName}>{type.name}</span>
        </div>
        <button type="button" className={styles.change} onClick={() => goTo(1)}>
          Skift
        </button>
      </div>

      {!type.noSize && (
        <div className={styles.sizeBox}>
          <div className={styles.sizeTop}>
            <label htmlFor="storrelse" className="label">
              {type.sizeLabel}
            </label>
            <span className={styles.sizeValue}>
              {size} <span>{type.unit}</span>
            </span>
          </div>
          <input
            id="storrelse"
            name="storrelse"
            type="range"
            min={type.min}
            max={type.max}
            step="1"
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
            className={styles.range}
          />
          <div className={styles.sizeScale}>
            <span>
              {type.min} {type.unit}
            </span>
            <span>
              {type.max} {type.unit}
            </span>
          </div>
        </div>
      )}

      <div className={styles.describe}>
        <h2>Fortæl om opgaven</h2>
        <Field
          id="adresse"
          name="adresse"
          label="Adresse på opgaven (valgfri)"
          autoComplete="street-address"
          placeholder="Vej, nr., postnummer"
        />
        <Field
          id="beskrivelse"
          name="beskrivelse"
          label="Beskrivelse (valgfri)"
          hint="Fx mål, materialer og hvornår arbejdet ønskes udført."
          multiline
          rows={5}
          placeholder="Fx: ny terrasse på 30 m² i lærk, gerne i foråret."
        />
        <label className={styles.upload}>
          <input type="file" name="billeder" accept="image/*" multiple onChange={(e) => setAntalBilleder(e.target.files.length)} />
          <Icon name="camera" size={20} />
          {antalBilleder ? `${antalBilleder} billede${antalBilleder > 1 ? 'r' : ''} valgt` : 'Vedhæft billeder (valgfrit)'}
        </label>
      </div>

      <div className={styles.actions}>
        <Button size="lg" icon="arrow-right" onClick={() => goTo(3)}>
          Næste
        </Button>
        <Button size="lg" variant="ghost" onClick={() => goTo(1)}>
          Tilbage
        </Button>
      </div>
    </div>
  );
}
