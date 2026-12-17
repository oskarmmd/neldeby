import Icon from '@/components/ui/Icon';
import { formatKr, taskTypes } from '@/data/kontakt';
import styles from './QuoteForm.module.css';

function fromPrice(t) {
  if (t.noPrice) return 'Pris efter besøg';
  return `Fra ${formatKr(t.price[0])} kr./${t.unit}`;
}

export default function TrinOpgave({ typeIndex, onPick }) {
  return (
    <div className={styles.stepBlock}>
      <div className={styles.stepHead}>
        <h2>Hvilken opgave?</h2>
        <p>Vælg den type arbejde, du vil have udført. Du ser en vejledende pris med det samme.</p>
      </div>
      <div className={styles.types}>
        {taskTypes.map((t, i) => (
          <button
            key={t.id}
            type="button"
            className={styles.typeCard}
            aria-pressed={typeIndex === i}
            onClick={() => onPick(i)}
          >
            <span className={styles.typeIcon}>
              <Icon name={t.icon} size={22} />
            </span>
            <span className={styles.typeName}>{t.name}</span>
            <span className={styles.typeFrom}>{fromPrice(t)}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
