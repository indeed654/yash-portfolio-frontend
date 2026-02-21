import { motion } from 'framer-motion'
import { useState } from 'react'
import axios from 'axios'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [status, setStatus] = useState({
    type: null, // 'success', 'error', 'loading'
    message: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setStatus({
        type: 'error',
        message: 'Please fill in all fields'
      })
      return
    }

    setStatus({ type: 'loading', message: 'Sending...' })

    try {
      const response = await axios.post('/api/contact', formData)
      setStatus({
        type: 'success',
        message: 'Message sent successfully! I\'ll get back to you soon.'
      })
      setFormData({ name: '', email: '', subject: '', message: '' })
      
      setTimeout(() => {
        setStatus({ type: null, message: '' })
      }, 5000)
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.response?.data?.message || 'Failed to send message. Please try again.'
      })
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
      transition: { duration: 0.6 },
    },
  }

  const contactMethods = [
    {
      title: 'Email',
      value: 'yash.sharma@example.com',
      icon: '✉️',
      color: 'border-brand-cyan'
    },
    {
      title: 'LinkedIn',
      value: '@yashkumarsharma',
      icon: '💼',
      color: 'border-brand-purple'
    },
    {
      title: 'GitHub',
      value: '@yashkumarsharma',
      icon: '💻',
      color: 'border-brand-blue'
    }
  ]

  return (
    <section id="contact" className="section-padding bg-brand-darker relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute -top-40 right-0 w-96 h-96 bg-brand-purple/10 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute -bottom-40 left-0 w-96 h-96 bg-brand-cyan/10 rounded-full blur-3xl opacity-20"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Section Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4">
              <span className="gradient-text">Let's Work Together</span>
            </h2>
            <p className="text-lg text-brand-textMuted max-w-2xl mx-auto">
              Have a project in mind or want to discuss opportunities? I'm always open to interesting conversations about AI, full-stack development, and innovative solutions.
            </p>
          </motion.div>

          {/* Contact Methods */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          >
            {contactMethods.map((method, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className={`p-6 rounded-xl border ${method.color}/30 glow-border-cyan text-center card-hover`}
              >
                <div className="text-3xl mb-3">{method.icon}</div>
                <h3 className="font-semibold text-brand-text mb-2">{method.title}</h3>
                <p className="text-sm text-brand-textMuted">{method.value}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.form
            variants={itemVariants}
            onSubmit={handleSubmit}
            className="glow-border-cyan p-8 md:p-12 rounded-xl border border-brand-cyan/30"
          >
            {/* Form Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* Name */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <label className="block text-sm font-semibold text-brand-text mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-lg bg-brand-card/50 border border-brand-cyan/20 text-brand-text placeholder-brand-textMuted focus:border-brand-cyan focus:outline-none transition-colors duration-300"
                  required
                />
              </motion.div>

              {/* Email */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
              >
                <label className="block text-sm font-semibold text-brand-text mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 rounded-lg bg-brand-card/50 border border-brand-cyan/20 text-brand-text placeholder-brand-textMuted focus:border-brand-cyan focus:outline-none transition-colors duration-300"
                  required
                />
              </motion.div>
            </div>

            {/* Subject */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-6"
            >
              <label className="block text-sm font-semibold text-brand-text mb-2">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Project opportunity, consultation, etc."
                className="w-full px-4 py-3 rounded-lg bg-brand-card/50 border border-brand-cyan/20 text-brand-text placeholder-brand-textMuted focus:border-brand-cyan focus:outline-none transition-colors duration-300"
                required
              />
            </motion.div>

            {/* Message */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="mb-8"
            >
              <label className="block text-sm font-semibold text-brand-text mb-2">
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project or inquiry..."
                rows="6"
                className="w-full px-4 py-3 rounded-lg bg-brand-card/50 border border-brand-cyan/20 text-brand-text placeholder-brand-textMuted focus:border-brand-cyan focus:outline-none resize-none transition-colors duration-300"
                required
              ></textarea>
            </motion.div>

            {/* Status Message */}
            {status.type && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`mb-6 p-4 rounded-lg border ${
                  status.type === 'success'
                    ? 'bg-brand-cyan/10 border-brand-cyan/30 text-brand-cyan'
                    : status.type === 'error'
                    ? 'bg-red-500/10 border-red-500/30 text-red-400'
                    : 'bg-brand-purple/10 border-brand-purple/30 text-brand-purple'
                }`}
              >
                {status.message}
              </motion.div>
            )}

            {/* Submit Button */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={status.type === 'loading'}
              className="w-full md:w-auto px-10 py-3 rounded-lg bg-gradient-to-r from-brand-cyan to-brand-blue text-brand-dark font-semibold hover:shadow-glow-cyan-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
            >
              {status.type === 'loading' ? 'Sending...' : 'Send Message'}
            </motion.button>
          </motion.form>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-12 text-center"
          >
            <p className="text-brand-textMuted">
              Prefer direct messaging? Connect with me on{' '}
              <a href="#" className="text-brand-cyan hover:text-brand-purple transition-colors">
                LinkedIn
              </a>{' '}
              or{' '}
              <a href="#" className="text-brand-cyan hover:text-brand-purple transition-colors">
                GitHub
              </a>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
