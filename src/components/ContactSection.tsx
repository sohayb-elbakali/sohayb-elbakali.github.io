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

  return (
    <section id="contact" className="py-16 sm:py-20 md:py-24 bg-gradient-to-br from-gray-50 via-blue-50/30 to-indigo-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent"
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
            className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Have a project in mind? I'd love to hear from you. Send me a message and I'll respond as soon as possible.
          </motion.p>
        </motion.div>

        <div className="max-w-2xl mx-auto px-4 sm:px-0">
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-5 sm:space-y-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl p-8 sm:p-10 rounded-3xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <label htmlFor="name" className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                Your Name
              </label>
              <motion.input
                whileFocus={{
                  scale: 1.01,
                  boxShadow: "0 0 0 4px rgba(59, 130, 246, 0.15)"
                }}
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
                className="w-full px-5 py-3.5 sm:py-4 rounded-xl border-2 border-gray-200 dark:bg-gray-700/50 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 transition-all duration-200 outline-none text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <label htmlFor="email" className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                Email Address
              </label>
              <motion.input
                whileFocus={{
                  scale: 1.01,
                  boxShadow: "0 0 0 4px rgba(99, 102, 241, 0.15)"
                }}
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="john@example.com"
                className="w-full px-5 py-3.5 sm:py-4 rounded-xl border-2 border-gray-200 dark:bg-gray-700/50 dark:border-gray-600 focus:border-indigo-500 dark:focus:border-indigo-400 transition-all duration-200 outline-none text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
            >
              <label htmlFor="subject" className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                Subject
              </label>
              <motion.input
                whileFocus={{
                  scale: 1.01,
                  boxShadow: "0 0 0 4px rgba(168, 85, 247, 0.15)"
                }}
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="Project Collaboration"
                className="w-full px-5 py-3.5 sm:py-4 rounded-xl border-2 border-gray-200 dark:bg-gray-700/50 dark:border-gray-600 focus:border-purple-500 dark:focus:border-purple-400 transition-all duration-200 outline-none text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <label htmlFor="message" className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                Your Message
              </label>
              <motion.textarea
                whileFocus={{
                  scale: 1.01,
                  boxShadow: "0 0 0 4px rgba(139, 92, 246, 0.15)"
                }}
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Tell me about your project..."
                className="w-full px-5 py-3.5 sm:py-4 rounded-xl border-2 border-gray-200 dark:bg-gray-700/50 dark:border-gray-600 focus:border-purple-500 dark:focus:border-purple-400 transition-all duration-200 outline-none resize-none text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
              ></motion.textarea>
            </motion.div>
            <motion.button
              type="submit"
              disabled={status === 'sending'}
              className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white px-8 py-4 sm:py-5 rounded-xl font-bold text-base sm:text-lg shadow-2xl relative overflow-hidden group disabled:opacity-60 disabled:cursor-not-allowed mt-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45 }}
              whileHover={{
                scale: status === 'sending' ? 1 : 1.02,
                y: status === 'sending' ? 0 : -4,
                boxShadow: status === 'sending' ? undefined : "0 25px 50px rgba(59, 130, 246, 0.5)"
              }}
              whileTap={{ scale: status === 'sending' ? 1 : 0.98 }}
            >
              {/* Animated gradient overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600"
                initial={{ x: "100%" }}
                whileHover={{ x: status === 'sending' ? "100%" : "0%" }}
                transition={{ duration: 0.6 }}
              />

              {/* Shimmer effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{
                  x: ["-100%", "200%"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />

              <span className="relative z-10 flex items-center justify-center gap-3">
                {status === 'idle' && (
                  <>
                    <span>Send Message</span>
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <FaPaperPlane className="text-xl" />
                    </motion.span>
                  </>
                )}
                {status === 'sending' && (
                  <>
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <FaSpinner className="text-xl" />
                    </motion.span>
                    <span>Sending...</span>
                  </>
                )}
              </span>
            </motion.button>

            <AnimatePresence mode="wait">
              {status === 'success' && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8, y: -20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: 20 }}
                  transition={{ duration: 0.5, type: "spring", bounce: 0.4 }}
                  className="relative p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-400 rounded-2xl overflow-hidden"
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

                  <div className="relative z-10 flex items-center gap-4">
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
                        <FaCheckCircle className="text-5xl text-green-600" />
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
                        className="text-xl font-bold text-green-800 mb-1"
                      >
                        Message Sent Successfully! 🎉
                      </motion.h3>
                      <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-green-700"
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
                  className="relative p-6 bg-gradient-to-r from-red-50 to-pink-50 border-2 border-red-400 rounded-2xl overflow-hidden"
                >
                  {/* Error shake animation background */}
                  <motion.div
                    className="absolute inset-0 bg-red-100 opacity-30"
                    animate={{
                      x: [-5, 5, -5, 5, 0],
                    }}
                    transition={{ duration: 0.5 }}
                  />

                  <div className="relative z-10 flex items-center gap-4">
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
                      <FaExclamationCircle className="text-5xl text-red-600" />
                    </motion.div>
                    <div className="flex-1">
                      <motion.h3
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl font-bold text-red-800 mb-1"
                      >
                        Oops! Something went wrong
                      </motion.h3>
                      <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-red-700"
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
        </div>
      </AnimatedSection>
    </section>
  )
}
