import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import HeroScene from './three/HeroScene'
import './Hero.css'

const socials = [
  { icon: <FiGithub />,   href: 'https://github.com/krishna8413',        label: 'GitHub' },
  { icon: <FiLinkedin />, href: 'https://linkedin.com/in/krishna-dubey', label: 'LinkedIn' },
  { icon: <FiMail />,     href: 'mailto:krishdubey00@gmail.com',          label: 'Email' },
]

const stack = ['Java', 'Spring Boot', 'React', 'Next.js', 'Node.js', 'ML / AI']

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const item = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg">
        <div className="hero-glow hero-glow-1" />
        <div className="hero-glow hero-glow-2" />
        <div className="hero-grid" />
      </div>

      <div className="container hero-content">
        {/* ── Left: text ─────────────────────── */}
        <motion.div
          className="hero-text"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          {/* Available badge */}
          <motion.div className="hero-badge" variants={item}>
            <span className="glow-dot" />
            Available for opportunities
          </motion.div>

          {/* Title */}
          <motion.h1 className="hero-title" variants={item}>
            <span className="hero-name">Krishna Dubey</span>
          </motion.h1>

          <motion.div className="hero-role" variants={item}>
            Full Stack Developer
          </motion.div>

          {/* Tech stack strip */}
          <motion.div className="hero-stack" variants={item}>
            {stack.map((s, i) => (
              <span key={s} style={{ display: 'contents' }}>
                <span className="stack-item">{s}</span>
                {i < stack.length - 1 && <span className="stack-dot" />}
              </span>
            ))}
          </motion.div>

          {/* Description */}
          <motion.p className="hero-description" variants={item}>
            CS student at Chandigarh University & Cognizant-trained Full-Stack Developer.
            I build scalable apps with Spring Boot, React, and Next.js, and explore
            Machine Learning — including a stock prediction model with 87% accuracy.
          </motion.p>

          {/* CTAs */}
          <motion.div className="hero-actions" variants={item}>
            <motion.a
              href="#projects"
              className="btn-primary"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              View Projects
            </motion.a>
            <motion.a
              href="#contact"
              className="btn-outline"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              Hire Me
            </motion.a>
          </motion.div>

          {/* Socials */}
          <motion.div className="hero-socials" variants={item}>
            {socials.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label={s.label}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.9 }}
              >
                {s.icon}
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* ── Right: 3D scene ──────────────────── */}
        <motion.div
          className="hero-canvas-wrapper"
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroScene />

          <motion.div
            className="floating-badge badge-react"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
          >
            ⚛️ React
          </motion.div>
          <motion.div
            className="floating-badge badge-node"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 3.8, ease: 'easeInOut' }}
          >
            ☕ Spring Boot
          </motion.div>
          <motion.div
            className="floating-badge badge-three"
            animate={{ y: [0, -7, 0] }}
            transition={{ repeat: Infinity, duration: 4.2, ease: 'easeInOut' }}
          >
            🤖 Gemini AI
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        className="scroll-down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <div className="scroll-line" />
        Scroll
      </motion.a>
    </section>
  )
}
