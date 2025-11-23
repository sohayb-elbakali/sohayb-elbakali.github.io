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
    { icon: Target, text: 'Cloud-native systems', color: 'text-purple-600' },
    { icon: Heart, text: 'Clean architecture', color: 'text-pink-600' }
  ]

  return (
    <section id="about" className="min-h-screen flex items-center py-32 px-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-purple-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                Open to work
              </div>

              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
                Building digital <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                  experiences that matter
                </span>
              </h2>
            </div>

            <div className="space-y-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              <p>
                Software engineering student with solid experience in full-stack development, backend engineering, and cloud-native systems. I design and build scalable applications using modern frameworks such as Spring Boot, Angular, and the MERN stack.
              </p>
              <p>
                Passionate about DevOps culture, cloud technologies, and AI-enhanced development workflows. I am driven to contribute to innovative, high-impact engineering projects.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-gray-800 rounded-full bg-white dark:bg-gray-900/50 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <item.icon className={`w-4 h-4 ${item.color}`} />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Activity Dashboard */}
          <div className="relative">
            <div className="relative z-10 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl shadow-2xl overflow-hidden">
              {/* Window Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="text-xs font-mono text-gray-400">dev_activity.log</div>
                <Activity className="w-4 h-4 text-gray-400" />
              </div>

              {/* Dashboard Content */}
              <div className="p-6 space-y-6">
                {/* Terminal */}
                <div className="font-mono text-sm bg-gray-900 text-gray-300 p-4 rounded-xl border border-gray-800">
                  <div className="flex items-center gap-2 text-green-400 mb-2">
                    <Terminal className="w-4 h-4" />
                    <span>~/projects/portfolio</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <span className="text-blue-400">➜</span>
                      <span>{terminalLines[terminalStep].cmd}</span>
                    </div>
                    <div className="text-gray-500 pl-4">
                      {terminalLines[terminalStep].output}
                    </div>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600">
                        <Cpu className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Focus</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">100%</div>
                  </div>
                  <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-900/10 border border-purple-100 dark:border-purple-900/30">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30 text-purple-600">
                        <Coffee className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Caffeine</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">High</div>
                  </div>
                </div>

                {/* Contribution Heatmap (Simulated) */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400 flex items-center gap-2">
                      <GitBranch className="w-4 h-4" />
                      Contribution Activity
                    </span>
                    <span className="text-xs text-green-500 font-medium">High Activity</span>
                  </div>
                  <div className="grid grid-cols-12 gap-1">
                    {[...Array(48)].map((_, i) => (
                      <div
                        key={i}
                        className={`aspect-square rounded-sm ${Math.random() > 0.5
                          ? 'bg-green-500/20 dark:bg-green-500/20'
                          : Math.random() > 0.3
                            ? 'bg-green-500/40 dark:bg-green-500/40'
                            : 'bg-green-500 dark:bg-green-500'
                          }`}
                        style={{ opacity: Math.random() * 0.5 + 0.5 }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements behind the card */}
            <div className="absolute -top-6 -right-6 w-full h-full border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-3xl -z-10" />
            <div className="absolute -bottom-6 -left-6 w-full h-full border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-3xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
