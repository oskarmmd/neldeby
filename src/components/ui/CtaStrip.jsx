import Button from './Button';
import styles from './CtaStrip.module.css';

export default function CtaStrip({ text, secondary }) {
  return (
    <div className={`container ${styles.wrap}`}>
      <div className={styles.strip}>
        <p>{text}</p>
        <div className={styles.buttons}>
          <Button href="/kontakt" size="lg" icon="arrow-right">
            Få et gratis tilbud
          </Button>
          {secondary && (
            <Button href={secondary.href} size="lg" variant="outline">
              {secondary.label}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
