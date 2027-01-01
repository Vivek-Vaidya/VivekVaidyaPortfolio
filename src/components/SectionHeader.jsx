import styles from './SectionHeader.module.css'

export default function SectionHeader({ label, title, index, center = false }) {
  return (
    <div className={`${styles.header} ${center ? styles.center : ''}`}>
      <div className={styles.kicker}>
        {index && <span className={styles.index}>{index}</span>}
        {index && <span className={styles.sep}>·</span>}
        <span>{label}</span>
      </div>
      <h2 className={styles.title}>{title}</h2>
    </div>
  )
}
