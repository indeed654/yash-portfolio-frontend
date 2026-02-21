import { motion } from 'framer-motion'

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="about" className="section-padding bg-brand-dark relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Section Title */}
          <motion.h2 variants={itemVariants} className="font-display text-4xl sm:text-5xl font-bold mb-12">
            <span className="gradient-text">About Me</span>
          </motion.h2>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <p className="text-lg text-brand-textMuted leading-relaxed">
                I'm a Computer Science engineer passionate about building intelligent, scalable systems that make a real impact. With hands-on experience in AI/ML pipelines, cybersecurity automation, and full-stack architecture, I approach every project with a focus on performance, security, and user experience.
              </p>
              
              <p className="text-lg text-brand-textMuted leading-relaxed">
                My journey spans autonomous cyber defense systems that detect threats in real-time, AI models that improve accuracy by 12%, and full-stack applications serving 10k+ users. I thrive in environments where I can bridge the gap between cutting-edge research and production-grade engineering.
              </p>

              <p className="text-lg text-brand-textMuted leading-relaxed">
                Beyond code, I'm committed to staying ahead of emerging technologies—whether it's generative AI, blockchain, or advanced IoT systems. When I'm not building, you'll find me exploring new frameworks, contributing to open-source projects, or diving into security research.
              </p>

              {/* Key Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-brand-cyan/10">
                <motion.div variants={itemVariants} className="text-center">
                  <div className="text-3xl font-bold text-brand-cyan mb-2">15+</div>
                  <p className="text-sm text-brand-textMuted">Projects Completed</p>
                </motion.div>
                <motion.div variants={itemVariants} className="text-center">
                  <div className="text-3xl font-bold text-brand-purple mb-2">2+</div>
                  <p className="text-sm text-brand-textMuted">Years Internship</p>
                </motion.div>
                <motion.div variants={itemVariants} className="text-center">
                  <div className="text-3xl font-bold text-brand-blue mb-2">7</div>
                  <p className="text-sm text-brand-textMuted">Certifications</p>
                </motion.div>
              </div>
            </motion.div>

            {/* Right Side - Featured Tech Stack */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="glow-border-cyan p-6 rounded-xl card-hover">
                <h3 className="font-display text-xl font-bold text-brand-cyan mb-4">Engineering Focus</h3>
                <ul className="space-y-3 text-brand-textMuted">
                  <li className="flex items-start gap-3">
                    <span className="text-brand-cyan font-bold mt-1">→</span>
                    <span><strong>AI/ML Systems:</strong> Building intelligent algorithms with TensorFlow, PyTorch, and RAG architectures</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand-cyan font-bold mt-1">→</span>
                    <span><strong>Cybersecurity:</strong> Designing autonomous defense systems with IDS/IPS and CVE intelligence</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand-cyan font-bold mt-1">→</span>
                    <span><strong>Full-Stack Dev:</strong> Production systems with React, Node.js, and scalable databases</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand-cyan font-bold mt-1">→</span>
                    <span><strong>IoT & Blockchain:</strong> Smart systems with ESP32, MQTT, Solidity, and Web3 integration</span>
                  </li>
                </ul>
              </div>

              <div className="glow-border-purple p-6 rounded-xl card-hover">
                <h3 className="font-display text-xl font-bold text-brand-purple mb-4">Current Focus</h3>
                <p className="text-brand-textMuted mb-4">Exploring advanced AI applications, building secure distributed systems, and mentoring aspiring developers in modern full-stack engineering practices.</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
