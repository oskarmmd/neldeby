'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Field from '@/components/ui/Field';
import Icon from '@/components/ui/Icon';
import { estimate, formatKr, taskTypes } from '@/data/kontakt';
import { site } from '@/data/site';
import styles from './QuoteForm.module.css';

const steps = ['Opgave', 'Detaljer', 'Kontakt'];

const emptyContact = { name: '', phone: '', email: '', address: '', description: '' };

export default function QuoteForm() {
  const [step, setStep] = useState(1);
  const [typeIndex, setTypeIndex] = useState(null);
  const [size, setSize] = useState(0);
  const [mat, setMat] = useState(0);
  const [extras, setExtras] = useState({});
  const [contact, setContact] = useState(emptyContact);
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const type = typeIndex !== null ? taskTypes[typeIndex] : null;
  const range = estimate(type, size, mat, extras);
  const rangeText = range ? `${formatKr(range[0])}–${formatKr(range[1])} kr.` : type ? 'Pris efter besøg' : 'Vælg opgave';

  const pick = (i) => {
    setTypeIndex(i);
    setSize(taskTypes[i].def || 0);
    setMat(0);
    setExtras({});
    setSent(false);
    setStep(2);
  };

  // Links like /kontakt#terrasse open the form with that task chosen.
  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1);
      const i = taskTypes.findIndex((t) => t.id === id);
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

  const update = (key) => (e) => setContact((c) => ({ ...c, [key]: e.target.value }));

  const send = () => {
    const next = {};
    if (!contact.name.trim()) next.name = 'Skriv dit navn.';
    if (contact.phone.replace(/\D/g, '').length < 8) next.phone = 'Skriv et telefonnummer på 8 cifre.';
    setErrors(next);
    if (Object.keys(next).length) return;
    // TODO: send the request to the API / mail service.
    setSent(true);
  };

  const reset = () => {
    setStep(1);
    setTypeIndex(null);
    setExtras({});
    setContact(emptyContact);
    setFiles([]);
    setErrors({});
    setSent(false);
    window.scrollTo({ top: 0 });
  };

  const extraPrice = (x) =>
    x[3] === 'pct'
      ? `+${Math.round(x[1] * 100)}–${Math.round(x[2] * 100)} %`
      : `${formatKr(x[1])}–${formatKr(x[2])} kr.${x[3] === 'unit' ? `/${type.unit}` : ''}`;

  const chosenExtras = type ? type.extras.filter((x, i) => extras[i]).map((x) => x[0]) : [];

  const summary = !type
    ? [['Opgave', '–']]
    : type.noPrice
      ? [
          ['Opgave', type.name],
          ['Pris', 'Aftales efter et gratis besøg'],
        ]
      : [
          ['Opgave', type.name],
          ...(type.noSize ? [] : [[type.sizeLabel, `${size} ${type.unit}`]]),
          [type.noSize ? 'Type' : type.matLabel, type.mats[mat][0]],
          ['Tilvalg', chosenExtras.length ? chosenExtras.join(', ') : 'Ingen'],
        ];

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
              const current = step === n;
              const done = step > n;
              const enabled = n === 1 || !!type;
              return (
                <li key={label}>
                  <button
                    type="button"
                    className={styles.tab}
                    onClick={() => goTo(n)}
                    disabled={!enabled}
                    aria-current={current ? 'step' : undefined}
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
            {step === 1 && (
              <div className={styles.stepBlock}>
                <div className={styles.stepHead}>
                  <h2>Hvilken opgave?</h2>
                  <p>Vælg den type arbejde, du vil have udført. Du ser en vejledende pris med det samme.</p>
                </div>
                <div className={styles.types}>
                  {taskTypes.map((t, i) => {
                    const from = t.noPrice
                      ? 'Pris efter besøg'
                      : t.noSize
                        ? `Fra ${formatKr(t.mats[0][1])} kr.`
                        : `Fra ${formatKr(Math.min(...t.mats.map((m) => m[1])))} kr./${t.unit}`;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        className={styles.typeCard}
                        aria-pressed={typeIndex === i}
                        onClick={() => pick(i)}
                      >
                        <span className={styles.typeIcon}>
                          <Icon name={t.icon} size={22} />
                        </span>
                        <span className={styles.typeName}>{t.name}</span>
                        <span className={styles.typeFrom}>{from}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 2 && type && (
              <div className={styles.details}>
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

                {type.mats.length > 0 && (
                  <fieldset className={styles.group}>
                    <legend className="label">{type.matLabel}</legend>
                    {type.mats.map((m, i) => (
                      <label key={m[0]} className={`${styles.option} ${mat === i ? styles.optionOn : ''}`}>
                        <input type="radio" name="materiale" checked={mat === i} onChange={() => setMat(i)} />
                        <span className={styles.radio} aria-hidden="true" />
                        <span className={styles.optionName}>{m[0]}</span>
                        <span className={styles.optionPrice}>
                          {formatKr(m[1])}–{formatKr(m[2])} kr.{type.noSize ? '' : `/${type.unit}`}
                        </span>
                      </label>
                    ))}
                  </fieldset>
                )}

                {type.extras.length > 0 && (
                  <fieldset className={styles.group}>
                    <legend className="label">Tilvalg</legend>
                    {type.extras.map((x, i) => (
                      <label key={x[0]} className={`${styles.option} ${extras[i] ? styles.optionOn : ''}`}>
                        <input
                          type="checkbox"
                          checked={!!extras[i]}
                          onChange={() => setExtras((e) => ({ ...e, [i]: !e[i] }))}
                        />
                        <span className={styles.box} aria-hidden="true">
                          {extras[i] && <Icon name="check" size={14} />}
                        </span>
                        <span className={styles.optionName}>{x[0]}</span>
                        <span className={styles.optionPrice}>{extraPrice(x)}</span>
                      </label>
                    ))}
                  </fieldset>
                )}

                <div className={styles.describe}>
                  <h2>Fortæl om opgaven</h2>
                  <Field
                    id="adresse"
                    label="Adresse på opgaven (valgfri)"
                    autoComplete="street-address"
                    placeholder="Vej, nr., postnummer"
                    value={contact.address}
                    onChange={update('address')}
                  />
                  <Field
                    id="beskrivelse"
                    label="Beskrivelse (valgfri)"
                    hint="Fx mål, materialer og hvornår arbejdet ønskes udført."
                    multiline
                    rows={5}
                    placeholder="Fx: ny terrasse på 30 m² i lærk, gerne i foråret."
                    value={contact.description}
                    onChange={update('description')}
                  />
                  <label className={styles.upload}>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(e) => setFiles(Array.from(e.target.files || []))}
                    />
                    <Icon name="camera" size={20} />
                    {files.length ? `${files.length} billede${files.length > 1 ? 'r' : ''} valgt` : 'Vedhæft billeder (valgfrit)'}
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
            )}

            {step === 3 && type && (
              <div className={styles.contactStep}>
                {range && (
                  <div className={styles.estimateMobile}>
                    <span className="label">Vejledende estimat · {type.name}</span>
                    <span className={styles.estimateBig}>{rangeText}</span>
                    <span className={styles.estimateNote}>
                      Inkl. moms, materialer og arbejdsløn. Den endelige pris får du efter et gratis besøg.
                    </span>
                  </div>
                )}

                {!sent ? (
                  <div className={styles.contactForm}>
                    <div className={styles.stepHead}>
                      <h2>Hvordan fanger jeg dig?</h2>
                      <p>Jeg ringer dig op inden for 24 timer. Felter med * skal udfyldes.</p>
                    </div>
                    <div className={styles.twoFields}>
                      <Field
                        id="navn"
                        label="Navn"
                        required
                        autoComplete="name"
                        placeholder="Dit navn"
                        value={contact.name}
                        onChange={update('name')}
                        error={errors.name}
                      />
                      <Field
                        id="telefon"
                        label="Telefonnummer"
                        required
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="00 00 00 00"
                        value={contact.phone}
                        onChange={update('phone')}
                        error={errors.phone}
                      />
                    </div>
                    <Field
                      id="email"
                      label="E-mail (valgfri)"
                      type="email"
                      autoComplete="email"
                      placeholder="dig@eksempel.dk"
                      hint="Udfyld, hvis du vil have estimatet på mail."
                      value={contact.email}
                      onChange={update('email')}
                    />
                    <span className={styles.privacy}>
                      Dine oplysninger bruges kun til at besvare din forespørgsel. Læs mere i{' '}
                      <Link href="/privatlivspolitik">privatlivspolitikken</Link>.
                    </span>
                    <div className={styles.actions}>
                      <Button size="lg" icon="arrow-right" onClick={send}>
                        Send forespørgsel
                      </Button>
                      <Button size="lg" variant="ghost" onClick={() => goTo(2)}>
                        Ret detaljer
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className={styles.thanks} role="status">
                    <span className={`label ${styles.thanksLabel}`}>
                      <Icon name="check-check" size={18} />
                      Forespørgsel sendt
                    </span>
                    <span className={styles.thanksTitle}>Tak, du hører fra mig</span>
                    <p>
                      Jeg ringer dig op inden for 24 timer for at aftale et gratis besøg.
                      {range && contact.email && ` Estimatet er sendt til ${contact.email}.`}
                    </p>
                    <div className={styles.actions}>
                      <Button variant="outline" onClick={reset}>
                        Ny forespørgsel
                      </Button>
                      <Button href="/projekter" variant="ghost">
                        Se projekter
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <aside className={styles.aside}>
            <span className={`label ${styles.asideLabel}`}>Dit estimat</span>
            <span className={styles.asideRange}>{rangeText}</span>
            <dl className={styles.summary}>
              {summary.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <span className={styles.asideNote}>Vejledende pris inkl. moms. Endelig pris efter gratis besøg.</span>
            <div className={styles.asideContact}>
              <span className="label">Hellere snakke?</span>
              <a href={site.phoneHref} className={styles.asidePhone}>
                <Icon name="phone" size={20} color="var(--orange-700)" />
                {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className={styles.asideMail}>
                <Icon name="mail" size={18} color="var(--orange-700)" />
                {site.email}
              </a>
              <span>{site.hours}</span>
              <span>
                {site.address} · CVR {site.cvr}
              </span>
            </div>
          </aside>
        </div>
      </section>

      <section className={styles.mobileInfo}>
        <h2>Kontaktoplysninger</h2>
        <dl>
          <div>
            <dt>Telefon</dt>
            <dd>
              <a href={site.phoneHref}>{site.phone}</a>
            </dd>
          </div>
          <div>
            <dt>E-mail</dt>
            <dd>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </dd>
          </div>
          <div>
            <dt>Åbningstid</dt>
            <dd>{site.hours}</dd>
          </div>
          <div>
            <dt>Adresse</dt>
            <dd>{site.address}</dd>
          </div>
          <div>
            <dt>CVR</dt>
            <dd>{site.cvr}</dd>
          </div>
        </dl>
      </section>

      <div className={styles.bar}>
        <div className={styles.barText}>
          <span>Estimat · inkl. moms</span>
          <strong>{rangeText}</strong>
        </div>
        {!type ? (
          <button type="button" className={`${styles.barButton} ${styles.barIdle}`} disabled>
            Vælg opgave
          </button>
        ) : step === 2 ? (
          <button type="button" className={styles.barButton} onClick={() => goTo(3)}>
            Næste
          </button>
        ) : step === 3 && !sent ? (
          <button type="button" className={styles.barButton} onClick={send}>
            Send
          </button>
        ) : sent ? (
          <button type="button" className={`${styles.barButton} ${styles.barOutline}`} onClick={reset}>
            Ny forespørgsel
          </button>
        ) : (
          <button type="button" className={styles.barButton} onClick={() => goTo(2)}>
            Næste
          </button>
        )}
      </div>
    </>
  );
}
