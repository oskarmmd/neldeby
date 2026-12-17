'use client';

import { useEffect, useState } from 'react';
import Icon from '@/components/ui/Icon';
import { estimate, formatKr, taskTypes } from '@/data/kontakt';
import { site } from '@/data/site';
import TrinOpgave from './TrinOpgave';
import TrinDetaljer from './TrinDetaljer';
import TrinKontakt, { Tak } from './TrinKontakt';
import Estimat from './Estimat';
import EstimatBar from './EstimatBar';
import styles from './QuoteForm.module.css';

const steps = ['Opgave', 'Detaljer', 'Kontakt'];

export default function QuoteForm() {
  const [step, setStep] = useState(1);
  const [typeIndex, setTypeIndex] = useState(null);
  const [size, setSize] = useState(0);
  const [sendt, setSendt] = useState(null);

  const type = typeIndex !== null ? taskTypes[typeIndex] : null;
  const range = estimate(type, size);
  const rangeText = range ? `${formatKr(range[0])}–${formatKr(range[1])} kr.` : type ? 'Pris efter besøg' : 'Vælg opgave';

  const pick = (i) => {
    setTypeIndex(i);
    setSize(taskTypes[i].def || 0);
    setSendt(null);
    setStep(2);
  };

  useEffect(() => {
    const fromHash = () => {
      const i = taskTypes.findIndex((t) => t.id === window.location.hash.slice(1));
      if (i >= 0) pick(i);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const goTo = (n) => {
    if (n > 1 && !type) return;
    setStep(n);
    window.scrollTo({ top: 0 });
  };

  const send = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    setSendt(data);
  };

  const reset = () => {
    setStep(1);
    setTypeIndex(null);
    setSendt(null);
    window.scrollTo({ top: 0 });
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && e.target.tagName === 'INPUT' && step !== 3) e.preventDefault();
  };

  const barAction = !type
    ? { label: 'Vælg opgave' }
    : sendt
      ? { label: 'Ny forespørgsel', onClick: reset, outline: true }
      : step === 3
        ? { label: 'Send', submit: true }
        : { label: 'Næste', onClick: () => goTo(step + 1) };

  return (
    <>
      <section className={styles.intro}>
        <div className={`container ${styles.introInner}`}>
          <div className={styles.introText}>
            <span className={`label ${styles.label}`}>Kontakt</span>
            <h1>Få et gratis tilbud</h1>
            <p>
              Vælg opgave og størrelse, så ser du en vejledende pris med det samme. Send forespørgslen, og jeg ringer dig
              op inden for 24 timer for at aftale et gratis besøg.
            </p>
            <span className={styles.introPhone}>
              <Icon name="phone" size={16} color="var(--orange-700)" />
              Hellere snakke? Ring på&nbsp;<a href={site.phoneHref}>{site.phone}</a>
            </span>
          </div>

          <ol className={styles.tabs}>
            {steps.map((label, i) => {
              const n = i + 1;
              const done = step > n;
              return (
                <li key={label}>
                  <button
                    type="button"
                    className={styles.tab}
                    onClick={() => goTo(n)}
                    disabled={n > 1 && !type}
                    aria-current={step === n ? 'step' : undefined}
                  >
                    <span className={`${styles.tabNum} ${done ? styles.tabDone : ''}`}>
                      {done ? <Icon name="check" size={14} /> : n}
                    </span>
                    {label}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className={styles.main}>
        <div className={`container ${styles.mainInner}`}>
          <div className={styles.flow}>
            {sendt ? (
              <Tak email={range ? sendt.email : ''} onReset={reset} />
            ) : (
              <form id="tilbud" onSubmit={send} onKeyDown={onKeyDown}>
                <div hidden={step !== 1}>
                  <TrinOpgave typeIndex={typeIndex} onPick={pick} />
                </div>
                {type && (
                  <>
                    <div hidden={step !== 2}>
                      <TrinDetaljer
                        type={type}
                        size={size}
                        setSize={setSize}
                        goTo={goTo}
                      />
                    </div>
                    <div hidden={step !== 3}>
                      <TrinKontakt goTo={goTo} />
                    </div>
                  </>
                )}
              </form>
            )}
          </div>

          <Estimat type={type} size={size} rangeText={rangeText} />
        </div>
      </section>

      <EstimatBar rangeText={rangeText} action={barAction} />
    </>
  );
}
