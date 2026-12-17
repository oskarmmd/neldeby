'use client';

import { useState } from 'react';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import Field from '@/components/ui/Field';
import { supabase } from '@/lib/supabase';
import { site } from '@/data/site';
import styles from './Admin.module.css';

export default function Login() {
  const [fejl, setFejl] = useState('');
  const [busy, setBusy] = useState(false);

  const logInd = async (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    setBusy(true);
    setFejl('');
    const { error } = await supabase.auth.signInWithPassword({
      email: form.get('email').trim(),
      password: form.get('password'),
    });
    if (error) setFejl('Forkert mail eller adgangskode.');
    setBusy(false);
  };

  return (
    <div className={`${styles.page} ${styles.loginPage}`}>
      <form className={styles.login} onSubmit={logInd}>
        <Image src="/images/neldeby-logo.png" alt={site.name} width={1000} height={597} className={styles.logo} priority />
        <div className={styles.intro}>
          <h1 className={styles.title}>Log ind</h1>
          <p className={styles.muted}>Kun til at opdatere hjemmesiden.</p>
        </div>
        <div className={styles.fields}>
          <Field id="mail" name="email" label="Mail" type="email" autoComplete="username" required />
          <Field id="kode" name="password" label="Adgangskode" type="password" autoComplete="current-password" required />
        </div>
        {fejl && (
          <p role="alert" className={styles.error}>
            {fejl}
          </p>
        )}
        <Button type="submit" size="lg" fullWidth disabled={busy}>
          {busy ? 'Logger ind…' : 'Log ind'}
        </Button>
      </form>
    </div>
  );
}
