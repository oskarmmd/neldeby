import styles from './Notice.module.css';

export default function Notice({ text }) {
  if (!text?.trim()) return null;

  return (
    <div className={styles.notice} data-notice>
      <p className={`container ${styles.text}`}>{text}</p>
    </div>
  );
}
