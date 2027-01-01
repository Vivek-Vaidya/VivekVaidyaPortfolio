import { ArrowUp } from 'lucide-react'
import styles from './Footer.module.css'

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.copy}>
          © {new Date().getFullYear()} Vivekanand Vaidya
          <span className={styles.sep}>·</span>
          Pune, India
        </span>

        <button onClick={scrollTop} className={styles.topBtn} aria-label="Back to top">
          <span>Back to top</span>
          <ArrowUp size={13} />
        </button>
      </div>
    </footer>
  )
}
