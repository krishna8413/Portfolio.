import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiCode, FiLayers, FiZap, FiAward } from 'react-icons/fi'
import './About.css'

const traits = [
  { icon: <FiCode />,   title: 'Clean Architecture', desc: 'From Microservices with Spring Boot to component-driven React UIs — I write code that scales.' },
  { icon: <FiLayers />, title: 'Full Stack',          desc: 'Comfortable across the entire stack: Java backend, React/Next.js frontend, MongoDB & MySQL databases.' },
  { icon: <FiZap />,    title: 'ML & AI',             desc: 'Built LSTM-based stock prediction models and integrated Gemini AI into production applications.' },
  { icon: <FiAward />,  title: 'Competitive Coder',   desc: '500+ LeetCode problems solved. Top 10 finalist at Tech-a-thon hackathon among 300+ participants.' },
]

function TraitCard({ trait, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      className="trait-card"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6, borderColor: 'rgba(108,99,255,0.5)' }}
    >
      <div className="trait-icon">{trait.icon}</div>
      <h3>{trait.title}</h3>
      <p>{trait.desc}</p>
    </motion.div>
  )
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="about" id="about">
      <div className="container">
        <motion.div
          ref={ref}
          className="about-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-tag">Get to know me</p>
          <h2 className="section-title">About <span>Me</span></h2>
          <p className="section-subtitle">A passionate developer who loves building things for the web</p>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p>
              Hey! I'm Krishna Dubey, a Computer Science student at Chandigarh University
              and a Cognizant-trained Full-Stack Developer. I specialize in building
              scalable web applications using Java Spring Boot on the backend and
              React / Next.js on the frontend.
            </p>
            <p>
              During my 3-month corporate training at Cognizant, I deepened my expertise
              in Microservices architecture, Spring Boot, Maven build management, and
              JUnit testing — achieving 100% code coverage on production-grade projects.
            </p>
            <p>
              Beyond web development, I explore Machine Learning — I built an LSTM
              deep-learning model that predicts stock prices with 87% accuracy. When
              I'm not building, I'm grinding LeetCode (500+ problems solved) or
              competing in hackathons.
            </p>

            <div className="about-stats">
              {[
                { value: '4+',   label: 'Projects Built' },
                { value: '500+', label: 'LeetCode Problems' },
                { value: '87%',  label: 'ML Model Accuracy' },
              ].map((stat) => (
                <div key={stat.label} className="stat">
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>

            <motion.a
              href="https://linkedin.com/in/krishna-dubey"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ display: 'inline-flex', marginTop: '8px' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View LinkedIn
            </motion.a>
          </motion.div>

          <div className="traits-grid">
            {traits.map((trait, i) => (
              <TraitCard key={trait.title} trait={trait} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
