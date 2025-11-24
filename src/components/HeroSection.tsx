'use client'

import { Mail, Phone, Code2, Sparkles, Zap, ArrowRight, Github, Linkedin } from 'lucide-react'
import { motion } from 'framer-motion'

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-24 pb-16 px-6 relative overflow-hidden">
      {/* Decorative elements - Simplified */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-3xl"
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl"
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <div className="max-w-4xl mx-auto text-center space-y-10 relative z-10">

        {/* Status Badge - Simplified */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800/30 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-xs font-medium text-blue-800 dark:text-blue-200">Available for opportunities</span>
          </div>
        </motion.div>

        {/* Main Content */}
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-gray-900 dark:text-white tracking-tight leading-tight">
              Hi, I'm{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
                Sohayb
              </span>
            </h1>

            {/* Roles - Simplified to text/subtle pills */}
            <div className="flex items-center justify-center gap-3 text-lg md:text-xl text-gray-600 dark:text-gray-300 font-medium">
              <span>Software Engineer</span>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500/50"></span>
              <span>Full-Stack Developer</span>
            </div>
          </div>

          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Building <span className="text-gray-900 dark:text-white font-medium">scalable applications</span> and <span className="text-gray-900 dark:text-white font-medium">cloud-native systems</span>.
            Focused on delivering exceptional user experiences through modern technology.
          </p>

          {/* CTA Buttons - Minimalist */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <motion.a
              href="#projects"
              className="group px-8 py-3.5 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-semibold transition-all hover:scale-105 flex items-center gap-2"
              whileTap={{ scale: 0.98 }}
            >
              View My Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.a>

            <motion.a
              href="#contact"
              className="px-8 py-3.5 rounded-full bg-transparent border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white text-sm font-semibold transition-all hover:bg-gray-50 dark:hover:bg-gray-800/50"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Contact Me
            </motion.a>
          </div>
        </motion.div>

        {/* Quick Stats - Clean Row */}
        <motion.div
          className="grid grid-cols-3 gap-8 pt-8 max-w-lg mx-auto border-t border-gray-100 dark:border-gray-800/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {[
            { label: 'Projects', value: '10+' },
            { label: 'Technologies', value: '20+' },
            { label: 'Certifications', value: '4+' }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
              <div className="text-xs md:text-sm text-gray-500 dark:text-gray-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Social Links - Minimal */}
        <motion.div
          className="flex items-center justify-center gap-6 pt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {[
            { icon: Mail, href: "mailto:sohaybelbakali@gmail.com", label: "Email" },
            { icon: Phone, href: "tel:+212638742555", label: "Phone" },
            { icon: Github, href: "https://github.com/sohayb-elbakali", label: "GitHub" },
            { icon: Linkedin, href: "https://linkedin.com/in/sohayb-el-bakali", label: "LinkedIn" }
          ].map((social, index) => (
            <motion.a
              key={index}
              href={social.href}
              target={social.href.startsWith('http') ? "_blank" : undefined}
              rel={social.href.startsWith('http') ? "noopener noreferrer" : undefined}
              className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              title={social.label}
            >
              <social.icon className="w-5 h-5" />
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
