import { ArrowUp } from 'lucide-react'
import styles from './Footer.module.css'

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <span className={styles.dot} aria-hidden="true" />
          <span className={styles.status}>SYS.ONLINE</span>
          <span className={styles.sep}>·</span>
          <span className={styles.copy}>© {new Date().getFullYear()} Vivekanand Vaidya</span>
        </div>

        <div className={styles.center}>
          <span>Pune, IN</span>
          <span className={styles.sep}>·</span>
          <span>React + Vite + Telemetry UI</span>
        </div>

        <button onClick={scrollTop} className={styles.topBtn} aria-label="Back to top">
          <span>TOP</span>
          <ArrowUp size={13} />
        </button>
      </div>
    </footer>
  )
}
