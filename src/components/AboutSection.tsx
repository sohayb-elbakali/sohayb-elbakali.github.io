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
    { icon: Rocket, text: 'Full-stack development', color: 'text-blue-600' },
    { icon: Target, text: 'Cloud-native systems', color: 'text-sky-600' },
    { icon: Heart, text: 'Clean architecture', color: 'text-pink-600' }
  ]

  return (
    <section id="about" className="py-16 px-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-sky-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-medium mb-3">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-blue-500"></span>
            </span>
            Open to work
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">
            About Me
          </h2>

          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-4">
            Software engineering student with experience in full-stack development, backend engineering, and cloud-native systems. Building scalable applications with Spring Boot, Angular, and MERN stack.
          </p>

          <div className="flex flex-wrap justify-center gap-2">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="inline-flex items-center gap-1.5 px-3 py-1 border border-gray-200 dark:border-gray-800 rounded-full bg-white dark:bg-gray-900/50 text-xs"
              >
                <item.icon className={`w-3.5 h-3.5 ${item.color}`} />
                <span className="font-medium text-gray-700 dark:text-gray-300">{item.text}</span>
              </div>
            ))}
          </div>
        </div>


      </div>
    </section>
  )
}

export default AboutSection
