import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Calendar, ChevronDown, ChevronUp, Briefcase, Clock } from 'lucide-react'
import { experience } from '../data.js'
import {
  formatDuration,
  formatPeriod,
  getRoleMonths,
  getTotalExperienceMonths,
} from '../utils/dateUtils.js'
import SectionHeader from '../components/SectionHeader.jsx'
import styles from './Experience.module.css'

const accentMap = {
  accent: { color: 'var(--accent)', soft: 'var(--accent-soft)', border: 'var(--accent-border)' },
  teal:   { color: 'var(--teal)',   soft: 'var(--teal-soft)',   border: 'rgba(16, 224, 196, 0.3)' },
  amber:  { color: 'var(--amber)',  soft: 'var(--amber-soft)',  border: 'rgba(251, 191, 36, 0.3)' },
}

export default function Experience() {
  const [expanded, setExpanded] = useState('adp-analyst')

  const { totalLabel, adpLabel, computedJobs } = useMemo(() => {
    const now = new Date()
    const totalMonths = getTotalExperienceMonths(experience, now)
    const adpMonths = getTotalExperienceMonths(
      experience.filter(j => j.company === 'ADP'),
      now
    )
    const jobs = experience.map(job => ({
      ...job,
      period: formatPeriod(job.startDate, job.endDate),
      duration: formatDuration(getRoleMonths(job.startDate, job.endDate, now)),
    }))
    return {
      totalLabel: formatDuration(totalMonths),
      adpLabel: formatDuration(adpMonths),
      computedJobs: jobs,
    }
  }, [])

  return (
    <section id="experience" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.headerRow}>
          <SectionHeader index="01" label="Career Pipeline" title="Experience" />

          <div className={styles.summaryBadges}>
            <span className={styles.summaryBadge}>
              <Clock size={12} />
              <span className={styles.badgeKey}>TOTAL</span>
              <span className={styles.badgeVal}>{totalLabel}</span>
            </span>
            <span className={`${styles.summaryBadge} ${styles.summaryBadgeAccent}`}>
              <span className={styles.badgeKey}>ADP</span>
              <span className={styles.badgeVal}>{adpLabel}</span>
            </span>
          </div>
        </div>

        <div className={styles.timeline}>
          {computedJobs.map((job, i) => {
            const isOpen = expanded === job.id
            const theme = accentMap[job.accent] || accentMap.accent

            return (
              <motion.div
                key={job.id}
                className={styles.row}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  '--card-accent': theme.color,
                  '--card-soft': theme.soft,
                  '--card-border': theme.border,
                }}
              >
                {/* Pipeline timeline node */}
                <div className={styles.nodeCol} aria-hidden="true">
                  <div className={`${styles.node} ${isOpen ? styles.nodeActive : ''}`}>
                    <Briefcase size={13} />
                  </div>
                </div>

                {/* Expandable glass card */}
                <div className={`${styles.card} ${isOpen ? styles.cardOpen : ''}`}>
                  <button
                    className={styles.header}
                    onClick={() => setExpanded(isOpen ? null : job.id)}
                    aria-expanded={isOpen}
                  >
                    <div className={styles.headerTop}>
                      <div className={styles.headerLeft}>
                        <span className={styles.company}>{job.company}</span>
                        <span className={styles.typeBadge}>{job.type}</span>
                      </div>
                      <div className={styles.headerRight}>
                        <span className={styles.duration}>{job.duration}</span>
                        <span className={styles.toggleIcon}>
                          {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                        </span>
                      </div>
                    </div>

                    <div className={styles.roleLine}>
                      <h3 className={styles.role}>{job.role}</h3>
                      <div className={styles.meta}>
                        <span><Calendar size={12} />{job.period}</span>
                        <span><MapPin size={12} />{job.location}</span>
                      </div>
                    </div>
                  </button>

                  <motion.div
                    initial={false}
                    animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                    transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div className={styles.body}>
                      <p className={styles.desc}>{job.description}</p>
                      <ul className={styles.highlights}>
                        {job.highlights.map((h, idx) => (
                          <li key={idx}>
                            <span className={styles.bullet} />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                      <div className={styles.tags}>
                        {job.tags.map(t => (
                          <span key={t} className={styles.tag}>{t}</span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
