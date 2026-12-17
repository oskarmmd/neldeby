import Image from 'next/image';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import styles from './Admin.module.css';

export default function ProjektListe({ projects, loaded, onAdd, onRemove }) {
  return (
    <section className={styles.section} aria-labelledby="projekter-titel">
      <div className={styles.sectionHead}>
        <h2 id="projekter-titel" className={styles.heading}>
          Projekter
        </h2>
        {loaded && <span className="label">{projects.length} på siden</span>}
      </div>

      <Button size="lg" fullWidth icon="plus" onClick={onAdd}>
        Tilføj projekt
      </Button>

      {loaded && projects.length === 0 && <p className={styles.muted}>Der er ingen projekter på siden endnu.</p>}

      {projects.length > 0 && (
        <ul className={styles.list}>
          {projects.map((p) => (
            <li key={p.id} className={styles.row}>
              <span className={styles.thumb}>
                <Image src={p.billede} alt="" fill sizes="72px" />
              </span>
              <span className={styles.rowText}>
                <span className={styles.rowTitle}>{p.titel}</span>
                <span className={styles.rowMeta}>
                  {p.type}
                  {p.omraade ? ` · ${p.omraade}` : ''}
                </span>
              </span>
              <button type="button" className={styles.delete} aria-label={`Slet ${p.titel}`} onClick={() => onRemove(p)}>
                <Icon name="trash" size={20} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
