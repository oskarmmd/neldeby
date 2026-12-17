import Icon from './Icon';
import styles from './Accordion.module.css';

export default function Accordion({ items }) {
  return (
    <div className={styles.accordion}>
      {items.map((item, i) => (
        <details key={item.q} name="faq" open={i === 0} className={styles.item}>
          <summary className={styles.question}>
            <span>{item.q}</span>
            <Icon name="plus" size={20} className={styles.sign} />
          </summary>
          <p className={styles.answer}>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
