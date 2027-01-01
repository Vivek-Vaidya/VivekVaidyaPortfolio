import { motion } from 'framer-motion'
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react'
import { projects } from '../data.js'
import SectionHeader from '../components/SectionHeader.jsx'
import styles from './Projects.module.css'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
}

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

const accentMap = {
  accent: { color: 'var(--accent)', border: 'var(--accent-border)', soft: 'var(--accent-soft)' },
  teal:   { color: 'var(--teal)',   border: 'rgba(16, 224, 196, 0.3)', soft: 'var(--teal-soft)' },
  amber:  { color: 'var(--amber)',  border: 'rgba(251, 191, 36, 0.3)', soft: 'var(--amber-soft)' },
}

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <div className={styles.inner}>
        <SectionHeader index="02" label="Deployments" title="Featured Work" />

        <motion.div
          className={styles.grid}
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          {projects.map((project, idx) => {
            const theme = accentMap[project.accent] || accentMap.accent
            const hasGithub = project.github && project.github !== '#'
            const hasDemo = project.demo && project.demo !== '#'

            return (
              <motion.article
                key={project.id}
                className={styles.card}
                variants={item}
                style={{
                  '--p-c': theme.color,
                  '--p-b': theme.border,
                  '--p-soft': theme.soft,
                }}
              >
                <div className={styles.imageWrapper}>
                  <img src={project.image} alt={project.title} className={styles.image} />
                  <span className={styles.moduleBadge}>MOD_0{idx + 1}</span>
                  {(hasGithub || hasDemo) && (
                    <div className={styles.overlay}>
                      <div className={styles.links}>
                        {hasGithub && (
                          <a href={project.github} target="_blank" rel="noreferrer" aria-label="GitHub Repo">
                            <Github size={18} />
                          </a>
                        )}
                        {hasDemo && (
                          <a href={project.demo} target="_blank" rel="noreferrer" aria-label="Live Demo">
                            <ExternalLink size={18} />
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className={styles.content}>
                  <div className={styles.titleRow}>
                    <h3 className={styles.title}>{project.title}</h3>
                    <span className={styles.statusDot} title="Deployed module" />
                  </div>
                  <p className={styles.description}>{project.description}</p>

                  <div className={styles.tags}>
                    {project.tags.map(tag => (
                      <span key={tag} className={styles.tag}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  {(hasGithub || hasDemo) && (
                    <div className={styles.footerLinks}>
                      {hasGithub && (
                        <a href={project.github} target="_blank" rel="noreferrer" className={styles.actionLink}>
                          <Github size={13} />
                          <span>Source Code</span>
                          <ArrowUpRight size={13} />
                        </a>
                      )}
                      {hasDemo && (
                        <a href={project.demo} target="_blank" rel="noreferrer" className={styles.actionLink}>
                          <ExternalLink size={13} />
                          <span>Live Demo</span>
                          <ArrowUpRight size={13} />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
