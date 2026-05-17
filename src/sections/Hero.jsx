import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { Mail, Linkedin, Github, ArrowDown, FileText } from 'lucide-react'
import { profile, stats } from '../data.js'
import styles from './Hero.module.css'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
})

export default function Hero() {
  const scrollDown = () =>
    document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className={styles.hero}>
      {/* Background orbs */}
      <div className={styles.orb1} />
      <div className={styles.orb2} />
      <div className={styles.grid} />

      <div className={styles.inner}>
        {/* Left Column - Profile Picture */}
        <motion.div className={styles.leftCol} {...fadeUp(0.05)}>
          <div className={styles.profilePicWrapper}>
            <div className={styles.picAccent} />
            <img src="./Images/IMG-20260114-WA0094.jpg" alt="Vivek Vaidya" className={styles.profilePic} />
          </div>
        </motion.div>

        {/* Right Column - Content */}
        <div className={styles.rightCol}>
          {/* Tag */}
          <motion.div className={styles.tag} {...fadeUp(0.1)}>
            <span className={styles.tagDot} />
            Available for new opportunities
          </motion.div>

          {/* Name */}
          <motion.h1 className={styles.name} {...fadeUp(0.2)}>
            {profile.name.split(' ').map((word, i) => (
              <span key={i} className={i === 1 ? styles.nameItalic : ''}>
                {word}
                {i === 0 ? <br /> : ''}
              </span>
            ))}
          </motion.h1>

          {/* Animated roles */}
          <motion.div className={styles.roles} {...fadeUp(0.35)}>
            <TypeAnimation
              sequence={profile.roles.flatMap(r => [r, 2200])}
              wrapper="span"
              speed={55}
              repeat={Infinity}
            />
          </motion.div>

          {/* Summary */}
          <motion.p className={styles.summary} {...fadeUp(0.45)}>
            {profile.summary}
          </motion.p>

          {/* Progress Bars */}
          <motion.div className={styles.progressSection} {...fadeUp(0.5)}>
            <div className={styles.progressItem}>
              <div className={styles.progressHeader}>
                <span>Data Engineering</span>
                <span>95%</span>
              </div>
              <div className={styles.progressBar}><motion.div initial={{ width: 0 }} whileInView={{ width: '95%' }} transition={{ duration: 1, delay: 0.5 }} className={styles.progressFill} style={{ background: 'var(--accent)' }} /></div>
            </div>
            <div className={styles.progressItem}>
              <div className={styles.progressHeader}>
                <span>BI & Analytics</span>
                <span>90%</span>
              </div>
              <div className={styles.progressBar}><motion.div initial={{ width: 0 }} whileInView={{ width: '90%' }} transition={{ duration: 1, delay: 0.6 }} className={styles.progressFill} style={{ background: 'var(--teal)' }} /></div>
            </div>
            <div className={styles.progressItem}>
              <div className={styles.progressHeader}>
                <span>AI Automation</span>
                <span>85%</span>
              </div>
              <div className={styles.progressBar}><motion.div initial={{ width: 0 }} whileInView={{ width: '85%' }} transition={{ duration: 1, delay: 0.7 }} className={styles.progressFill} style={{ background: 'var(--amber)' }} /></div>
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div className={styles.ctas} {...fadeUp(0.55)}>
            <a href={`mailto:${profile.email}`} className={`${styles.btn} ${styles.btnPrimary}`}>
              <Mail size={15} />
              Get in Touch
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className={`${styles.btn} ${styles.btnOutline}`}>
              <Linkedin size={15} />
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className={`${styles.btn} ${styles.btnOutline}`}>
              <Github size={15} />
              GitHub
            </a>
            <a href="./resume.pdf" download="Vivek_Vaidya_Resume.pdf" className={`${styles.btn} ${styles.btnOutline}`}>
              <FileText size={15} />
              Resume
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div className={styles.statsRow} {...fadeUp(0.7)}>
            {stats.map((s, i) => (
              <div key={i} className={styles.stat}>
                <span className={styles.statNum}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.button
        className={styles.scrollHint}
        onClick={scrollDown}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        aria-label="Scroll down"
      >
        <ArrowDown size={16} />
        <span>scroll</span>
      </motion.button>
    </section>
  )
}
