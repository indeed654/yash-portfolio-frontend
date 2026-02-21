import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function Hero() {
  const [displayText, setDisplayText] = useState('')
  const fullText = 'AI & Full-Stack Engineer'
  
  useEffect(() => {
    let index = 0
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index))
        index++
      } else {
        clearInterval(interval)
      }
    }, 60)
    
    return () => clearInterval(interval)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-brand-cyan/10 rounded-full blur-3xl opacity-20 animate-pulse-slow"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-brand-purple/10 rounded-full blur-3xl opacity-20 animate-pulse-slow"></div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto text-center relative z-10"
      >
        {/* Greeting */}
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-block px-4 py-2 rounded-full border border-brand-cyan/30 text-brand-cyan text-sm font-mono">
            👋 Welcome to my portfolio
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1 variants={itemVariants} className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          <span className="block text-brand-text">Yash Kumar Sharma</span>
          <span className="h-16 sm:h-20 lg:h-24 flex items-center justify-center">
            <span className="gradient-text text-3xl sm:text-5xl lg:text-6xl">
              {displayText}
              <span className="animate-pulse">|</span>
            </span>
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p variants={itemVariants} className="text-lg sm:text-xl text-brand-textMuted mb-8 max-w-2xl mx-auto">
          Specializing in autonomous AI systems, cybersecurity defense automation, full-stack architecture, and IoT solutions. Building production-grade applications that solve real-world problems.
        </motion.p>

        {/* Location & Status */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-card/50 border border-brand-blue/20">
            <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse"></span>
            <span className="text-sm text-brand-textMuted">Based in India</span>
          </div>
          <div className="text-sm text-brand-textMuted">
            <span className="font-mono">B.Tech Computer Science (IoT) • AKTU 2023–2027</span>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a 
            href="#projects"
            className="px-8 py-3 rounded-lg bg-gradient-to-r from-brand-cyan to-brand-blue text-brand-dark font-semibold hover:shadow-glow-cyan-lg transition-shadow duration-300"
          >
            View My Work
          </a>
          <a 
            href="#contact"
            className="px-8 py-3 rounded-lg border border-brand-cyan/50 text-brand-cyan hover:bg-brand-cyan/10 font-semibold transition-colors duration-300"
          >
            Get in Touch
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          variants={itemVariants}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex justify-center mt-12"
        >
          <svg className="w-6 h-6 text-brand-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  )
}
