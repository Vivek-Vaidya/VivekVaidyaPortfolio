import styles from './SectionHeader.module.css'

export default function SectionHeader({ label, title, index, center = false }) {
  return (
    <div className={`${styles.header} ${center ? styles.center : ''}`}>
      <div className={styles.labelRow}>
        <span className={styles.badge}>
          {index && <span className={styles.index}>{index}</span>}
          {index && <span className={styles.slash}>//</span>}
          <span>{label}</span>
        </span>
      </div>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.accentBar} aria-hidden="true" />
    </div>
  )
}
