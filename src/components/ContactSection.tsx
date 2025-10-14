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
    <section id="contact" className="py-12 sm:py-16 md:py-20 bg-white dark:bg-gray-900">
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 
          className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12 text-center bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Get in Touch
        </motion.h2>
        <div className="max-w-xl mx-auto px-4 sm:px-0">
          <motion.form 
            onSubmit={handleSubmit}
            className="space-y-3 sm:space-y-4"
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
              <label htmlFor="name" className="block text-sm font-medium mb-1">
                Name
              </label>
              <motion.input
                whileFocus={{ 
                  scale: 1.01,
                  boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.1)"
                }}
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2.5 sm:py-3 rounded-xl border-2 border-gray-200 dark:bg-gray-800 dark:border-gray-700 focus:border-blue-500 dark:focus:border-blue-500 transition-all duration-300 outline-none"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <label htmlFor="email" className="block text-sm font-medium mb-1">
                Email
              </label>
              <motion.input
                whileFocus={{ 
                  scale: 1.01,
                  boxShadow: "0 0 0 3px rgba(99, 102, 241, 0.1)"
                }}
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2.5 sm:py-3 rounded-xl border-2 border-gray-200 dark:bg-gray-800 dark:border-gray-700 focus:border-indigo-500 dark:focus:border-indigo-500 transition-all duration-300 outline-none"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
            >
              <label htmlFor="subject" className="block text-sm font-medium mb-1">
                Subject
              </label>
              <motion.input
                whileFocus={{ 
                  scale: 1.01,
                  boxShadow: "0 0 0 3px rgba(168, 85, 247, 0.1)"
                }}
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-2.5 sm:py-3 rounded-xl border-2 border-gray-200 dark:bg-gray-800 dark:border-gray-700 focus:border-purple-500 dark:focus:border-purple-500 transition-all duration-300 outline-none"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <label htmlFor="message" className="block text-sm font-medium mb-1">
                Message
              </label>
              <motion.textarea
                whileFocus={{ 
                  scale: 1.01,
                  boxShadow: "0 0 0 3px rgba(139, 92, 246, 0.1)"
                }}
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={3}
                className="w-full px-4 py-2.5 sm:py-3 rounded-xl border-2 border-gray-200 dark:bg-gray-800 dark:border-gray-700 focus:border-purple-500 dark:focus:border-purple-500 transition-all duration-300 outline-none resize-none"
              ></motion.textarea>
            </motion.div>
            <motion.button
              type="submit"
              disabled={status === 'sending'}
              className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white px-6 py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg shadow-2xl relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45 }}
              whileHover={{ 
                scale: status === 'sending' ? 1 : 1.02,
                y: status === 'sending' ? 0 : -3,
                boxShadow: status === 'sending' ? undefined : "0 20px 40px rgba(59, 130, 246, 0.4)"
              }}
              whileTap={{ scale: status === 'sending' ? 1 : 0.98 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600"
                initial={{ x: "100%" }}
                whileHover={{ x: status === 'sending' ? "100%" : "0%" }}
                transition={{ duration: 0.5 }}
              />
              <span className="relative z-10 flex items-center justify-center gap-3">
                {status === 'idle' && (
                  <>
                    Send Message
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
                    Sending your message...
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
