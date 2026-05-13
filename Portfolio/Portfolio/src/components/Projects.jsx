import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { FiGithub, FiExternalLink } from 'react-icons/fi'
import './Projects.css'

// ─── 3D tilt wrapper ─────────────────────────────────────────────────────────
function TiltCard({ children, className }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), { stiffness: 300, damping: 30 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), { stiffness: 300, damping: 30 })
  const glareX = useTransform(x, [-0.5, 0.5], ['0%', '100%'])
  const glareY = useTransform(y, [-0.5, 0.5], ['0%', '100%'])
  const glareOpacity = useMotionValue(0)

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top)  / rect.height - 0.5)
    glareOpacity.set(0.12)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
    glareOpacity.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={`tilt-wrapper ${className ?? ''}`}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 800 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
      {/* Glare layer */}
      <motion.div
        className="tilt-glare"
        style={{
          opacity: glareOpacity,
          background: useTransform(
            [glareX, glareY],
            ([gx, gy]) => `radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.35) 0%, transparent 70%)`
          ),
        }}
      />
    </motion.div>
  )
}

const projects = [
  {
    id: 1,
    title: 'Smart Hotel Booking System',
    description: 'Scalable hotel booking platform built with Microservices architecture. Supports real-time inventory & reservation services, with 100% JUnit test coverage and efficient Maven build management.',
    tags: ['Spring Boot', 'React', 'Microservices', 'JUnit', 'Maven'],
    category: 'fullstack',
    github: 'https://github.com/krishna8413',
    live: null,
    gradient: 'linear-gradient(135deg, #6c63ff 0%, #48cae4 100%)',
    emoji: '🏨',
  },
  {
    id: 2,
    title: 'VitaBridge',
    description: 'AI-powered career platform using Gemini AI for intelligent resume & cover letter generation, boosting job search productivity by 60%. Built with Next.js SSR and Prisma ORM.',
    tags: ['Next.js', 'Gemini AI', 'Prisma', 'Tailwind CSS', 'Shadcn UI'],
    category: 'fullstack',
    github: 'https://github.com/krishna8413',
    live: null,
    gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    emoji: '🤖',
  },
  {
    id: 3,
    title: 'Online Banking System',
    description: 'Secure full-stack banking platform with session-based authentication, inter-user fund transfers, real-time balance tracking, and transaction logging using MongoDB.',
    tags: ['Node.js', 'Express.js', 'MongoDB', 'EJS'],
    category: 'fullstack',
    github: 'https://github.com/krishna8413',
    live: null,
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    emoji: '🏦',
  },
  {
    id: 4,
    title: 'Stock Price Prediction',
    description: 'LSTM-based deep learning model for stock closing price prediction achieving 87% accuracy. Processed 10,000+ historical entries using Pandas and Scikit-learn regression techniques.',
    tags: ['Python', 'LSTM', 'Scikit-learn', 'Pandas', 'ML'],
    category: 'ml',
    github: 'https://github.com/krishna8413',
    live: null,
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    emoji: '📈',
  },
]

const filters = ['all', 'fullstack', 'ml']

function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      layout
    >
      <TiltCard>
        <article className="project-card">
          <div className="project-thumbnail" style={{ background: project.gradient }}>
            <span className="project-number">0{project.id}</span>
            <span className="project-emoji">{project.emoji}</span>
          </div>
          <div className="project-body">
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
            <div className="project-links">
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiGithub /> Code
              </motion.a>
              {project.live && (
                <motion.a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link project-link-primary"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FiExternalLink /> Live Demo
                </motion.a>
              )}
            </div>
          </div>
        </article>
      </TiltCard>
    </motion.div>
  )
}

export default function Projects() {
  const [active, setActive] = useState('all')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const filtered = active === 'all' ? projects : projects.filter((p) => p.category === active)

  return (
    <section className="projects" id="projects">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-tag">What I've built</p>
          <h2 className="section-title">My <span>Projects</span></h2>
          <p className="section-subtitle">A selection of projects I've worked on — from side projects to production apps</p>
        </motion.div>

        <motion.div
          className="filter-tabs"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {filters.map((f) => (
            <motion.button
              key={f}
              className={`filter-tab ${active === f ? 'active' : ''}`}
              onClick={() => setActive(f)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </motion.button>
          ))}
        </motion.div>

        <motion.div className="projects-grid" layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
