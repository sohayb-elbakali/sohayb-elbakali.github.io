'use client'

import { Sparkles, Mail, Phone, Github, Linkedin, ArrowRight, Command, Terminal, Cpu, Code2 } from 'lucide-react'

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-32 pb-16 px-6 relative overflow-hidden">

      {/* Floating Background Keys - Desktop Only */}
      <div className="hidden md:block absolute inset-0 pointer-events-none select-none overflow-hidden">
        {/* Key 1: Command */}
        <div className="absolute top-1/4 left-1/4 animate-float-slow opacity-20 dark:opacity-10">
          <div className="w-16 h-16 rounded-2xl bg-white dark:bg-gray-800 border-b-4 border-gray-200 dark:border-gray-700 flex items-center justify-center transform -rotate-12">
            <Command className="w-8 h-8 text-gray-400" />
          </div>
        </div>

        {/* Key 2: Shift */}
        <div className="absolute bottom-1/4 right-1/4 animate-float-medium opacity-20 dark:opacity-10">
          <div className="w-20 h-16 rounded-2xl bg-white dark:bg-gray-800 border-b-4 border-gray-200 dark:border-gray-700 flex items-center justify-center transform rotate-6">
            <span className="font-mono text-xl font-bold text-gray-400">⇧</span>
          </div>
        </div>

        {/* Key 3: Code */}
        <div className="absolute top-1/3 right-20 animate-float-fast opacity-20 dark:opacity-10">
          <div className="w-14 h-14 rounded-2xl bg-white dark:bg-gray-800 border-b-4 border-gray-200 dark:border-gray-700 flex items-center justify-center transform -rotate-6">
            <span className="font-mono text-lg font-bold text-gray-400">{'</>'}</span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">

        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-gray-200 dark:border-gray-800 shadow-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-sm font-medium text-gray-600 dark:text-gray-300">System Online & Available</span>
        </div>

        {/* Main Content */}
        <div className="space-y-8 relative">
          {/* Profile Picture */}
          <div className="relative w-32 h-32 mx-auto mb-8">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 blur-lg opacity-50 animate-pulse" />
            <img
              src="/profile-placeholder.png"
              alt="Sohayb El Bakali"
              className="relative w-full h-full object-cover rounded-full border-4 border-white dark:border-gray-900 shadow-xl"
            />
            <div className="absolute bottom-1 right-1 w-8 h-8 bg-white dark:bg-gray-900 rounded-full flex items-center justify-center border-2 border-gray-100 dark:border-gray-800">
              <span className="text-lg">👋</span>
            </div>
          </div>

          {/* Glow effect behind text */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-500/20 dark:bg-blue-500/10 blur-[100px] -z-10 rounded-full" />

          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6 tracking-tight">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-600 to-indigo-600 animate-gradient-x">Sohayb</span>
            <br />
            <span className="text-3xl md:text-5xl text-gray-600 dark:text-gray-400">
              Software Engineer
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Building scalable applications with modern technologies.
            Focused on performance, user experience, and clean code.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#projects"
              className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all hover:scale-105 hover:shadow-lg hover:shadow-blue-500/30 flex items-center gap-2"
            >
              <Code2 className="w-5 h-5" />
              View Projects
            </a>
            <a
              href="#contact"
              className="px-8 py-4 rounded-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 transition-all hover:scale-105 flex items-center gap-2 group"
            >
              <ArrowRight className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
              Let's Talk
            </a>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex flex-wrap justify-center gap-3">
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
              className="group flex items-center gap-2 px-5 py-3 bg-white dark:bg-gray-900 border-b-4 border-gray-200 dark:border-gray-800 rounded-xl hover:-translate-y-1 active:translate-y-0 active:border-b-0 transition-all duration-200"
            >
              <item.icon className="w-4 h-4 text-gray-600 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{item.label}</span>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="pt-8">
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 rounded-2xl font-medium hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300 hover:-translate-y-1"
          >
            <span className="font-bold">Let's talk</span>
            <div className="flex items-center justify-center w-6 h-6 rounded bg-white/20 dark:bg-black/10 text-xs font-mono group-hover:rotate-90 transition-transform duration-300">
              ↵
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
