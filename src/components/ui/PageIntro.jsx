import styles from './PageIntro.module.css';

export default function PageIntro({ label, title, children }) {
  return (
    <section className={styles.intro}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.text}>
          {label && <span className={`label ${styles.label}`}>{label}</span>}
          <h1>{title}</h1>
          {children && <div className={styles.lead}>{children}</div>}
        </div>
      </div>
    </section>
  );
}
