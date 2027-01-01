import { motion } from 'framer-motion'
import { BarChart3, Workflow, Cloud, Bot, LineChart, Wrench, Cpu } from 'lucide-react'
import { skills } from '../data.js'
import SectionHeader from '../components/SectionHeader.jsx'
import styles from './Skills.module.css'

const iconMap = {
  'Business Intelligence': BarChart3,
  'Data Engineering & ETL': Workflow,
  'Cloud & DevOps': Cloud,
  'AI & Automation': Bot,
  'Finance & FP&A': LineChart,
  'Tools & Platforms': Wrench,
}

const colorCycle = [
  { color: 'var(--accent)', soft: 'var(--accent-soft)', border: 'var(--accent-border)' },
  { color: 'var(--indigo2)', soft: 'var(--indigo-soft)', border: 'rgba(129, 140, 248, 0.3)' },
  { color: 'var(--teal)', soft: 'var(--teal-soft)', border: 'rgba(16, 224, 196, 0.3)' },
]

export default function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <div className={styles.inner}>
        <SectionHeader index="03" label="Tech Matrix" title="Skills & Technologies" />

        <div className={styles.grid}>
          {skills.map((s, i) => {
            const Icon = iconMap[s.category] || Cpu
            const theme = colorCycle[i % colorCycle.length]

            return (
              <motion.div
                key={s.category}
                className={styles.card}
                style={{ '--s-c': theme.color, '--s-soft': theme.soft, '--s-b': theme.border }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <div className={styles.topRow}>
                  <div className={styles.iconBox}>
                    <Icon size={19} />
                  </div>
                  <span className={styles.code}>SYS.0{i + 1}</span>
                </div>

                <h3 className={styles.category}>{s.category}</h3>

                <div className={styles.chips}>
                  {s.items.map(item => (
                    <span key={item} className={styles.chip}>{item}</span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
