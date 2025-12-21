'use client'

import { motion } from 'framer-motion'

export default function ExperienceSection() {
  const experiences = [
    {
      title: "Full Stack Development Intern",
      company: "Marketing Confort",
      location: "Fes, Morocco",
      period: "July – Aug 2025",
      description: [
        "Architected scalable Microservices using Spring Boot with Eureka and API Gateway",
        "Built responsive client apps with Next.js & React Native managed via Zustand",
        "Implemented secure JWT authentication & applied Clean Architecture best practices"
      ],
      tech: ["Spring Boot", "Next.js", "React Native", "Microservices"],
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
      tech: ["PHP", "MySQL", "Bootstrap"],
      current: false
    }
  ]

  return (
    <section id="experience" className="py-24 px-6 relative overflow-hidden bg-gray-50 dark:bg-gray-900/50">
      {/* Section Separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Work Experience
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full mb-4" />
          <p className="text-gray-600 dark:text-gray-400 max-w-lg mx-auto">
            Professional journey and key achievements
          </p>
        </div>

        {/* Experience Cards */}
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className={`relative p-6 md:p-8 bg-white dark:bg-gray-900 border rounded-2xl transition-all duration-300 ${exp.current
                  ? 'border-blue-200 dark:border-blue-800/50 shadow-lg shadow-blue-500/5'
                  : 'border-gray-100 dark:border-gray-800'
                }`}>
                {/* Current badge */}
                {exp.current && (
                  <div className="absolute -top-3 left-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                      </span>
                      Current
                    </span>
                  </div>
                )}

                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {exp.title}
                    </h3>
                    <p className="text-blue-600 dark:text-blue-400 font-medium">
                      {exp.company}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-500">
                    <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full">
                      {exp.period}
                    </span>
                    <span>{exp.location}</span>
                  </div>
                </div>

                <ul className="space-y-2 mb-6">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-600 dark:text-gray-400">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-lg"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
