import Button from '@/components/ui/Button';
import Field from '@/components/ui/Field';
import Icon from '@/components/ui/Icon';
import styles from './QuoteForm.module.css';

export default function TrinKontakt({ goTo }) {
  return (
    <div className={styles.contactForm}>
      <div className={styles.stepHead}>
        <h2>Hvordan fanger jeg dig?</h2>
        <p>Jeg ringer dig op inden for 24 timer. Felter med * skal udfyldes.</p>
      </div>
      <div className={styles.twoFields}>
        <Field id="navn" name="navn" label="Navn" required autoComplete="name" placeholder="Dit navn" />
        <Field
          id="telefon"
          name="telefon"
          label="Telefonnummer"
          required
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="00 00 00 00"
          pattern="[0-9 +]{8,}"
          title="Skriv et telefonnummer på 8 cifre."
        />
      </div>
      <Field
        id="email"
        name="email"
        label="E-mail (valgfri)"
        type="email"
        autoComplete="email"
        placeholder="dig@eksempel.dk"
        hint="Udfyld, hvis du vil have estimatet på mail."
      />
      <span className={styles.privacy}>
        Dine oplysninger bruges kun til at besvare din forespørgsel. Læs mere i{' '}
        <a href="#">privatlivspolitikken</a>.
      </span>
      <div className={styles.actions}>
        <Button type="submit" size="lg" icon="arrow-right">
          Send forespørgsel
        </Button>
        <Button size="lg" variant="ghost" onClick={() => goTo(2)}>
          Ret detaljer
        </Button>
      </div>
    </div>
  );
}

export function Tak({ email, onReset }) {
  return (
    <div className={styles.thanks} role="status">
      <span className={`label ${styles.thanksLabel}`}>
        <Icon name="check-check" size={18} />
        Forespørgsel sendt
      </span>
      <span className={styles.thanksTitle}>Tak, du hører fra mig</span>
      <p>
        Jeg ringer dig op inden for 24 timer for at aftale et gratis besøg.
        {email && ` Estimatet er sendt til ${email}.`}
      </p>
      <div className={styles.actions}>
        <Button variant="outline" onClick={onReset}>
          Ny forespørgsel
        </Button>
        <Button href="/projekter" variant="ghost">
          Se projekter
        </Button>
      </div>
    </div>
  );
}
