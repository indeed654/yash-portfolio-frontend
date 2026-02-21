import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Projects() {
  const [hoveredProject, setHoveredProject] = useState(null)

  const projects = [
    {
      title: 'Autonomous Multi-Agent Cyber Defense System',
      description: 'Real-time threat detection and automated mitigation using AI agents. Built with LangChain for orchestration, FAISS for vector search, and TensorFlow for threat classification. Achieved 85% detection accuracy with < 100ms response time.',
      longDescription: 'An intelligent cybersecurity system that autonomously detects, analyzes, and mitigates threats using multi-agent AI. Implements RAG (Retrieval-Augmented Generation) with CVE intelligence databases, real-time network monitoring, and automated response protocols.',
      technologies: ['Python', 'TensorFlow', 'LangChain', 'FAISS', 'FastAPI', 'PostgreSQL'],
      highlights: [
        '85% threat detection accuracy',
        'Real-time analysis with <100ms latency',
        'RAG-based CVE intelligence',
        'Automated mitigation protocols'
      ],
      metrics: '85% Accuracy',
      color: 'from-brand-cyan to-brand-blue',
      borderColor: 'border-brand-cyan',
      icon: '🛡️'
    },
    {
      title: 'Smart Home Automation System',
      description: 'IoT-enabled home automation platform with ESP32 devices, MQTT messaging, React Native interface, and Firebase backend. Achieved 30% energy reduction through intelligent scheduling and predictive algorithms.',
      longDescription: 'Complete smart home solution integrating IoT devices, cloud infrastructure, and mobile app. Features voice control, sensor fusion, energy monitoring, and predictive comfort algorithms.',
      technologies: ['ESP32', 'MQTT', 'React Native', 'Firebase', 'Python', 'TensorFlow'],
      highlights: [
        '30% energy reduction achieved',
        'Voice control integration',
        'Real-time sensor monitoring',
        'Predictive comfort algorithms'
      ],
      metrics: '30% Energy Save',
      color: 'from-brand-purple to-brand-pink',
      borderColor: 'border-brand-purple',
      icon: '🏠'
    },
    {
      title: 'Decentralized Intellectual Property Registry',
      description: 'Blockchain-based IP management system using Solidity smart contracts, IPFS for distributed storage, React frontend, and Web3.js integration. Provides immutable proof of ownership and timestamp verification.',
      longDescription: 'Enterprise-grade IP registry leveraging Ethereum blockchain and IPFS. Enables secure, transparent, and decentralized management of intellectual property rights with smart contract automation.',
      technologies: ['Solidity', 'Ethereum', 'IPFS', 'React', 'Web3.js', 'Hardhat'],
      highlights: [
        'Ethereum smart contracts',
        'IPFS distributed storage',
        'Immutable ownership records',
        'Full test coverage'
      ],
      metrics: 'Smart Contracts',
      color: 'from-brand-blue to-brand-cyan',
      borderColor: 'border-brand-blue',
      icon: '⛓️'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="projects" className="section-padding bg-brand-darker relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Section Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
            <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4">
              <span className="gradient-text">Featured Projects</span>
            </h2>
            <p className="text-lg text-brand-textMuted max-w-2xl">
              Production-grade systems demonstrating expertise in AI, full-stack development, and emerging technologies
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="space-y-8">
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                onMouseEnter={() => setHoveredProject(idx)}
                onMouseLeave={() => setHoveredProject(null)}
                className={`group relative overflow-hidden rounded-xl border ${project.borderColor}/30 glow-border-cyan transition-all duration-500`}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 bg-gradient-to-br ${project.color} transition-opacity duration-500`}></div>

                {/* Content Container */}
                <div className="relative z-10 p-8 md:p-12">
                  {/* Top Row */}
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-4xl">{project.icon}</span>
                        <h3 className="font-display text-3xl font-bold text-brand-text">
                          {project.title}
                        </h3>
                      </div>
                    </div>
                    <motion.div
                      animate={{ rotate: hoveredProject === idx ? 90 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-2xl text-brand-cyan flex-shrink-0"
                    >
                      →
                    </motion.div>
                  </div>

                  {/* Description */}
                  <p className="text-brand-textMuted mb-8 text-lg leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights & Technology Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    {/* Highlights */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="space-y-3"
                    >
                      <h4 className="font-semibold text-brand-cyan text-sm uppercase tracking-wider">Key Highlights</h4>
                      <ul className="space-y-2">
                        {project.highlights.map((highlight, hIdx) => (
                          <motion.li
                            key={hIdx}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 + hIdx * 0.05 }}
                            className="flex items-start gap-2.5 text-sm text-brand-textMuted"
                          >
                            <span className="text-brand-cyan font-bold mt-0.5">▸</span>
                            <span>{highlight}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>

                    {/* Technologies */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="space-y-3"
                    >
                      <h4 className="font-semibold text-brand-purple text-sm uppercase tracking-wider">Tech Stack</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, tIdx) => (
                          <motion.span
                            key={tIdx}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 + tIdx * 0.05 }}
                            className="px-3 py-1.5 rounded-lg bg-brand-card/50 border border-brand-cyan/20 text-xs font-mono text-brand-cyan hover:border-brand-cyan/50 hover:bg-brand-cyan/10 transition-all duration-300"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  </div>

                  {/* Bottom Row */}
                  <div className="flex items-center justify-between">
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="px-4 py-2 rounded-lg bg-brand-card/50 border border-brand-cyan/20"
                    >
                      <span className="text-sm font-semibold text-brand-cyan">{project.metrics}</span>
                    </motion.div>
                    <motion.a
                      whileHover={{ x: 8 }}
                      href="#contact"
                      className="px-6 py-2 rounded-lg border border-brand-cyan/50 text-brand-cyan hover:bg-brand-cyan/10 font-semibold transition-colors duration-300 flex items-center gap-2"
                    >
                      Learn More
                      <span className="text-lg">→</span>
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-16 text-center"
          >
            <p className="text-brand-textMuted mb-6">Interested in seeing more? Let's discuss your next project.</p>
            <a 
              href="#contact"
              className="inline-block px-10 py-3 rounded-lg bg-gradient-to-r from-brand-cyan to-brand-blue text-brand-dark font-semibold hover:shadow-glow-cyan-lg transition-all duration-300"
            >
              Get in Touch
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
