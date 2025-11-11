'use client'

import { useState } from 'react'
import AnimatedSection from './AnimatedSection'
import { motion, AnimatePresence } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { FaPaperPlane, FaCheckCircle, FaExclamationCircle, FaSpinner } from 'react-icons/fa'

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    setErrorMessage('')

    try {
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        to_email: formData.email,  // This will be used in Reply To field
        subject: formData.subject,
        message: formData.message
      }

      const response = await emailjs.send(
        'service_5rhrbbb',      // Your Service ID
        'template_w11ipeh',     // Your Template ID
        templateParams,
        'iUK14_rcjllOIV3WL'     // Your Public Key
      )

      if (response.status === 200) {
        setStatus('success')
        setFormData({ name: '', email: '', subject: '', message: '' })
        setTimeout(() => setStatus('idle'), 5000)
      }
    } catch (error: any) {
      setStatus('error')
      setErrorMessage(error?.text || 'Failed to send message. Please try again.')
      setTimeout(() => setStatus('idle'), 5000)
    }
  }

  const [focusedField, setFocusedField] = useState<string | null>(null)

  return (
    <section id="contact" className="py-8 sm:py-10 bg-gradient-to-br from-white via-blue-50/20 to-indigo-50/20 dark:from-gray-950 dark:via-gray-900/50 dark:to-gray-950 relative overflow-hidden">
      {/* Grid pattern background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 dark:bg-blue-400/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-400/10 dark:bg-indigo-400/5 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        {/* Code symbols */}
        <div className="absolute top-1/4 right-1/4 text-8xl font-mono text-blue-500/5 dark:text-blue-400/5 select-none">&lt;/&gt;</div>
        <div className="absolute bottom-1/3 left-1/4 text-6xl font-mono text-indigo-500/5 dark:text-indigo-400/5 select-none">&#123; &#125;</div>
      </div>

      <AnimatedSection className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Code-style header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block mb-4"
          >
            <span className="font-mono text-sm text-gray-500 dark:text-gray-400">
              <span className="text-blue-600 dark:text-blue-400">const</span>{' '}
              <span className="text-purple-600 dark:text-purple-400">getInTouch</span>{' '}
              <span className="text-gray-600 dark:text-gray-400">=</span>{' '}
              <span className="text-orange-600 dark:text-orange-400">( )</span>{' '}
              <span className="text-blue-600 dark:text-blue-400">=&gt;</span>{' '}
              <span className="text-orange-600 dark:text-orange-400">&#123;</span>
            </span>
          </motion.div>
          
          <motion.h2
            className="text-xl sm:text-2xl lg:text-3xl font-bold mb-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent"
            style={{ backgroundSize: "200% auto" }}
            animate={{
              backgroundPosition: ["0% center", "100% center", "0% center"],
            }}
            transition={{
              backgroundPosition: {
                duration: 5,
                repeat: Infinity,
                ease: "linear"
              }
            }}
          >
            Let's Work Together
          </motion.h2>
          
          <motion.p
            className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-2"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Have a project in mind? I'd love to hear from you. Send me a message and I'll respond as soon as possible.
          </motion.p>
          
          {/* Contact info cards */}
          <motion.div
            className="flex flex-wrap justify-center gap-2 mt-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <motion.a
              href="mailto:sohaybelbakali@gmail.com"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg border border-gray-200 dark:border-gray-700 hover:border-blue-400 dark:hover:border-blue-500 transition-all shadow-sm"
            >
              <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">sohaybelbakali@gmail.com</span>
            </motion.a>
            
            <motion.a
              href="tel:+212638742555"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg border border-gray-200 dark:border-gray-700 hover:border-green-400 dark:hover:border-green-500 transition-all shadow-sm"
            >
              <svg className="w-5 h-5 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">+212 638 742 555</span>
            </motion.a>
          </motion.div>
        </motion.div>

        <div className="max-w-xl mx-auto px-4 sm:px-0">
          <motion.form
            onSubmit={handleSubmit}
            className="relative space-y-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl p-5 sm:p-6 rounded-xl shadow-lg border border-gray-200/50 dark:border-gray-700/50 overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >

            <div>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your Name"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:bg-gray-700/50 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition-all outline-none text-sm text-gray-900 dark:text-white placeholder-gray-400"
              />
            </div>
            <div>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Your Email"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:bg-gray-700/50 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition-all outline-none text-sm text-gray-900 dark:text-white placeholder-gray-400"
              />
            </div>
            <div>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="Subject"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:bg-gray-700/50 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition-all outline-none text-sm text-gray-900 dark:text-white placeholder-gray-400"
              />
            </div>
            <div>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                placeholder="Your Message"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:bg-gray-700/50 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition-all outline-none resize-none text-sm text-gray-900 dark:text-white placeholder-gray-400"
              ></textarea>
            </div>
            <motion.button
              type="submit"
              disabled={status === 'sending'}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-2.5 rounded-lg font-semibold text-sm shadow-md hover:shadow-lg transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              whileHover={{ scale: status === 'sending' ? 1 : 1.01 }}
              whileTap={{ scale: status === 'sending' ? 1 : 0.99 }}
            >
              {status === 'idle' && (
                <>
                  <span>Send Message</span>
                  <FaPaperPlane className="text-sm" />
                </>
              )}
              {status === 'sending' && (
                <>
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <FaSpinner className="text-sm" />
                  </motion.span>
                  <span>Sending...</span>
                </>
              )}
            </motion.button>

            <AnimatePresence mode="wait">
              {status === 'success' && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8, y: -20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: 20 }}
                  transition={{ duration: 0.5, type: "spring", bounce: 0.4 }}
                  className="relative p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-400 rounded-xl overflow-hidden"
                >
                  {/* Animated background particles */}
                  <motion.div
                    className="absolute inset-0 opacity-20"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.2 }}
                  >
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-green-500 rounded-full"
                        initial={{
                          x: "50%",
                          y: "50%",
                          scale: 0
                        }}
                        animate={{
                          x: `${Math.random() * 100}%`,
                          y: `${Math.random() * 100}%`,
                          scale: [0, 1, 0],
                          opacity: [0, 1, 0]
                        }}
                        transition={{
                          duration: 1.5,
                          delay: i * 0.1,
                          ease: "easeOut"
                        }}
                      />
                    ))}
                  </motion.div>

                  <div className="relative z-10 flex items-center gap-3">
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{
                        duration: 0.6,
                        type: "spring",
                        bounce: 0.6,
                        delay: 0.2
                      }}
                      className="flex-shrink-0"
                    >
                      <div className="relative">
                        <FaCheckCircle className="text-4xl text-green-600" />
                        <motion.div
                          className="absolute inset-0 bg-green-400 rounded-full blur-xl"
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1.5, opacity: [0, 0.5, 0] }}
                          transition={{ duration: 1, delay: 0.3 }}
                        />
                      </div>
                    </motion.div>
                    <div className="flex-1">
                      <motion.h3
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-lg font-bold text-green-800 mb-0.5"
                      >
                        Message Sent Successfully! 🎉
                      </motion.h3>
                      <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-sm text-green-700"
                      >
                        Thank you for reaching out! I'll get back to you soon.
                      </motion.p>
                    </div>
                  </div>

                  {/* Progress bar animation */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-1 bg-green-500"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 5, ease: "linear" }}
                    style={{ transformOrigin: "left" }}
                  />
                </motion.div>
              )}

              {status === 'error' && (
                <motion.div
                  key="error"
                  initial={{ opacity: 0, scale: 0.8, y: -20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: 20 }}
                  transition={{ duration: 0.5, type: "spring", bounce: 0.4 }}
                  className="relative p-4 bg-gradient-to-r from-red-50 to-pink-50 border-2 border-red-400 rounded-xl overflow-hidden"
                >
                  {/* Error shake animation background */}
                  <motion.div
                    className="absolute inset-0 bg-red-100 opacity-30"
                    animate={{
                      x: [-5, 5, -5, 5, 0],
                    }}
                    transition={{ duration: 0.5 }}
                  />

                  <div className="relative z-10 flex items-center gap-3">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{
                        scale: [1, 1.2, 1],
                        rotate: [-10, 10, -10, 10, 0]
                      }}
                      transition={{
                        duration: 0.6,
                        times: [0, 0.2, 0.4, 0.6, 1]
                      }}
                      className="flex-shrink-0"
                    >
                      <FaExclamationCircle className="text-4xl text-red-600" />
                    </motion.div>
                    <div className="flex-1">
                      <motion.h3
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg font-bold text-red-800 mb-0.5"
                      >
                        Oops! Something went wrong
                      </motion.h3>
                      <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-sm text-red-700"
                      >
                        {errorMessage || 'Failed to send message. Please try again.'}
                      </motion.p>
                    </div>
                  </div>

                  {/* Progress bar for auto-dismiss */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-1 bg-red-500"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 5, ease: "linear" }}
                    style={{ transformOrigin: "left" }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>
          
          {/* Closing bracket decoration */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-6"
          >
            <span className="font-mono text-sm text-gray-500 dark:text-gray-400">
              <span className="text-orange-600 dark:text-orange-400">&#125;</span>
            </span>
          </motion.div>
        </div>
      </AnimatedSection>
    </section>
  )
}
