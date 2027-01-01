import { motion } from 'framer-motion'
import { Database, Cpu, GitBranch, BarChart3 } from 'lucide-react'
import { annualHoursSaved } from '../data.js'
import styles from './DataPipeline.module.css'

const stages = [
  { label: 'Ingest', tools: 'Alteryx · SQL', icon: Database, color: 'var(--accent)' },
  { label: 'Transform', tools: 'Databricks · Python', icon: Cpu, color: 'var(--indigo2)' },
  { label: 'Orchestrate', tools: 'Jenkins · CI/CD', icon: GitBranch, color: 'var(--teal)' },
  { label: 'Serve', tools: 'Power BI · AI', icon: BarChart3, color: 'var(--amber)' },
]

export default function DataPipeline() {
  return (
    <motion.div
      className={styles.wrapper}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Data engineering pipeline architecture"
    >
      <div className={styles.rail}>
        {stages.map((stage, i) => {
          const Icon = stage.icon
          return (
            <div key={stage.label} className={styles.stageGroup}>
              <div className={styles.node}>
                <span className={styles.icon} style={{ color: stage.color }}>
                  <Icon size={16} />
                </span>
                <div className={styles.meta}>
                  <span className={styles.label}>{stage.label}</span>
                  <span className={styles.tools}>{stage.tools}</span>
                </div>
              </div>

              {i < stages.length - 1 && (
                <div className={styles.connector} aria-hidden="true">
                  <motion.span
                    className={styles.pulse}
                    animate={{ x: ['0%', '260%'], opacity: [0, 1, 0] }}
                    transition={{
                      duration: 2.2,
                      delay: i * 0.55,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className={styles.caption}>
        End-to-end automated pipeline · {annualHoursSaved} hrs/yr saved
      </div>
    </motion.div>
  )
}
