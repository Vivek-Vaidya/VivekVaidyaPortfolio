import { motion } from 'framer-motion'
import { Trophy, Zap, Star, Lightbulb, Award } from 'lucide-react'
import { awards } from '../data.js'
import SectionHeader from '../components/SectionHeader.jsx'
import styles from './Awards.module.css'

const accentMap = {
  accent: { color: 'var(--accent2)', border: 'var(--accent-border)', soft: 'var(--accent-soft)', icon: Trophy },
  teal:   { color: 'var(--teal)',    border: 'rgba(16, 224, 196, 0.3)', soft: 'var(--teal-soft)', icon: Zap },
  amber:  { color: 'var(--amber)',   border: 'rgba(251, 191, 36, 0.3)', soft: 'var(--amber-soft)', icon: Star },
  green:  { color: 'var(--green)',   border: 'rgba(52, 211, 153, 0.3)', soft: 'var(--green-soft)', icon: Lightbulb },
}

export default function Awards() {
  return (
    <section id="awards" className={styles.section}>
      <div className={styles.inner}>
        <SectionHeader index="06" label="Recognitions" title="Awards & Honors" />

        <div className={styles.grid}>
          {awards.map((award, i) => {
            const a = accentMap[award.accent] || accentMap.accent
            const Icon = a.icon || Award
            return (
              <motion.div
                key={i}
                className={styles.card}
                style={{ '--card-c': a.color, '--card-b': a.border, '--card-soft': a.soft }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <div className={styles.iconBox}>
                  <Icon size={22} />
                </div>
                <div className={styles.content}>
                  <p className={styles.category}>{award.category}</p>
                  <h3 className={styles.title}>{award.title}</h3>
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
