import { motion } from 'framer-motion'
import { GraduationCap, BookOpen } from 'lucide-react'
import { education } from '../data.js'
import SectionHeader from '../components/SectionHeader.jsx'
import styles from './Education.module.css'

const icons = [GraduationCap, BookOpen]

export default function Education() {
  return (
    <section id="education" className={styles.section}>
      <div className={styles.inner}>
        <SectionHeader index="05" label="Credentials" title="Education" />

        <div className={styles.grid}>
          {education.map((ed, i) => {
            const Icon = icons[i % icons.length]
            return (
              <motion.div
                key={i}
                className={styles.card}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className={styles.iconBox}>
                  <Icon size={20} />
                </div>
                <div className={styles.content}>
                  <span className={styles.period}>{ed.period}</span>
                  <h3 className={styles.degree}>{ed.degree}</h3>
                  <p className={styles.institution}>{ed.institution}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
