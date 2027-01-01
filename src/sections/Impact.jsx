import { motion } from 'framer-motion'
import { FileText } from 'lucide-react'
import { impact, publication } from '../data.js'
import SectionHeader from '../components/SectionHeader.jsx'
import styles from './Impact.module.css'

const accentMap = {
  accent: { color: 'var(--accent2)', border: 'var(--accent-border)', soft: 'var(--accent-soft)' },
  teal:   { color: 'var(--teal)',    border: 'rgba(16, 224, 196, 0.3)', soft: 'var(--teal-soft)' },
  amber:  { color: 'var(--amber)',   border: 'rgba(251, 191, 36, 0.3)', soft: 'var(--amber-soft)' },
}

export default function Impact() {
  return (
    <section id="impact" className={styles.section}>
      <div className={styles.inner}>
        <SectionHeader index="04" label="Telemetry" title="Measurable Impact" />

        <div className={styles.grid}>
          {impact.map((item, i) => {
            const a = accentMap[item.accent] || accentMap.accent
            return (
              <motion.div
                key={i}
                className={styles.card}
                style={{ '--c': a.color, '--b': a.border, '--soft': a.soft }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className={styles.cardTop}>
                  <span className={styles.unit}>{item.unit}</span>
                  <span className={styles.kpiIdx}>KPI.0{i + 1}</span>
                </div>
                <div className={styles.metric}>{item.metric}</div>
                <p className={styles.desc}>{item.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Publication dossier */}
        <motion.div
          className={styles.pub}
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.2 }}
        >
          <div className={styles.pubIcon}>
            <FileText size={20} />
          </div>
          <div>
            <div className={styles.pubLabel}>PUBLISHED_RESEARCH.PDF</div>
            <p className={styles.pubTitle}>{publication.title}</p>
            <p className={styles.pubDesc}>{publication.description}</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
