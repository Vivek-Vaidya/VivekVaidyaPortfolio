import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Linkedin, Github, MapPin, Send, ArrowUpRight, Terminal } from 'lucide-react'
import { profile } from '../data.js'
import SectionHeader from '../components/SectionHeader.jsx'
import styles from './Contact.module.css'

const links = [
  { icon: Mail,     label: 'Email',    href: `mailto:${profile.email}`,  display: profile.email },
  { icon: Linkedin, label: 'LinkedIn', href: profile.linkedin,           display: 'linkedin.com/in/vivek-vaidya' },
  { icon: Github,   label: 'GitHub',   href: profile.github,             display: 'github.com/Vivek-Vaidya' },
]

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    const { name, email, message } = formData

    // Properly encode user text so special chars like & or # never truncate the message
    const rawText = `*New Contact from Portfolio*\n*Name:* ${name}\n*Email:* ${email}\n\n*Message:*\n${message}`
    const encoded = encodeURIComponent(rawText)

    window.open(`https://wa.me/${profile.whatsapp}?text=${encoded}`, '_blank', 'noopener,noreferrer')
  }

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.orb} aria-hidden="true" />
      <div className={styles.inner}>
        <SectionHeader
          index="07"
          label="Establish Uplink"
          title={<>Let's Build<br />Something Smarter</>}
          center
        />

        <div className={styles.grid}>
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={styles.info}
          >
            <p className={styles.sub}>
              Building data pipelines, scaling BI analytics, or automating finance workflows?
              Open to high-impact roles, collaborations, and interesting technical conversations.
            </p>

            <div className={styles.location}>
              <MapPin size={15} className={styles.locIcon} />
              <span>{profile.location}</span>
            </div>

            <div className={styles.links}>
              {links.map(({ icon: Icon, label, href, display }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noreferrer"
                  className={styles.link}
                >
                  <div className={styles.linkIcon}>
                    <Icon size={17} />
                  </div>
                  <div className={styles.linkText}>
                    <div className={styles.linkLabel}>{label}</div>
                    <div className={styles.linkDisplay}>{display}</div>
                  </div>
                  <ArrowUpRight size={17} className={styles.arrow} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.terminal}>
              <div className={styles.terminalBar}>
                <div className={styles.dots}>
                  <span className={styles.dotRed} />
                  <span className={styles.dotYellow} />
                  <span className={styles.dotGreen} />
                </div>
                <span className={styles.termTitle}>
                  <Terminal size={12} />
                  whatsapp_uplink.sh
                </span>
              </div>

              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.inputGroup}>
                  <label htmlFor="name">NAME</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                  />
                </div>

                <div className={styles.inputGroup}>
                  <label htmlFor="email">EMAIL</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                  />
                </div>

                <div className={styles.inputGroup}>
                  <label htmlFor="message">MESSAGE</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Hi Vivek, I'd like to talk about..."
                  />
                </div>

                <button type="submit" className={styles.submitBtn}>
                  <span>Transmit via WhatsApp</span>
                  <Send size={15} />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
