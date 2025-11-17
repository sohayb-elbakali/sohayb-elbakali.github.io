'use client'

import { Sparkles, Mail, Phone, Github, Linkedin, ArrowRight } from 'lucide-react'

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-24 pb-16 px-6">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-gray-800 rounded-full">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-sm text-gray-600 dark:text-gray-400">Available for work</span>
        </div>

        {/* Main Content */}
        <div className="space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white tracking-tight">
            Hi, I'm <span className="text-blue-600">Sohayb</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 font-light max-w-2xl mx-auto">
            Software Engineering Student crafting digital experiences with code
          </p>

          <div className="flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-500">
            <Sparkles className="w-4 h-4" />
            <span>DevOps • Spring Boot • MERN Stack</span>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="mailto:sohaybelbakali@gmail.com"
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-200 dark:border-gray-800 rounded-xl hover:border-gray-300 dark:hover:border-gray-700 transition-colors"
          >
            <Mail className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            <span className="text-sm text-gray-700 dark:text-gray-300">Email</span>
          </a>
          
          <a
            href="tel:+212638742555"
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-200 dark:border-gray-800 rounded-xl hover:border-gray-300 dark:hover:border-gray-700 transition-colors"
          >
            <Phone className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            <span className="text-sm text-gray-700 dark:text-gray-300">Phone</span>
          </a>
          
          <a
            href="https://github.com/sohayb-elbakali"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-200 dark:border-gray-800 rounded-xl hover:border-gray-300 dark:hover:border-gray-700 transition-colors"
          >
            <Github className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            <span className="text-sm text-gray-700 dark:text-gray-300">GitHub</span>
          </a>
          
          <a
            href="https://linkedin.com/in/sohayb-el-bakali"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-200 dark:border-gray-800 rounded-xl hover:border-gray-300 dark:hover:border-gray-700 transition-colors"
          >
            <Linkedin className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            <span className="text-sm text-gray-700 dark:text-gray-300">LinkedIn</span>
          </a>
        </div>

        {/* CTA */}
        <div className="pt-4">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl font-medium hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
          >
            <span>Let's talk</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
