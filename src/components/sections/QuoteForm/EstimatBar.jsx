import styles from './QuoteForm.module.css';

export default function EstimatBar({ rangeText, action }) {
  const virker = action.onClick || action.submit;
  const classes = [styles.barButton, !virker && styles.barIdle, action.outline && styles.barOutline]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={styles.bar}>
      <div className={styles.barText}>
        <span>Estimat · inkl. moms</span>
        <strong>{rangeText}</strong>
      </div>
      <button
        type={action.submit ? 'submit' : 'button'}
        form={action.submit ? 'tilbud' : undefined}
        className={classes}
        onClick={action.onClick}
        disabled={!virker}
      >
        {action.label}
      </button>
    </div>
  );
}
