'use client';

import { useState } from 'react';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import Field from '@/components/ui/Field';
import Icon from '@/components/ui/Icon';
import { supabase } from '@/lib/supabase';
import { BUCKET, shrink } from '@/lib/billede';
import { projectTypes } from '@/data/projekter';
import styles from './Admin.module.css';

export default function NytProjekt({ onDone }) {
  const [preview, setPreview] = useState('');
  const [busy, setBusy] = useState(false);
  const [fejl, setFejl] = useState('');

  const mislykkedes = () => {
    setFejl('Projektet blev ikke gemt. Tjek forbindelsen og prøv igen.');
    setBusy(false);
  };

  const gem = async (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    setBusy(true);
    setFejl('');

    const billede = await shrink(form.get('billede'));
    const sti = `${Date.now()}.${billede.type.split('/')[1]}`;
    const upload = await supabase.storage.from(BUCKET).upload(sti, billede, { contentType: billede.type });
    if (upload.error) return mislykkedes();

    const { data } = supabase.storage.from(BUCKET).getPublicUrl(sti);
    const insert = await supabase.from('projekter').insert({
      titel: form.get('titel').trim(),
      type: form.get('type'),
      omraade: form.get('omraade').trim() || null,
      tekst: form.get('tekst').trim() || null,
      billede: data.publicUrl,
    });
    if (insert.error) return mislykkedes();

    onDone();
  };

  return (
    <form className={styles.form} onSubmit={gem}>
      <h1 className={styles.title}>Nyt projekt</h1>

      <div className={styles.picker}>
        <span className={styles.fieldLabel}>Billede</span>
        <label className={styles.drop}>
          <input
            type="file"
            name="billede"
            accept="image/*"
            required
            className={styles.fileInput}
            onChange={(e) => e.target.files[0] && setPreview(URL.createObjectURL(e.target.files[0]))}
          />
          {preview ? (
            <Image src={preview} alt="Valgt billede" fill unoptimized className={styles.previewImage} />
          ) : (
            <>
              <Icon name="camera" size={36} />
              <strong>Tag billede eller vælg et</strong>
              <span className={styles.muted}>Fra kamera eller kamerarulle</span>
            </>
          )}
        </label>
      </div>

      <Field id="titel" name="titel" label="Titel" placeholder="Fx Hævet terrasse i Hørsholm" required />

      <fieldset className={styles.types}>
        <legend className={styles.fieldLabel}>Type</legend>
        <div className={styles.chips}>
          {projectTypes.map((t, i) => (
            <label key={t} className={styles.chip}>
              <input type="radio" name="type" value={t} defaultChecked={i === 0} />
              <span>{t}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field id="omraade" name="omraade" label="Område" placeholder="Fx Hørsholm" />
      <Field
        id="tekst"
        name="tekst"
        label="Kort tekst (valgfri)"
        placeholder="Fx materialer eller hvad opgaven gik ud på"
        multiline
        rows={3}
      />

      {fejl && (
        <p role="alert" className={styles.error}>
          {fejl}
        </p>
      )}

      <div className={styles.submit}>
        <Button type="submit" size="lg" fullWidth disabled={busy}>
          {busy ? 'Gemmer…' : 'Gem projekt'}
        </Button>
        <p className={styles.muted}>Projektet kommer på siden inden for et minut.</p>
      </div>
    </form>
  );
}
