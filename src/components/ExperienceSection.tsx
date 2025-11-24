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
    <section id="experience" className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900/50 dark:to-gray-950 relative">
      {/* Section Separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />
      
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 mb-4 shadow-lg shadow-indigo-500/30">
            <Briefcase className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Work Experience
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">Professional journey and achievements</p>
        </div>

        {/* Experience List */}
        <div className="space-y-4">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative p-5 border-2 border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-900 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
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
