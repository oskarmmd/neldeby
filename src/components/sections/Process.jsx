import { steps } from '@/data/home';
import styles from './Process.module.css';

export default function Process() {
  return (
    <section className={styles.process}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.intro}>
          <h2>Fra første samtale til færdigt resultat</h2>
          <p>Fire faste trin, så du ved, hvad der skal ske, hvad det koster, og hvornår arbejdet er færdigt.</p>
        </div>

        <ol className={styles.steps}>
          {steps.map((step) => (
            <li key={step.n} className={styles.step}>
              <span className={styles.number}>{step.n}</span>
              <div className={styles.body}>
                <h3>
                  {step.title} <span>· {step.benefit}</span>
                </h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
