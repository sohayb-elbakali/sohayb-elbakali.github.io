'use client'

import { Briefcase, Calendar, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'

export default function ExperienceSection() {
  const experiences = [
    {
      title: "Full Stack Development Intern",
      company: "Marketing Confort",
      location: "Fes, Morocco",
      period: "July – Aug 2025",
      description: [
        "Architected scalable Microservices using Spring Boot (Eureka, API Gateway)",
        "Built responsive client apps with Next.js & React Native (managed via Zustand)",
        "Implemented secure JWT authentication & applied Clean Architecture best practices"
      ],
      tech: ["Spring Boot", "Microservices", "Next.js", "React Native", "Zustand", "JWT"],
      current: true
    },
    {
      title: "Software Development Intern",
      company: "Amendis (Veolia Group)",
      location: "Tétouan, Morocco",
      period: "Aug 2024",
      description: [
        "Developed enterprise complaint management platform with PHP/MySQL",
        "Implemented RBAC, automated email workflows, and interactive admin dashboards"
      ],
      tech: ["PHP", "MySQL", "Bootstrap", "JQuery"],
      current: false
    }
  ]

  return (
    <section id="experience" className="py-20 px-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gray-50/50 dark:bg-gray-950 -z-20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-blue-100/30 via-transparent to-transparent dark:from-blue-900/20 dark:via-transparent dark:to-transparent -z-10" />

      {/* Section Separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />

      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-20 relative">
          <div className="inline-flex items-center justify-center mb-6 relative z-10 group">
            {/* Decorative Background for Icon */}
            <div className="absolute inset-0 bg-blue-100 dark:bg-blue-900/30 blur-2xl rounded-full opacity-60 group-hover:scale-125 transition-transform duration-500" />
            <div className="relative w-20 h-20 bg-white dark:bg-gray-800 rounded-3xl flex items-center justify-center shadow-xl border border-gray-100 dark:border-gray-700 transform group-hover:rotate-6 transition-transform duration-300">
              <Briefcase className="w-10 h-10 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 dark:from-blue-300 dark:via-cyan-300 dark:to-blue-300 mb-6 tracking-tight">
            Work Experience
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-medium">
            Professional journey and achievements
          </p>
        </div>

        {/* Timeline */}
        <div className="relative space-y-12">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-1 bg-gradient-to-b from-blue-500/30 via-cyan-500/30 to-transparent md:-translate-x-1/2 rounded-full" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className={`relative flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              {/* Timeline Dot */}
              <div className="absolute left-4 md:left-1/2 w-6 h-6 md:-translate-x-1/2 mt-6 z-10 flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-white dark:bg-gray-950 border-4 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.6)]">
                  {exp.current && (
                    <div className="absolute inset-0 rounded-full bg-blue-500 animate-ping opacity-75" />
                  )}
                </div>
              </div>

              {/* Content Card */}
              <div className="ml-12 md:ml-0 md:w-1/2 group">
                <div className={`
                    relative p-1 rounded-[2rem] bg-gradient-to-br from-white/60 to-white/30 dark:from-gray-800/60 dark:to-gray-900/30 
                    backdrop-blur-xl border border-white/50 dark:border-gray-700/50 
                    shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)]
                    hover:shadow-[0_20px_40px_rgba(59,130,246,0.2)] dark:hover:shadow-[0_20px_40px_rgba(59,130,246,0.15)]
                    transition-all duration-300 hover:-translate-y-1
                    ${index % 2 === 0 ? 'md:mr-10' : 'md:ml-10'}
                `}>
                  <div className="bg-white/50 dark:bg-gray-900/50 rounded-[1.75rem] p-8 h-full">
                    <div className="flex flex-col gap-1 mb-4">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {exp.title}
                          </h3>
                          <p className="text-lg font-semibold text-blue-600 dark:text-blue-400 mt-1">
                            {exp.company}
                          </p>
                        </div>
                        {exp.current && (
                          <span className="px-3 py-1 text-[10px] font-bold tracking-wider bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full border border-blue-200 dark:border-blue-800">
                            LATEST
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-4 text-xs font-semibold text-gray-500 dark:text-gray-400 mt-3 pt-3 border-t border-gray-100 dark:border-gray-800/50">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-4 h-4 text-blue-500/70" />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 text-blue-500/70" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>

                    <ul className="space-y-3 mb-6">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-medium">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-500 dark:bg-blue-400 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 text-[11px] font-bold bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-lg border border-gray-100 dark:border-gray-700 group-hover:border-blue-200 dark:group-hover:border-blue-900/50 transition-colors shadow-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Empty space for the other side of timeline */}
              <div className="hidden md:block md:w-1/2" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
