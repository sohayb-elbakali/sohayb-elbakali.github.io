'use client'

import { Sparkles, Mail, Phone, Github, Linkedin, ArrowRight, Command, Terminal, Cpu, Code2 } from 'lucide-react'

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-12 px-4 relative overflow-hidden">
      <div className="max-w-3xl mx-auto text-center space-y-6 relative z-10">

        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-gray-200 dark:border-gray-800">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500"></span>
          </span>
          <span className="text-xs font-medium text-gray-600 dark:text-gray-300">Available</span>
        </div>

        {/* Main Content */}
        <div className="space-y-4">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-600 to-indigo-600">Sohayb</span>
            <br />
            <span className="text-xl md:text-3xl text-gray-600 dark:text-gray-400">
              Software Engineer
            </span>
          </h1>

          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
            Building scalable applications with modern technologies
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 pt-2">
            <a
              href="#projects"
              className="px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-all hover:scale-105 flex items-center gap-2"
            >
              <Code2 className="w-4 h-4" />
              View Projects
            </a>
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 hover:border-blue-500 text-sm font-medium transition-all hover:scale-105 flex items-center gap-2"
            >
              Let's Talk
            </a>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          {[
            { icon: Mail, label: 'Email', href: 'mailto:sohaybelbakali@gmail.com' },
            { icon: Phone, label: 'Phone', href: 'tel:+212638742555' },
            { icon: Github, label: 'GitHub', href: 'https://github.com/sohayb-elbakali' },
            { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/sohayb-el-bakali' }
          ].map((item, index) => (
            <a
              key={index}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="group flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg hover:border-blue-500 transition-all text-xs"
            >
              <item.icon className="w-3.5 h-3.5 text-gray-600 dark:text-gray-400 group-hover:text-blue-600 transition-colors" />
              <span className="font-medium text-gray-700 dark:text-gray-300">{item.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HeroSection
