'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import { supabase } from '@/lib/supabase';
import { BUCKET, storagePath } from '@/lib/billede';
import { site } from '@/data/site';
import Login from './Login';
import Besked from './Besked';
import ProjektListe from './ProjektListe';
import NytProjekt from './NytProjekt';
import styles from './Admin.module.css';

export default function Admin() {
  const [session, setSession] = useState(undefined);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => data.subscription.unsubscribe();
  }, []);

  if (session === undefined) return <div className={styles.page} aria-busy="true" />;
  if (!session) return <Login />;
  return <Oversigt />;
}

function Oversigt() {
  const [view, setView] = useState('oversigt');
  const [projects, setProjects] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [status, setStatus] = useState('');

  const load = async () => {
    const { data, error } = await supabase
      .from('projekter')
      .select('id, titel, type, omraade, billede')
      .order('oprettet', { ascending: false })
      .order('id', { ascending: false });
    if (error) setStatus('Projekterne kunne ikke hentes. Prøv at genindlæse siden.');
    setProjects(data || []);
    setLoaded(true);
  };

  useEffect(() => {
    load();
  }, []);

  const show = (next) => {
    setView(next);
    window.scrollTo({ top: 0 });
  };

  const remove = async (project) => {
    if (!window.confirm(`Slet "${project.titel}" fra hjemmesiden?`)) return;
    const { error } = await supabase.from('projekter').delete().eq('id', project.id);
    if (error) {
      setStatus('Projektet blev ikke slettet. Prøv igen.');
      return;
    }
    const path = storagePath(project.billede);
    if (path) await supabase.storage.from(BUCKET).remove([path]);
    setProjects((list) => list.filter((p) => p.id !== project.id));
    setStatus(`"${project.titel}" er slettet.`);
  };

  const saved = async () => {
    await load();
    setStatus('Projektet er gemt. Det kommer på siden inden for et minut.');
    show('oversigt');
  };

  return (
    <div className={styles.page}>
      <header className={styles.bar}>
        {view === 'nyt' ? (
          <button type="button" className={styles.barLink} onClick={() => show('oversigt')}>
            <Icon name="arrow-left" size={18} />
            Tilbage
          </button>
        ) : (
          <Link href="/" aria-label="Gå til hjemmesiden">
            <Image src="/images/neldeby-logo.png" alt={site.name} width={1000} height={597} className={styles.logoSmall} priority />
          </Link>
        )}
        <button type="button" className={styles.barLink} onClick={() => supabase.auth.signOut()}>
          Log ud
        </button>
      </header>

      <div className={styles.content}>
        {view === 'nyt' ? (
          <NytProjekt onDone={saved} />
        ) : (
          <>
            <h1 className="visually-hidden">Admin</h1>
            {status && (
              <p role="status" className={styles.status}>
                {status}
              </p>
            )}
            <Besked />
            <ProjektListe projects={projects} loaded={loaded} onAdd={() => show('nyt')} onRemove={remove} />
          </>
        )}
      </div>
    </div>
  );
}
