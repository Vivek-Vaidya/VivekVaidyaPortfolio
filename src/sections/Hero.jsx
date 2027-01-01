import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { Mail, Linkedin, Github, ArrowRight, FileText, MapPin } from 'lucide-react'
import { profile, getStats } from '../data.js'
import DataPipeline from '../components/DataPipeline.jsx'
import styles from './Hero.module.css'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay },
})

export default function Hero() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  const stats = useMemo(() => getStats(new Date()), [])

  const [firstName, ...rest] = profile.name.split(' ')
  const lastName = rest.join(' ')

  return (
    <section className={styles.hero}>
      <div className={styles.orb1} aria-hidden="true" />
      <div className={styles.orb2} aria-hidden="true" />

      <div className={styles.inner}>
        {/* Left Column — Clean Studio Headshot */}
        <motion.div className={styles.leftCol} {...fadeUp(0.06)}>
          <div className={styles.portraitWrap}>
            <div className={styles.profilePicFrame}>
              <img
                src="./Images/profile-hero.jpg"
                alt="Vivekanand Vaidya"
                className={styles.profilePic}
              />
            </div>
            <div className={styles.availabilityPill}>
              <span className={styles.statusDot} />
              <span>Available</span>
              <span className={styles.pillSep}>·</span>
              <MapPin size={11} />
              <span>Pune, IN</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column — Crisp Identity, CTAs & KPIs */}
        <div className={styles.rightCol}>
          <motion.div className={styles.eyebrow} {...fadeUp(0.1)}>
            <span>Data Engineer</span>
            <span className={styles.eyebrowDot}>·</span>
            <span>FP&amp;A Transformation</span>
          </motion.div>

          <motion.h1 className={styles.name} {...fadeUp(0.16)}>
            <span className={styles.nameFirst}>{firstName} </span>
            <span className={styles.nameGradient}>{lastName}</span>
          </motion.h1>

          <motion.div className={styles.roles} {...fadeUp(0.24)}>
            <TypeAnimation
              sequence={profile.roles.flatMap(r => [r, 2200])}
              wrapper="span"
              speed={55}
              repeat={Infinity}
            />
          </motion.div>

          <motion.p className={styles.summary} {...fadeUp(0.32)}>
            {profile.summary}
          </motion.p>

          {/* Focused CTAs + subtle social icon buttons */}
          <motion.div className={styles.ctaRow} {...fadeUp(0.4)}>
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className={`${styles.btn} ${styles.btnPrimary}`}
            >
              <span>View Projects</span>
              <ArrowRight size={15} />
            </button>
            <a href={`mailto:${profile.email}`} className={`${styles.btn} ${styles.btnOutline}`}>
              <Mail size={14} />
              <span>Get in Touch</span>
            </a>
            <a href="./resume.pdf" download="Vivek_Vaidya_Resume.pdf" className={styles.textLink}>
              <FileText size={14} />
              <span>Resume</span>
            </a>

            <div className={styles.socials}>
              <a href={profile.github} target="_blank" rel="noreferrer" className={styles.iconLink} aria-label="GitHub">
                <Github size={17} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className={styles.iconLink} aria-label="LinkedIn">
                <Linkedin size={17} />
              </a>
            </div>
          </motion.div>

          {/* Clean unboxed KPI row */}
          <motion.div className={styles.statsRow} {...fadeUp(0.48)}>
            {stats.map((s, i) => (
              <div key={i} className={styles.stat}>
                <span className={styles.statNum}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Sleek animated pipeline rail */}
      <DataPipeline />
    </section>
  )
}
