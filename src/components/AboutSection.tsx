'use client'

import React, { useState, useEffect } from 'react'
import { User, Code2, Sparkles, Rocket, Target, Heart, Terminal, Cpu, GitBranch, Coffee, Zap, Activity } from 'lucide-react'

const AboutSection = () => {
  const [terminalStep, setTerminalStep] = useState(0)

  const terminalLines = [
    { cmd: 'git commit -m "feat: building the future"', output: '✓ [main 8f23a1] feat: building the future' },
    { cmd: 'npm run build', output: '✓ Building production bundle...' },
    { cmd: 'tests --run', output: '✓ All tests passed (42/42)' },
    { cmd: 'deploy --prod', output: '🚀 Deployed successfully!' },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setTerminalStep((prev) => (prev + 1) % terminalLines.length)
    }, 2500)
    return () => clearInterval(timer)
  }, [])

  const highlights = [
    { icon: Rocket, text: 'Full-stack development' },
    { icon: Target, text: 'Cloud-native systems' },
    { icon: Heart, text: 'Clean architecture' }
  ]

  return (
    <section id="about" className="py-20 px-4 relative overflow-hidden bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-950 dark:to-gray-900/50">
      {/* Section Separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />

      {/* Background Elements - Simplified */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-indigo-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/10 text-blue-600 dark:text-blue-400 text-xs font-medium mb-4 border border-blue-100 dark:border-blue-800/30">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Open to work
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            About Me
          </h2>
        </div>

        {/* Main Content with Profile Picture */}
        <div className="grid md:grid-cols-[300px,1fr] gap-8 items-start">
          {/* Profile Picture */}
          <div className="mx-auto md:mx-0">
            <div className="relative group">
              {/* Decorative rings - Simplified */}
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full opacity-20 blur-xl group-hover:opacity-30 transition-opacity duration-300"></div>
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full opacity-40 animate-spin-slow"></div>

              {/* Profile Image */}
              <div className="relative w-64 h-64 rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-2xl">
                <img
                  src="/profile-placeholder.png"
                  alt="Sohayb El Bakali"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Status Badge */}
              <div className="absolute bottom-4 right-4 px-3 py-1.5 bg-green-500 text-white text-xs font-bold rounded-full shadow-lg flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                </span>
                Available
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-6">
            <div className="p-6 border border-gray-200/50 dark:border-gray-800/50 rounded-2xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm shadow-xl">
              <div className="flex items-center gap-2 mb-4">
                <User className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Who I Am</h3>
              </div>
              <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300 mb-4">
                I'm a passionate <span className="font-semibold text-blue-600 dark:text-blue-400">Software Engineering student</span> at the School of Information Sciences (ESI) in Rabat, specializing in <span className="font-semibold">Information Systems and Digital Transformation</span>. With hands-on experience in building enterprise-grade applications, I thrive on solving complex problems and creating innovative solutions.
              </p>
              <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                My journey spans <span className="font-semibold text-gray-900 dark:text-white">full-stack development</span>, <span className="font-semibold text-gray-900 dark:text-white">cloud-native architectures</span>, and <span className="font-semibold text-gray-900 dark:text-white">AI-powered systems</span>. I've worked with companies like Veolia and Marketing Confort, delivering scalable microservices, mobile applications, and intelligent platforms that make a real impact.
              </p>
            </div>

            <div className="p-6 border border-gray-200/50 dark:border-gray-800/50 rounded-2xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm shadow-xl">
              <div className="flex items-center gap-2 mb-4">
                <Rocket className="w-5 h-5 text-indigo-600" />
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">What I Do</h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {highlights.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 px-3 py-2 border border-gray-200 dark:border-gray-800 rounded-lg bg-gray-50 dark:bg-gray-900/50 hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
                  >
                    <item.icon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{item.text}</span>
                  </div>
                ))}
                <div className="flex items-center gap-2 px-3 py-2 border border-gray-200 dark:border-gray-800 rounded-lg bg-gray-50 dark:bg-gray-900/50 hover:border-blue-300 dark:hover:border-blue-700 transition-colors">
                  <Cpu className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">AI/ML integration</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 border border-gray-200 dark:border-gray-800 rounded-lg bg-gray-50 dark:bg-gray-900/50 hover:border-blue-300 dark:hover:border-blue-700 transition-colors">
                  <GitBranch className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">DevOps & CI/CD</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 border border-gray-200 dark:border-gray-800 rounded-lg bg-gray-50 dark:bg-gray-900/50 hover:border-blue-300 dark:hover:border-blue-700 transition-colors">
                  <Terminal className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Microservices</span>
                </div>
              </div>
            </div>

            <div className="p-6 border border-gray-200/50 dark:border-gray-800/50 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 backdrop-blur-sm shadow-xl">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Current Focus</h3>
              </div>
              <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                Currently working on <span className="font-semibold text-blue-600 dark:text-blue-400">TalentBrains</span>, an AI-powered talent matching platform using vector embeddings and machine learning. I'm also exploring advanced cloud architectures on AWS and building production-ready applications with modern tech stacks.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </section>
  )
}

export default AboutSection
