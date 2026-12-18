import styles from './Field.module.css';

export default function Field({ id, label, required, hint, multiline, ...inputProps }) {
  const hintId = hint ? `${id}-hint` : undefined;
  const Control = multiline ? 'textarea' : 'input';

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {required && <span className={styles.req}> *</span>}
      </label>
      <Control
        id={id}
        className={`${styles.control} ${multiline ? styles.textarea : ''}`}
        aria-describedby={hintId}
        required={required}
        {...inputProps}
      />
      {hint && (
        <span id={hintId} className={styles.hint}>
          {hint}
        </span>
      )}
    </div>
  );
}
