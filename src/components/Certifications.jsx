import { motion } from 'framer-motion'

export default function Certifications() {
  const certifications = [
    {
      name: "CS50's Introduction to Computer Science",
      issuer: 'Harvard University',
      date: '2024',
      category: 'Computer Science',
      icon: '🎓',
      color: 'border-brand-cyan'
    },
    {
      name: 'Generative AI for Productivity',
      issuer: 'Microsoft & LinkedIn',
      date: '2024',
      category: 'AI & LLMs',
      icon: '🤖',
      color: 'border-brand-purple'
    },
    {
      name: 'Data Science Professional',
      issuer: 'IBM',
      date: '2024',
      category: 'Data Science',
      icon: '📊',
      color: 'border-brand-blue'
    },
    {
      name: 'Cyber Job Simulation',
      issuer: 'Deloitte',
      date: '2024',
      category: 'Cybersecurity',
      icon: '🛡️',
      color: 'border-brand-cyan'
    },
    {
      name: 'Generative AI Simulation',
      issuer: 'Boston Consulting Group (BCG)',
      date: '2024',
      category: 'AI & ML',
      icon: '✨',
      color: 'border-brand-purple'
    },
    {
      name: 'Data Analytics Simulation',
      issuer: 'Accenture',
      date: '2024',
      category: 'Analytics',
      icon: '📈',
      color: 'border-brand-blue'
    },
    {
      name: 'Data Analytics & Visualization',
      issuer: 'Forage',
      date: '2024',
      category: 'Analytics',
      icon: '📉',
      color: 'border-brand-cyan'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
    hover: {
      y: -4,
      transition: { duration: 0.2 },
    },
  }

  return (
    <section id="certifications" className="section-padding bg-brand-dark relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4">
              <span className="gradient-text">Certifications & Achievements</span>
            </h2>
            <p className="text-lg text-brand-textMuted max-w-3xl mx-auto">
              Continuous learning and professional development from industry leaders and prestigious institutions
            </p>
          </motion.div>

          {/* Certifications Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                whileHover="hover"
                className={`group p-6 rounded-xl border ${cert.color}/30 glow-border-cyan card-hover relative overflow-hidden`}
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-5 bg-gradient-to-br from-brand-cyan to-brand-purple transition-opacity duration-300"></div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon & Category */}
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-3xl">{cert.icon}</span>
                    <span className="px-2.5 py-1 rounded-full bg-brand-card/50 text-xs font-mono text-brand-cyan border border-brand-cyan/20">
                      {cert.date}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-lg font-bold text-brand-text mb-2 line-clamp-2">
                    {cert.name}
                  </h3>

                  {/* Issuer */}
                  <p className="text-brand-textMuted text-sm font-medium mb-4">
                    {cert.issuer}
                  </p>

                  {/* Category Badge */}
                  <div className="inline-block px-3 py-1.5 rounded-lg bg-brand-cyan/10 border border-brand-cyan/20">
                    <span className="text-xs font-semibold text-brand-cyan">{cert.category}</span>
                  </div>
                </div>

                {/* Hover Bottom Border */}
                <div className={`absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-brand-cyan to-brand-purple transition-all duration-500`}></div>
              </motion.div>
            ))}
          </div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="pt-16 border-t border-brand-cyan/10"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-brand-cyan mb-2">7+</div>
                <p className="text-sm text-brand-textMuted">Professional Certifications</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-brand-purple mb-2">15+</div>
                <p className="text-sm text-brand-textMuted">Projects Completed</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-brand-blue mb-2">2+</div>
                <p className="text-sm text-brand-textMuted">Years Industry Experience</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-brand-cyan mb-2">100%</div>
                <p className="text-sm text-brand-textMuted">Commitment to Excellence</p>
              </div>
            </div>
          </motion.div>

          {/* Commitment Statement */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-16 p-8 rounded-xl glow-border-purple border border-brand-purple/30 text-center"
          >
            <p className="text-lg text-brand-textMuted">
              <span className="text-brand-purple font-semibold">Continuous Growth:</span> Actively pursuing advanced certifications and staying current with emerging technologies in AI, cloud computing, and cybersecurity. Committed to lifelong learning and industry leadership.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
