import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiTwitter, FiHeart } from 'react-icons/fi'
import './Footer.css'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

const socials = [
  { icon: <FiGithub />,   href: 'https://github.com/krishna8413',        label: 'GitHub' },
  { icon: <FiLinkedin />, href: 'https://linkedin.com/in/krishna-dubey', label: 'LinkedIn' },
  { icon: <FiTwitter />,  href: 'https://twitter.com',                    label: 'Twitter' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-glow" />
      <div className="container footer-content">
        <motion.div
          className="footer-top"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <a href="#home" className="footer-logo">&lt;Dev /&gt;</a>
          <p className="footer-tagline">CS @ Chandigarh University · Cognizant Trainee · 500+ LeetCode</p>
          <div className="footer-socials">
            {socials.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social"
                aria-label={s.label}
                whileHover={{ scale: 1.2, color: 'var(--accent-light)' }}
              >
                {s.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>

        <div className="footer-divider" />

        <div className="footer-nav">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="footer-link">{link.label}</a>
          ))}
        </div>

        <p className="footer-copy">
          © {new Date().getFullYear()} Krishna Dubey. Made with <FiHeart className="heart" /> using React, Three.js & Framer Motion
        </p>
      </div>
    </footer>
  )
}
