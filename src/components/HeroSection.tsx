'use client'

import { Mail, Phone, Code2, Sparkles, Zap, ArrowRight, Github, Linkedin, Terminal, Cpu } from 'lucide-react'
import { motion } from 'framer-motion'

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-32 pb-20 px-6 relative overflow-hidden bg-white/50 dark:bg-gray-950/50">
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50/20 via-transparent to-transparent dark:from-blue-950/20 pointer-events-none" />

      {/* Animated Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        <motion.div
          className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[100px]"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3], x: [0, 50, 0], y: [0, -50, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[100px]"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3], x: [0, -50, 0], y: [0, 50, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>

      <div className="max-w-5xl mx-auto text-center space-y-12 relative z-10">

        {/* Status Badge - Premium Glass */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex justify-center"
        >
          <div className="group relative inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/80 dark:bg-gray-900/80 border border-blue-100 dark:border-blue-900/30 backdrop-blur-md shadow-sm hover:shadow-md hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
            </span>
            <span className="text-sm font-semibold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300">
              Available for opportunities
            </span>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </motion.div>

        {/* Main Content */}
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          <div className="space-y-6">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-gray-900 dark:text-white tracking-tight leading-[1.1] drop-shadow-sm">
              Hi, I'm{' '}
              <motion.span
                className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 dark:from-blue-400 dark:via-indigo-400 dark:to-violet-400 background-animate"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, type: "spring", bounce: 0.5 }}
                whileHover={{ scale: 1.05 }}
              >
                Sohayb
              </motion.span>
            </h1>

            {/* Roles - Enhanced visual hierarchy */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-xl md:text-2xl text-gray-600 dark:text-gray-300 font-medium">
              <span className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                Software Engineer
              </span>
              <span className="hidden sm:block w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-gray-700"></span>
              <span className="flex items-center gap-2">
                <Cpu className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                Full-Stack Developer
              </span>
            </div>
          </div>

          {/* CTA Buttons - Interactive & Glassy */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-6">
            <motion.a
              href="#projects"
              className="group relative px-8 py-4 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-bold shadow-lg shadow-blue-500/20 dark:shadow-blue-900/10 overflow-hidden transition-all hover:scale-105 hover:shadow-xl hover:shadow-blue-500/30"
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10 flex items-center gap-2">
                View My Work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.a>

            <motion.a
              href="#contact"
              className="px-8 py-4 rounded-full bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 text-sm font-bold transition-all hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600 backdrop-blur-sm shadow-sm hover:shadow"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Contact Me
            </motion.a>
          </div>
        </motion.div>

        {/* Quick Stats - Floating Cards */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-10 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {[
            { label: 'Projects Completed', value: '10+' },
            { label: 'Technologies Mastered', value: '20+' },
            { label: 'Professional Certifications', value: '4+' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className={`p-6 rounded-2xl bg-white/50 dark:bg-gray-900/30 border border-white/50 dark:border-gray-800 backdrop-blur-sm shadow-sm hover:shadow-md hover:bg-white/80 dark:hover:bg-gray-900/50 transition-all duration-300 ${index === 2 ? 'col-span-2 md:col-span-1' : ''}`}
              whileHover={{ y: -5 }}
            >
              <div className="text-3xl md:text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-br from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
                {stat.value}
              </div>
              <div className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-500 mt-2">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Social Links - Bottom Anchor */}
        <motion.div
          className="flex items-center justify-center gap-8 pt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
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
              className="group p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300"
              whileHover={{ scale: 1.15, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              title={social.label}
            >
              <social.icon className="w-5 h-5 text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
