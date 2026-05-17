import { motion } from 'framer-motion'
import { awards } from '../data.js'
import SectionHeader from '../components/SectionHeader.jsx'
import styles from './Awards.module.css'

const accentMap = {
  accent: { color: 'var(--accent2)', border: 'rgba(124,106,247,0.2)', bg: 'rgba(124,106,247,0.05)' },
  teal:   { color: 'var(--teal)',    border: 'rgba(45,212,191,0.2)',   bg: 'rgba(45,212,191,0.05)' },
  amber:  { color: 'var(--amber)',   border: 'rgba(245,158,11,0.2)',   bg: 'rgba(245,158,11,0.05)' },
  green:  { color: 'var(--green)',   border: 'rgba(55,178,77,0.2)',    bg: 'rgba(55,178,77,0.05)' },
}

export default function Awards() {
  return (
    <section id="awards" className={styles.section}>
      <div className={styles.inner}>
        <SectionHeader label="Recognitions" title="Awards & Honors" />

        <div className={styles.grid}>
          {awards.map((award, i) => {
            const a = accentMap[award.accent] || accentMap.accent
            return (
              <motion.div
                key={i}
                className={styles.card}
                style={{ '--c': a.color, '--b': a.border, '--bg': a.bg }}
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22,1,0.36,1] }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <div className={styles.iconBox}>{award.icon}</div>
                <div>
                  <h3 className={styles.title}>{award.title}</h3>
                  <p className={styles.category}>{award.category}</p>
                  <p className={styles.desc}>{award.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
