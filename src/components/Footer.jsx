import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.copy}>© 2026 Vivekanand Vaidya</span>
      <span className={styles.sep}>·</span>
      <span className={styles.loc}>Pune, India</span>
      <span className={styles.sep}>·</span>
      <span className={styles.built}>Built with React + Vite</span>
    </footer>
  )
}
