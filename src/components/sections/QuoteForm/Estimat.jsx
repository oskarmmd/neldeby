import Icon from '@/components/ui/Icon';
import { site } from '@/data/site';
import styles from './QuoteForm.module.css';

function summaryRows(type, size) {
  if (!type) return [['Opgave', '–']];
  if (type.noPrice) {
    return [
      ['Opgave', type.name],
      ['Pris', 'Aftales efter et gratis besøg'],
    ];
  }
  return [
    ['Opgave', type.name],
    [type.sizeLabel, `${size} ${type.unit}`],
  ];
}

export default function Estimat({ type, size, rangeText }) {
  return (
    <aside className={styles.aside} aria-label="Dit estimat">
      <span className={`label ${styles.asideLabel}`}>Dit estimat</span>
      <span className={styles.asideRange}>{rangeText}</span>
      <dl className={styles.summary}>
        {summaryRows(type, size).map(([k, v]) => (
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
  );
}
