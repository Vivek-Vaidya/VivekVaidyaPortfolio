import { motion } from 'framer-motion'
import { education } from '../data.js'
import SectionHeader from '../components/SectionHeader.jsx'
import styles from './Education.module.css'

export default function Education() {
  return (
    <section id="education" className={styles.section}>
      <div className={styles.inner}>
        <SectionHeader label="Academic" title="Education" />

        <div className={styles.list}>
          {education.map((ed, i) => (
            <motion.div
              key={i}
              className={styles.card}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22,1,0.36,1] }}
            >
              <div className={styles.iconBox}>{ed.icon}</div>
              <div>
                <h3 className={styles.degree}>{ed.degree}</h3>
                <p className={styles.institution}>{ed.institution}</p>
                <p className={styles.period}>{ed.period}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
