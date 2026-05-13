import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiMail, FiMapPin, FiSend, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi'
import './Contact.css'

const contactInfo = [
  { icon: <FiMail />,   label: 'Email',    value: 'krishdubey00@gmail.com', href: 'mailto:krishdubey00@gmail.com' },
  { icon: <FiMapPin />, label: 'Location', value: 'Bangalore, Karnataka, India', href: null },
]

const socials = [
  { icon: <FiGithub />,   href: 'https://github.com/krishna8413',          label: 'GitHub' },
  { icon: <FiLinkedin />, href: 'https://linkedin.com/in/krishna-dubey',   label: 'LinkedIn' },
  { icon: <FiTwitter />,  href: 'https://twitter.com',                      label: 'Twitter' },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    setTimeout(() => {
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    }, 1500)
  }

  return (
    <section className="contact" id="contact">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-tag">Let's connect</p>
          <h2 className="section-title">Get In <span>Touch</span></h2>
          <p className="section-subtitle">Have a project in mind? I'd love to hear about it. Let's build something great together.</p>
        </motion.div>

        <div className="contact-layout">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3>Let's talk about your project</h3>
            <p>
              I'm actively looking for full-stack development opportunities.
              Whether it's a job, freelance gig, or a cool side project —
              I'd love to connect and build something great together!
            </p>

            <div className="contact-details">
              {contactInfo.map((item) => (
                <div key={item.label} className="contact-detail">
                  <div className="detail-icon">{item.icon}</div>
                  <div>
                    <span className="detail-label">{item.label}</span>
                    {item.href ? (
                      <a href={item.href} className="detail-value link">{item.value}</a>
                    ) : (
                      <span className="detail-value">{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-socials">
              <p className="socials-label">Find me on</p>
              <div className="socials-row">
                {socials.map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-link"
                    aria-label={s.label}
                    whileHover={{ scale: 1.15, borderColor: 'var(--accent)' }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {s.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-wrap"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {status === 'sent' ? (
              <motion.div
                className="success-state"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="success-icon">🎉</div>
                <h3>Message Sent!</h3>
                <p>Thanks for reaching out. I'll get back to you soon.</p>
                <button className="btn-primary" onClick={() => setStatus(null)}>Send Another</button>
              </motion.div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Tell me about your project..."
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>
                <motion.button
                  type="submit"
                  className="btn-primary submit-btn"
                  disabled={status === 'sending'}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {status === 'sending' ? (
                    <>
                      <span className="spinner" /> Sending...
                    </>
                  ) : (
                    <>
                      <FiSend /> Send Message
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
