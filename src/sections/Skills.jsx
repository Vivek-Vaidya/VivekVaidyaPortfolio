import { motion } from 'framer-motion'
import { skills } from '../data.js'
import SectionHeader from '../components/SectionHeader.jsx'
import styles from './Skills.module.css'

export default function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <div className={styles.inner}>
        <SectionHeader label="Toolkit" title="Skills & Technologies" />

        <div className={styles.grid}>
          {skills.map((s, i) => (
            <motion.div
              key={s.category}
              className={styles.card}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22,1,0.36,1] }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <div className={styles.icon}>{s.icon}</div>
              <h3 className={styles.category}>{s.category}</h3>
              <ul className={styles.items}>
                {s.items.map(item => (
                  <li key={item} className={styles.item}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
