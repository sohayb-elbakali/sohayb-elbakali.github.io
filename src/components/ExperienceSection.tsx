'use client'

import { Briefcase, Calendar, MapPin, Building2, Sparkles } from 'lucide-react'

export default function ExperienceSection() {
  const experiences = [
    {
      title: "Full Stack Development Intern",
      company: "Marketing Confort",
      location: "Fes, Morocco",
      period: "July – Aug 2025",
      description: [
        "Built vehicle rental platform with Spring Boot microservices, Next.js, and React Native",
        "Implemented secure authentication, RBAC, and optimized REST APIs"
      ],
      tech: ["Spring Boot", "Microservices", "Next.js", "React Native"],
      gradient: "from-blue-500 to-cyan-500",
      iconBg: "bg-gradient-to-br from-blue-500 to-cyan-500"
    },
    {
      title: "Software Development Intern",
      company: "Amendis (Veolia Group)",
      location: "Tétouan, Morocco",
      period: "Aug 2024",
      description: [
        "Developed complaint management platform with PHP/MySQL",
        "Implemented RBAC, dashboards, and workflow automation"
      ],
      tech: ["PHP", "MySQL", "Bootstrap"],
      gradient: "from-blue-500 to-sky-500",
      iconBg: "bg-gradient-to-br from-blue-500 to-sky-500"
    }
  ]

  return (
    <section id="experience" className="py-16 px-4 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 mb-3">
            <Briefcase className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Experience
          </h2>
        </div>

        {/* Experience List */}
        <div className="space-y-4">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative p-5 border border-gray-200/50 dark:border-gray-800/50 rounded-2xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-2xl hover:shadow-indigo-500/10 dark:hover:shadow-indigo-500/20 transition-all duration-300 hover:-translate-y-1 overflow-hidden group"
            >
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative flex items-start justify-between gap-2 mb-2">
                <div className="flex-1">
                  <h3 className="text-base md:text-lg font-bold text-gray-900 dark:text-white mb-1">
                    {exp.title}
                  </h3>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {exp.company}
                  </p>
                </div>
                {index === 0 && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800 rounded-full">
                    Latest
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-2 mb-3 text-xs text-gray-600 dark:text-gray-400">
                <div className="inline-flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  <span>{exp.period}</span>
                </div>
                <div className="inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  <span>{exp.location}</span>
                </div>
              </div>

              <ul className="space-y-1 mb-3">
                {exp.description.map((item, i) => (
                  <li key={i} className="flex items-start gap-1.5 text-xs text-gray-600 dark:text-gray-400">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-gray-400 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5">
                {exp.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 text-[10px] font-medium border border-gray-300 dark:border-gray-700 rounded text-gray-700 dark:text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
