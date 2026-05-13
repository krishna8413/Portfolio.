import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SkillsOrb from './three/SkillsOrb'
import './Skills.css'

const skillGroups = [
  {
    category: 'Frontend',
    emoji: '🎨',
    skills: [
      { name: 'React.js', level: 88 },
      { name: 'Next.js', level: 82 },
      { name: 'JavaScript', level: 90 },
      { name: 'Tailwind CSS / Shadcn UI', level: 85 },
    ],
  },
  {
    category: 'Backend',
    emoji: '⚙️',
    skills: [
      { name: 'Java / Spring Boot', level: 85 },
      { name: 'Node.js / Express.js', level: 82 },
      { name: 'Microservices', level: 78 },
      { name: 'REST APIs', level: 88 },
    ],
  },
  {
    category: 'Database & Tools',
    emoji: '🗄️',
    skills: [
      { name: 'MongoDB', level: 82 },
      { name: 'MySQL / SQL', level: 80 },
      { name: 'Prisma ORM', level: 75 },
      { name: 'Git / GitHub / Maven', level: 90 },
    ],
  },
  {
    category: 'ML & Data',
    emoji: '🤖',
    skills: [
      { name: 'Python', level: 82 },
      { name: 'LSTM / Deep Learning', level: 72 },
      { name: 'Scikit-learn', level: 75 },
      { name: 'Pandas / Power BI', level: 78 },
    ],
  },
]

const techBadges = [
  'Java', 'Spring Boot', 'React.js', 'Next.js', 'Node.js', 'Express.js',
  'JavaScript', 'Python', 'MongoDB', 'MySQL', 'Prisma', 'Tailwind CSS',
  'Shadcn UI', 'Gemini AI', 'Git', 'Maven', 'JUnit', 'Microservices',
  'LSTM', 'Scikit-learn', 'Pandas', 'Power BI', 'REST APIs', 'GCP',
]

function SkillBar({ skill, inView }) {
  return (
    <div className="skill-item">
      <div className="skill-meta">
        <span className="skill-name">{skill.name}</span>
        <span className="skill-level">{skill.level}%</span>
      </div>
      <div className="skill-track">
        <motion.div
          className="skill-fill"
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}

function SkillGroup({ group, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      className="skill-group"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="group-header">
        <span className="group-emoji">{group.emoji}</span>
        <h3>{group.category}</h3>
      </div>
      <div className="skill-list">
        {group.skills.map((skill) => (
          <SkillBar key={skill.name} skill={skill} inView={inView} />
        ))}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="skills" id="skills">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-tag">What I work with</p>
          <h2 className="section-title">My <span>Skills</span></h2>
          <p className="section-subtitle">Technologies and tools I use to bring ideas to life</p>
        </motion.div>

        <div className="skills-main">
          <div className="skills-grid">
            {skillGroups.map((group, i) => (
              <SkillGroup key={group.category} group={group} index={i} />
            ))}
          </div>

          <motion.div
            className="skills-orb-wrapper"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <SkillsOrb />
            <p className="orb-caption">Powered by Three.js</p>
          </motion.div>
        </div>

        <motion.div
          className="tech-badges"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="badges-title">Tech I work with daily</h3>
          <div className="badges-wrap">
            {techBadges.map((tech, i) => (
              <motion.span
                key={tech}
                className="tech-badge"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5 + i * 0.04, duration: 0.3 }}
                whileHover={{ scale: 1.1, borderColor: 'var(--accent)', color: 'var(--accent-light)' }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
