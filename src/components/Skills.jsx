import { motion } from 'framer-motion'

export default function Skills() {
  const skillCategories = [
    {
      name: 'Languages',
      icon: '🔧',
      skills: ['Python', 'Java', 'JavaScript', 'SQL'],
      color: 'from-brand-cyan to-brand-blue',
      borderColor: 'border-brand-cyan'
    },
    {
      name: 'Frontend',
      icon: '⚡',
      skills: ['React', 'Tailwind CSS', 'Framer Motion', 'Vite'],
      color: 'from-brand-purple to-brand-pink',
      borderColor: 'border-brand-purple'
    },
    {
      name: 'Backend',
      icon: '🚀',
      skills: ['Node.js', 'Express', 'Spring Boot', 'REST APIs'],
      color: 'from-brand-blue to-brand-cyan',
      borderColor: 'border-brand-blue'
    },
    {
      name: 'AI/ML',
      icon: '🧠',
      skills: ['TensorFlow', 'PyTorch', 'scikit-learn', 'LangChain', 'RAG', 'FAISS'],
      color: 'from-brand-cyan to-brand-purple',
      borderColor: 'border-brand-cyan'
    },
    {
      name: 'Cybersecurity',
      icon: '🛡️',
      skills: ['IDS/IPS (Snort, Suricata)', 'OWASP', 'CVE Intelligence', 'Pen-Testing'],
      color: 'from-brand-purple to-brand-blue',
      borderColor: 'border-brand-purple'
    },
    {
      name: 'Cloud & Database',
      icon: '☁️',
      skills: ['AWS', 'GCP', 'Azure', 'MySQL', 'MongoDB', 'Firebase', 'Pinecone'],
      color: 'from-brand-blue to-brand-cyan',
      borderColor: 'border-brand-blue'
    },
    {
      name: 'DevOps',
      icon: '🔄',
      skills: ['Docker', 'Kubernetes', 'CI/CD', 'Git'],
      color: 'from-brand-cyan to-brand-blue',
      borderColor: 'border-brand-cyan'
    },
    {
      name: 'IoT & Blockchain',
      icon: '⛓️',
      skills: ['ESP32', 'MQTT', 'Solidity', 'Web3', 'IPFS'],
      color: 'from-brand-purple to-brand-cyan',
      borderColor: 'border-brand-purple'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
    hover: {
      y: -8,
      transition: { duration: 0.3 },
    },
  }

  return (
    <section id="skills" className="section-padding bg-brand-darker relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Section Header */}
          <div className="mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-4xl sm:text-5xl font-bold mb-4"
            >
              <span className="gradient-text">Skills & Expertise</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-brand-textMuted max-w-2xl"
            >
              Comprehensive technical proficiency across modern development, AI/ML, cybersecurity, and emerging technologies
            </motion.p>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((category, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                whileHover="hover"
                className={`glow-border-cyan p-6 rounded-xl card-hover border ${category.borderColor}/30 relative overflow-hidden group`}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 bg-gradient-to-br ${category.color} transition-opacity duration-300`}></div>

                {/* Content */}
                <div className="relative z-10">
                  <div className="text-3xl mb-3">{category.icon}</div>
                  <h3 className="font-display text-xl font-bold text-brand-text mb-4">
                    {category.name}
                  </h3>
                  <div className="space-y-2">
                    {category.skills.map((skill, skillIdx) => (
                      <motion.div
                        key={skillIdx}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: skillIdx * 0.05 }}
                        className="flex items-center gap-2"
                      >
                        <span className="w-1 h-1 rounded-full bg-brand-cyan"></span>
                        <span className="text-sm text-brand-textMuted hover:text-brand-cyan transition-colors">
                          {skill}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Border Gradient on Hover */}
                <div className={`absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 border ${category.borderColor}/50 transition-opacity duration-300`}></div>
              </motion.div>
            ))}
          </div>

          {/* Proficiency Badges */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-16 pt-16 border-t border-brand-cyan/10"
          >
            <h3 className="font-display text-2xl font-bold mb-8 text-brand-text">Core Competencies</h3>
            <div className="flex flex-wrap gap-3">
              {[
                'Full-Stack Development',
                'AI/ML Engineering',
                'System Architecture',
                'API Design',
                'Database Optimization',
                'Cloud Deployment',
                'Security-First Design',
                'Real-time Systems',
                'IoT Solutions',
                'Blockchain Development',
                'Performance Optimization',
                'Agile Methodologies'
              ].map((skill, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  className="px-4 py-2 rounded-full border border-brand-cyan/30 text-brand-textMuted text-sm hover:border-brand-cyan hover:text-brand-cyan hover:bg-brand-cyan/5 transition-all duration-300"
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
