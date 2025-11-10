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
    <section id="contact" className="py-16 sm:py-20 md:py-24 bg-gradient-to-br from-white via-blue-50/20 to-indigo-50/20 dark:from-gray-950 dark:via-gray-900/50 dark:to-gray-950 relative overflow-hidden">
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

      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-16"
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
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent"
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
            className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-4"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Have a project in mind? I'd love to hear from you. Send me a message and I'll respond as soon as possible.
          </motion.p>
          
          {/* Contact info cards */}
          <motion.div
            className="flex flex-wrap justify-center gap-4 mt-8"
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

        <div className="max-w-3xl mx-auto px-4 sm:px-0">
          <motion.form
            onSubmit={handleSubmit}
            className="relative space-y-6 bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl p-8 sm:p-12 rounded-3xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Terminal-style header decoration */}
            <div className="absolute top-0 left-0 right-0 h-10 bg-gradient-to-b from-gray-100/80 to-transparent dark:from-gray-900/80 flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
              <span className="ml-4 text-xs font-mono text-gray-500 dark:text-gray-400">contact_form.tsx</span>
            </div>
            
            <div className="pt-6"></div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="relative group"
            >
              <motion.input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onFocus={() => setFocusedField('name')}
                onBlur={() => setFocusedField(null)}
                required
                placeholder=" "
                className="peer w-full px-5 py-4 rounded-xl border-2 border-gray-200 dark:bg-gray-700/50 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 transition-all duration-200 outline-none text-gray-900 dark:text-white placeholder-transparent"
                animate={{
                  borderColor: focusedField === 'name' ? 'rgb(59, 130, 246)' : undefined
                }}
              />
              <label 
                htmlFor="name" 
                className="absolute left-4 -top-2.5 bg-white dark:bg-gray-700/50 px-2 text-sm font-semibold text-gray-600 dark:text-gray-300 transition-all
                  peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-4 peer-placeholder-shown:left-5
                  peer-focus:-top-2.5 peer-focus:left-4 peer-focus:text-sm peer-focus:text-blue-600 dark:peer-focus:text-blue-400"
              >
                Your Name
              </label>
              {/* Icon indicator */}
              <motion.div
                className="absolute right-4 top-4 text-gray-400"
                animate={{
                  scale: focusedField === 'name' ? 1.2 : 1,
                  color: focusedField === 'name' ? 'rgb(59, 130, 246)' : undefined
                }}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative group"
            >
              <motion.input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                required
                placeholder=" "
                className="peer w-full px-5 py-4 rounded-xl border-2 border-gray-200 dark:bg-gray-700/50 dark:border-gray-600 focus:border-indigo-500 dark:focus:border-indigo-400 transition-all duration-200 outline-none text-gray-900 dark:text-white placeholder-transparent"
                animate={{
                  borderColor: focusedField === 'email' ? 'rgb(99, 102, 241)' : undefined
                }}
              />
              <label 
                htmlFor="email" 
                className="absolute left-4 -top-2.5 bg-white dark:bg-gray-700/50 px-2 text-sm font-semibold text-gray-600 dark:text-gray-300 transition-all
                  peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-4 peer-placeholder-shown:left-5
                  peer-focus:-top-2.5 peer-focus:left-4 peer-focus:text-sm peer-focus:text-indigo-600 dark:peer-focus:text-indigo-400"
              >
                Email Address
              </label>
              <motion.div
                className="absolute right-4 top-4 text-gray-400"
                animate={{
                  scale: focusedField === 'email' ? 1.2 : 1,
                  color: focusedField === 'email' ? 'rgb(99, 102, 241)' : undefined
                }}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
              className="relative group"
            >
              <motion.input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                onFocus={() => setFocusedField('subject')}
                onBlur={() => setFocusedField(null)}
                required
                placeholder=" "
                className="peer w-full px-5 py-4 rounded-xl border-2 border-gray-200 dark:bg-gray-700/50 dark:border-gray-600 focus:border-purple-500 dark:focus:border-purple-400 transition-all duration-200 outline-none text-gray-900 dark:text-white placeholder-transparent"
                animate={{
                  borderColor: focusedField === 'subject' ? 'rgb(168, 85, 247)' : undefined
                }}
              />
              <label 
                htmlFor="subject" 
                className="absolute left-4 -top-2.5 bg-white dark:bg-gray-700/50 px-2 text-sm font-semibold text-gray-600 dark:text-gray-300 transition-all
                  peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-4 peer-placeholder-shown:left-5
                  peer-focus:-top-2.5 peer-focus:left-4 peer-focus:text-sm peer-focus:text-purple-600 dark:peer-focus:text-purple-400"
              >
                Subject
              </label>
              <motion.div
                className="absolute right-4 top-4 text-gray-400"
                animate={{
                  scale: focusedField === 'subject' ? 1.2 : 1,
                  color: focusedField === 'subject' ? 'rgb(168, 85, 247)' : undefined
                }}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                </svg>
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="relative group"
            >
              <motion.textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                onFocus={() => setFocusedField('message')}
                onBlur={() => setFocusedField(null)}
                required
                rows={5}
                placeholder=" "
                className="peer w-full px-5 py-4 rounded-xl border-2 border-gray-200 dark:bg-gray-700/50 dark:border-gray-600 focus:border-purple-500 dark:focus:border-purple-400 transition-all duration-200 outline-none resize-none text-gray-900 dark:text-white placeholder-transparent"
                animate={{
                  borderColor: focusedField === 'message' ? 'rgb(139, 92, 246)' : undefined
                }}
              ></motion.textarea>
              <label 
                htmlFor="message" 
                className="absolute left-4 -top-2.5 bg-white dark:bg-gray-700/50 px-2 text-sm font-semibold text-gray-600 dark:text-gray-300 transition-all
                  peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-4 peer-placeholder-shown:left-5
                  peer-focus:-top-2.5 peer-focus:left-4 peer-focus:text-sm peer-focus:text-purple-600 dark:peer-focus:text-purple-400"
              >
                Your Message
              </label>
              <motion.div
                className="absolute right-4 top-4 text-gray-400"
                animate={{
                  scale: focusedField === 'message' ? 1.2 : 1,
                  color: focusedField === 'message' ? 'rgb(139, 92, 246)' : undefined
                }}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </motion.div>
              {/* Character count */}
              <div className="absolute bottom-3 right-4 text-xs text-gray-400 dark:text-gray-500">
                {formData.message.length} characters
              </div>
            </motion.div>
            <motion.button
              type="submit"
              disabled={status === 'sending'}
              className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white px-8 py-5 rounded-xl font-bold text-lg shadow-2xl relative overflow-hidden group disabled:opacity-60 disabled:cursor-not-allowed mt-4"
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
              
              {/* Corner decorations */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-white/30 rounded-tl-xl"></div>
              <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-white/30 rounded-tr-xl"></div>
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-white/30 rounded-bl-xl"></div>
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-white/30 rounded-br-xl"></div>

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
