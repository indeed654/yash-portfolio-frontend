import { motion } from 'framer-motion'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      name: 'GitHub',
      url: '#',
      icon: '💻'
    },
    {
      name: 'LinkedIn',
      url: '#',
      icon: '💼'
    },
    {
      name: 'Twitter',
      url: '#',
      icon: '𝕏'
    },
    {
      name: 'Email',
      url: 'mailto:yash@example.com',
      icon: '✉️'
    }
  ]

  const quickLinks = [
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Experience', id: 'experience' },
    { name: 'Projects', id: 'projects' },
    { name: 'Contact', id: 'contact' }
  ]

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <footer className="bg-brand-darker border-t border-brand-cyan/10 relative">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
      >
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand / Logo Section */}
          <motion.div variants={itemVariants} className="md:col-span-1">
            <a 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="font-display text-2xl font-bold gradient-text cursor-pointer hover:opacity-80 transition inline-block mb-4"
            >
              YKS
            </a>
            <p className="text-brand-textMuted text-sm leading-relaxed">
              AI & Full-Stack Engineer crafting intelligent systems and scalable solutions.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants} className="md:col-span-1">
            <h3 className="font-display font-bold text-brand-text mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-brand-textMuted hover:text-brand-cyan transition-colors text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services / Focus Areas */}
          <motion.div variants={itemVariants} className="md:col-span-1">
            <h3 className="font-display font-bold text-brand-text mb-4">Expertise</h3>
            <ul className="space-y-2 text-sm text-brand-textMuted">
              <li>AI & Machine Learning</li>
              <li>Cybersecurity</li>
              <li>Full-Stack Development</li>
              <li>IoT Solutions</li>
              <li>Cloud Architecture</li>
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={itemVariants} className="md:col-span-1">
            <h3 className="font-display font-bold text-brand-text mb-4">Connect</h3>
            <div className="flex gap-3">
              {socialLinks.map((social, idx) => (
                <motion.a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -4 }}
                  title={social.name}
                  className="w-10 h-10 rounded-lg border border-brand-cyan/30 flex items-center justify-center text-lg hover:border-brand-cyan hover:text-brand-cyan hover:bg-brand-cyan/10 transition-colors duration-300"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          variants={itemVariants}
          className="border-t border-brand-cyan/10 py-8"
        >
          {/* Bottom Section */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-sm text-brand-textMuted"
            >
              © {currentYear} Yash Kumar Sharma. All rights reserved.
            </motion.p>

            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-brand-cyan/30 text-brand-cyan text-xs font-mono"
            >
              <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse"></span>
              Available for opportunities
            </motion.div>

            {/* Built With */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-xs text-brand-textMuted"
            >
              Built with React, Tailwind & Framer Motion
            </motion.p>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll to Top Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="fixed bottom-8 right-8 z-40"
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-12 h-12 rounded-lg border border-brand-cyan/50 text-brand-cyan hover:bg-brand-cyan/10 flex items-center justify-center transition-colors duration-300 bg-brand-darker/80 backdrop-blur"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7-7m0 0l-7 7m7-7v12" />
          </svg>
        </motion.button>
      </motion.div>
    </footer>
  )
}
