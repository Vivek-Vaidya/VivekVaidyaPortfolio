import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Linkedin, Github, MapPin, Send } from 'lucide-react'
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
    
    // Format the message for WhatsApp
    const text = `*New Contact from Portfolio*%0A*Name:* ${name}%0A*Email:* ${email}%0A%0A*Message:*%0A${message}`
    
    // Open WhatsApp Web/App in a new tab
    window.open(`https://wa.me/${profile.whatsapp}?text=${text}`, '_blank')
  }

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.inner}>
        <SectionHeader label="Get in touch" title={<>Let's Build<br />Something Smarter</>} center />

        <div className={styles.grid}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22,1,0.36,1] }}
            className={styles.info}
          >
            <p className={styles.sub}>
              Passionate about data, AI, or building better systems?
              I'm always open to interesting conversations and opportunities.
            </p>

            <div className={styles.location}>
              <MapPin size={18} />
              {profile.location}
            </div>

            <div className={styles.links}>
              {links.map(({ icon: Icon, label, href, display }) => (
                <a key={label} href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer" className={styles.link}>
                  <div className={styles.linkIcon}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <div className={styles.linkLabel}>{label}</div>
                    <div className={styles.linkDisplay}>{display}</div>
                  </div>
                  <span className={styles.arrow}>→</span>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22,1,0.36,1] }}
          >
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.inputGroup}>
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} placeholder="John Doe" />
              </div>
              
              <div className={styles.inputGroup}>
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} placeholder="john@example.com" />
              </div>
              
              <div className={styles.inputGroup}>
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" required rows="5" value={formData.message} onChange={handleChange} placeholder="Hi Vivek, I'd like to talk about..."></textarea>
              </div>
              
              <button type="submit" className={styles.submitBtn}>
                Send via WhatsApp
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
