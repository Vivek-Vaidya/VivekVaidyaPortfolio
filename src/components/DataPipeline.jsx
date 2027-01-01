import { motion } from 'framer-motion'
import { Database, Cpu, GitBranch, BarChart3, ChevronRight } from 'lucide-react'
import { annualHoursSaved } from '../data.js'
import styles from './DataPipeline.module.css'

const stages = [
  {
    step: '01',
    label: 'INGEST',
    tools: 'Alteryx · SQL · APIs',
    icon: Database,
    color: 'var(--accent)',
    soft: 'var(--accent-soft)',
    border: 'var(--accent-border)',
  },
  {
    step: '02',
    label: 'TRANSFORM',
    tools: 'Databricks · ETL · Python',
    icon: Cpu,
    color: 'var(--indigo2)',
    soft: 'var(--indigo-soft)',
    border: 'rgba(129, 140, 248, 0.32)',
  },
  {
    step: '03',
    label: 'ORCHESTRATE',
    tools: 'Jenkins · Bitbucket · CI/CD',
    icon: GitBranch,
    color: 'var(--teal)',
    soft: 'var(--teal-soft)',
    border: 'rgba(16, 224, 196, 0.32)',
  },
  {
    step: '04',
    label: 'SERVE',
    tools: 'Power BI · AI · FP&A',
    icon: BarChart3,
    color: 'var(--amber)',
    soft: 'var(--amber-soft)',
    border: 'rgba(251, 191, 36, 0.32)',
  },
]

export default function DataPipeline() {
  return (
    <motion.div
      className={styles.wrapper}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Data engineering pipeline architecture"
    >
      <div className={styles.header}>
        <span className={styles.headerLeft}>
          <span className={styles.liveDot} />
          <span>PIPELINE_ARCHITECTURE.FLOW</span>
        </span>
        <span className={styles.headerRight}>STATUS: STREAMING · {annualHoursSaved} HRS/YR AUTOMATED</span>
      </div>

      <div className={styles.track}>
        {stages.map((stage, i) => {
          const Icon = stage.icon
          return (
            <div key={stage.step} className={styles.stageGroup}>
              <motion.div
                className={styles.node}
                style={{ '--node-c': stage.color, '--node-soft': stage.soft, '--node-b': stage.border }}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
              >
                <div className={styles.iconWrap}>
                  <Icon size={17} />
                </div>
                <div className={styles.meta}>
                  <div className={styles.labelRow}>
                    <span className={styles.step}>{stage.step}</span>
                    <span className={styles.label}>{stage.label}</span>
                  </div>
                  <span className={styles.tools}>{stage.tools}</span>
                </div>
              </motion.div>

              {i < stages.length - 1 && (
                <div className={styles.connector} aria-hidden="true">
                  <div className={styles.line}>
                    <motion.span
                      className={styles.packet}
                      animate={{ x: ['0%', '420%'], opacity: [0, 1, 1, 0] }}
                      transition={{
                        duration: 1.9,
                        delay: i * 0.45,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                  </div>
                  <ChevronRight size={13} className={styles.chevron} />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </motion.div>
  )
}
