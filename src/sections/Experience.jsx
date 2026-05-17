import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Calendar, ChevronDown, ChevronUp } from 'lucide-react'
import { experience } from '../data.js'
import SectionHeader from '../components/SectionHeader.jsx'
import styles from './Experience.module.css'

const accentMap = {
  accent: 'var(--accent)',
  teal: 'var(--teal)',
  amber: 'var(--amber)',
}

export default function Experience() {
  const [expanded, setExpanded] = useState('adp-analyst')

  return (
    <section id="experience" className={styles.section}>
      <div className={styles.inner}>
        <SectionHeader label="Career" title="Experience" />

        <div className={styles.list}>
          {experience.map((job, i) => {
            const isOpen = expanded === job.id
            const color = accentMap[job.accent] || 'var(--accent)'

            return (
              <motion.div
                key={job.id}
                className={`${styles.card} ${isOpen ? styles.cardOpen : ''}`}
                initial={{ opacity: 0, x: -28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22,1,0.36,1] }}
                style={{ '--card-accent': color }}
              >
                {/* Top bar */}
                <button
                  className={styles.header}
                  onClick={() => setExpanded(isOpen ? null : job.id)}
                  aria-expanded={isOpen}
                >
                  <div className={styles.headerLeft}>
                    <span className={styles.company}>{job.company}</span>
                    <span className={styles.typeBadge}>{job.type}</span>
                  </div>
                  <div className={styles.headerRight}>
                    <span className={styles.duration}>{job.duration}</span>
                    {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                </button>

                <div className={styles.roleLine}>
                  <h3 className={styles.role}>{job.role}</h3>
                  <div className={styles.meta}>
                    <span><Calendar size={12} />{job.period}</span>
                    <span><MapPin size={12} />{job.location}</span>
                  </div>
                </div>

                {/* Expandable body */}
                <motion.div
                  className={styles.body}
                  initial={false}
                  animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.38, ease: [0.22,1,0.36,1] }}
                  style={{ overflow: 'hidden' }}
                >
                  <p className={styles.desc}>{job.description}</p>
                  <ul className={styles.highlights}>
                    {job.highlights.map((h, idx) => (
                      <li key={idx}>
                        <span className={styles.bullet} />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className={styles.tags}>
                    {job.tags.map(t => (
                      <span key={t} className={styles.tag}>{t}</span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
