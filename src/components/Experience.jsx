import { motion } from 'framer-motion'

export default function Experience() {
  const experiences = [
    {
      role: 'Software Developer Intern',
      company: 'AtDrive',
      period: 'Jun 2025 – Aug 2025',
      description: 'Engineered backend modules with Java + Spring Boot serving 10k+ users. Optimized MySQL queries achieving 25% performance improvement. Implemented REST APIs, managed Docker containerization, and coordinated with Kubernetes for orchestration. Contributed to Agile workflows and sprint planning.',
      highlights: [
        'Java & Spring Boot backend architecture',
        '25% performance optimization (MySQL queries)',
        'REST API design & implementation',
        'Docker & Kubernetes orchestration',
        'Agile development workflow'
      ],
      color: 'border-brand-cyan'
    },
    {
      role: 'AI/ML Intern',
      company: 'Exponentia.ai',
      period: 'Jan 2025 – Mar 2025',
      description: 'Developed machine learning pipelines using Python and scikit-learn. Built predictive models achieving +12% accuracy improvement. Performed feature engineering, created API integrations, and documented ML processes. Contributed to production-grade model deployment.',
      highlights: [
        'AI/ML pipeline development',
        '+12% accuracy improvement',
        'Python & scikit-learn expertise',
        'Feature engineering & optimization',
        'API & documentation'
      ],
      color: 'border-brand-purple'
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

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="experience" className="section-padding bg-brand-dark relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Section Title */}
          <motion.h2 variants={itemVariants} className="font-display text-4xl sm:text-5xl font-bold mb-12">
            <span className="gradient-text">Professional Experience</span>
          </motion.h2>

          {/* Timeline */}
          <div className="space-y-8 relative">
            {/* Timeline Line */}
            <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-cyan to-brand-purple"></div>

            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className={`relative ml-16 sm:ml-0 sm:${idx % 2 === 0 ? 'mr-auto sm:pr-12' : 'ml-auto sm:pl-12'} sm:w-5/12`}
              >
                {/* Timeline Dot */}
                <div className={`absolute -left-12 sm:${idx % 2 === 0 ? '-right-12' : '-left-12'} top-0 w-6 h-6 rounded-full bg-brand-dark border-2 ${exp.color} z-10`}></div>

                {/* Card */}
                <div className={`glow-border-cyan p-8 rounded-xl border ${exp.color}/30 card-hover relative overflow-hidden group`}>
                  {/* Gradient Background */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-3 bg-gradient-to-br from-brand-cyan to-brand-purple transition-opacity duration-300"></div>

                  <div className="relative z-10">
                    {/* Header */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="mb-4"
                    >
                      <h3 className="font-display text-2xl font-bold text-brand-text mb-1">
                        {exp.role}
                      </h3>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <p className="text-lg font-semibold gradient-text">
                          {exp.company}
                        </p>
                        <span className="inline-block px-3 py-1 rounded-full bg-brand-cyan/10 text-brand-cyan text-sm font-mono border border-brand-cyan/20">
                          {exp.period}
                        </span>
                      </div>
                    </motion.div>

                    {/* Description */}
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="text-brand-textMuted mb-6 leading-relaxed"
                    >
                      {exp.description}
                    </motion.p>

                    {/* Highlights */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="space-y-3"
                    >
                      {exp.highlights.map((highlight, hIdx) => (
                        <motion.div
                          key={hIdx}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.4 + hIdx * 0.05 }}
                          className="flex items-start gap-3"
                        >
                          <span className="text-brand-cyan mt-1">✓</span>
                          <span className="text-sm text-brand-textMuted">{highlight}</span>
                        </motion.div>
                      ))}
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Info */}
          <motion.div
            variants={itemVariants}
            className="mt-16 pt-12 border-t border-brand-cyan/10"
          >
            <h3 className="font-display text-2xl font-bold mb-6 text-brand-text">Key Achievements</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  metric: '25%',
                  description: 'Performance Improvement in Database Queries'
                },
                {
                  metric: '+12%',
                  description: 'Machine Learning Model Accuracy Boost'
                },
                {
                  metric: '10k+',
                  description: 'Users Supported in Production Systems'
                }
              ].map((achievement, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="text-center p-6 rounded-lg border border-brand-cyan/20 hover:border-brand-cyan/50 hover:bg-brand-cyan/5 transition-all duration-300"
                >
                  <div className="text-4xl font-bold gradient-text mb-2">{achievement.metric}</div>
                  <p className="text-sm text-brand-textMuted">{achievement.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
