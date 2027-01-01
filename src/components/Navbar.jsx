import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { Menu, X, Sun, Moon, Terminal } from 'lucide-react'
import styles from './Navbar.module.css'

const links = [
  { label: 'Experience', href: '#experience', idx: '01' },
  { label: 'Projects', href: '#projects', idx: '02' },
  { label: 'Skills', href: '#skills', idx: '03' },
  { label: 'Impact', href: '#impact', idx: '04' },
  { label: 'Education', href: '#education', idx: '05' },
  { label: 'Awards', href: '#awards', idx: '06' },
  { label: 'Contact', href: '#contact', idx: '07' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [isLight, setIsLight] = useState(false)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })

  useEffect(() => {
    const saved = localStorage.getItem('theme')
    if (saved === 'light') {
      setIsLight(true)
      document.documentElement.classList.add('light')
    }
  }, [])

  const toggleTheme = () => {
    setIsLight(prev => {
      const next = !prev
      if (next) {
        document.documentElement.classList.add('light')
        localStorage.setItem('theme', 'light')
      } else {
        document.documentElement.classList.remove('light')
        localStorage.setItem('theme', 'dark')
      }
      return next
    })
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.nav
        className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Scroll progress pipeline rail */}
        <motion.div className={styles.progressRail} style={{ scaleX }} />

        <a href="#" className={styles.logo} onClick={e => handleNav(e, '#')}>
          <span className={styles.logoImgWrap}>
            <img src="./Images/profile-avatar.jpg" alt="Vivekanand Vaidya" className={styles.logoImg} />
          </span>
          <span className={styles.logoText}>
            Vivekanand<span className={styles.logoMuted}> Vaidya</span>
          </span>
          <span className={styles.logoStatus} aria-hidden="true" />
        </a>

        <ul className={styles.links}>
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} onClick={e => handleNav(e, l.href)}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <button
            onClick={toggleTheme}
            className={styles.themeBtn}
            aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
            title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {isLight ? <Moon size={16} /> : <Sun size={16} />}
          </button>

          <a href="#contact" onClick={e => handleNav(e, '#contact')} className={styles.ctaBtn}>
            <Terminal size={13} />
            Connect
          </a>

          <button
            className={styles.menuBtn}
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className={styles.mobileMenu}
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22 }}
          >
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={e => handleNav(e, l.href)} className={styles.mobileLink}>
                <span className={styles.mobileIdx}>{l.idx}</span>
                <span>{l.label}</span>
              </a>
            ))}
            <a href="#contact" onClick={e => handleNav(e, '#contact')} className={styles.mobileHire}>
              Initialize Contact →
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
