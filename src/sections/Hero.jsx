import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { Mail, Linkedin, Github, ArrowDown, FileText, Activity, Zap, ShieldCheck } from 'lucide-react'
import { profile, getStats, annualHoursSaved } from '../data.js'
import DataPipeline from '../components/DataPipeline.jsx'
import styles from './Hero.module.css'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay },
})

const coreMetrics = [
  { label: 'Data Engineering & ETL', pct: 95, color: 'var(--accent)' },
  { label: 'BI & Analytics Systems', pct: 90, color: 'var(--teal)' },
  { label: 'AI & Workflow Automation', pct: 85, color: 'var(--indigo2)' },
]

export default function Hero() {
  const scrollDown = () =>
    document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })

  const stats = useMemo(() => getStats(new Date()), [])

  const [firstName, ...rest] = profile.name.split(' ')
  const lastName = rest.join(' ')

  return (
    <section className={styles.hero}>
      {/* Ambient glows */}
      <div className={styles.orb1} aria-hidden="true" />
      <div className={styles.orb2} aria-hidden="true" />
      <div className={styles.orb3} aria-hidden="true" />

      <div className={styles.inner}>
        {/* Left Column — Futuristic HUD Portrait */}
        <motion.div className={styles.leftCol} {...fadeUp(0.08)}>
          <div className={styles.portraitStage}>
            {/* Decorative corner brackets */}
            <span className={`${styles.bracket} ${styles.bTL}`} aria-hidden="true" />
            <span className={`${styles.bracket} ${styles.bTR}`} aria-hidden="true" />
            <span className={`${styles.bracket} ${styles.bBL}`} aria-hidden="true" />
            <span className={`${styles.bracket} ${styles.bBR}`} aria-hidden="true" />

            <div className={styles.profilePicWrapper}>
              <div className={styles.scanLine} aria-hidden="true" />
              <img
                src="./Images/profile-hero.jpg"
                alt="Vivekanand Vaidya"
                className={styles.profilePic}
              />
              <div className={styles.picBottomBar}>
                <span className={styles.picDot} />
                <span>NODE_ID: VV-PUNE-01</span>
              </div>
            </div>

            {/* Floating telemetry chips */}
            <motion.div
              className={`${styles.floatChip} ${styles.chipTop}`}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Activity size={13} className={styles.chipCyan} />
              <span>ETL: ACTIVE</span>
            </motion.div>

            <motion.div
              className={`${styles.floatChip} ${styles.chipBottom}`}
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            >
              <Zap size={13} className={styles.chipAmber} />
              <span>{annualHoursSaved} HRS/YR SAVED</span>
            </motion.div>

            <div className={styles.chipBadge}>
              <ShieldCheck size={12} />
              <span>CLOUD READY</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column — Identity & Telemetry */}
        <div className={styles.rightCol}>
          <motion.div className={styles.tag} {...fadeUp(0.12)}>
            <span className={styles.tagDot} />
            <span>SYSTEM.ONLINE</span>
            <span className={styles.tagSep}>/</span>
            <span>Open to Opportunities</span>
          </motion.div>

          <motion.h1 className={styles.name} {...fadeUp(0.2)}>
            <span className={styles.nameFirst}>{firstName}</span>
            <br />
            <span className={styles.nameGradient}>{lastName}</span>
          </motion.h1>

          <motion.div className={styles.roles} {...fadeUp(0.32)}>
            <span className={styles.prompt}>&gt;_</span>
            <TypeAnimation
              sequence={profile.roles.flatMap(r => [r, 2200])}
              wrapper="span"
              speed={55}
              repeat={Infinity}
            />
          </motion.div>

          <motion.p className={styles.summary} {...fadeUp(0.4)}>
            {profile.summary}
          </motion.p>

          {/* Core capability telemetry meters */}
          <motion.div className={styles.progressPanel} {...fadeUp(0.46)}>
            {coreMetrics.map((m, idx) => (
              <div key={m.label} className={styles.progressItem}>
                <div className={styles.progressHeader}>
                  <span>{m.label}</span>
                  <span style={{ color: m.color }}>{m.pct}%</span>
                </div>
                <div className={styles.progressBar}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${m.pct}%` }}
                    transition={{ duration: 1, delay: 0.5 + idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className={styles.progressFill}
                    style={{
                      background: `linear-gradient(90deg, ${m.color}, var(--accent2))`,
                      boxShadow: `0 0 12px ${m.color}`,
                    }}
                  />
                </div>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div className={styles.ctas} {...fadeUp(0.52)}>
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

          {/* KPI Strip */}
          <motion.div className={styles.statsRow} {...fadeUp(0.6)}>
            {stats.map((s, i) => (
              <div key={i} className={styles.stat}>
                <span className={styles.statNum}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Interactive animated Data Engineering pipeline */}
      <DataPipeline />

      {/* Scroll hint */}
      <motion.button
        className={styles.scrollHint}
        onClick={scrollDown}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        aria-label="Scroll to experience"
      >
        <span>scroll</span>
        <ArrowDown size={14} />
      </motion.button>
    </section>
  )
}
