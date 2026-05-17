import styles from './SectionHeader.module.css'

export default function SectionHeader({ label, title, center = false }) {
  return (
    <div className={`${styles.header} ${center ? styles.center : ''}`}>
      <div className={styles.label}>{label}</div>
      <h2 className={styles.title}>{title}</h2>
    </div>
  )
}
