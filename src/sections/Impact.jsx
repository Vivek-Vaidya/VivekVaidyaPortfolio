import { motion } from 'framer-motion'
import { impact, publication } from '../data.js'
import SectionHeader from '../components/SectionHeader.jsx'
import styles from './Impact.module.css'

const accentMap = {
  accent: { color: 'var(--accent2)', border: 'rgba(124,106,247,0.2)', bg: 'rgba(124,106,247,0.05)' },
  teal:   { color: 'var(--teal)',    border: 'rgba(45,212,191,0.2)',   bg: 'rgba(45,212,191,0.05)' },
  amber:  { color: 'var(--amber)',   border: 'rgba(245,158,11,0.2)',   bg: 'rgba(245,158,11,0.05)' },
}

export default function Impact() {
  return (
    <section id="impact" className={styles.section}>
      <div className={styles.inner}>
        <SectionHeader label="Results" title="Measurable Impact" />

        <div className={styles.grid}>
          {impact.map((item, i) => {
            const a = accentMap[item.accent]
            return (
              <motion.div
                key={i}
                className={styles.card}
                style={{ '--c': a.color, '--b': a.border, '--bg': a.bg }}
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22,1,0.36,1] }}
              >
                <div className={styles.metric}>{item.metric}</div>
                <div className={styles.unit}>{item.unit}</div>
                <p className={styles.desc}>{item.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Publication callout */}
        <motion.div
          className={styles.pub}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.35 }}
        >
          <div className={styles.pubLabel}>📄 Research Publication</div>
          <p className={styles.pubTitle}>{publication.title}</p>
          <p className={styles.pubDesc}>{publication.description}</p>
        </motion.div>
      </div>
    </section>
  )
}
