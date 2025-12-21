'use client'

import { motion } from 'framer-motion'

export default function EducationSection() {
  const education = [
    {
      school: "School of Information Sciences (ESI)",
      degree: "Engineering Degree",
      field: "Information Systems and Digital Transformation",
      period: "2023 – Present",
      location: "Rabat, Morocco",
      current: true,
      highlights: ["Software Engineering", "Cloud Computing", "AI/ML"]
    },
    {
      school: "Moulay Alhassan Center",
      degree: "Preparatory Classes (CPGE)",
      field: "Mathematics & Physics",
      period: "2021 – 2023",
      location: "Tangier, Morocco",
      current: false,
      highlights: ["Advanced Mathematics", "Physics", "Problem Solving"]
    }
  ]

  return (
    <section id="education" className="py-16 sm:py-24 px-4 sm:px-6 relative overflow-hidden bg-gray-50 dark:bg-gray-900/50">
      {/* Section Separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Education
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full mb-4" />
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-lg mx-auto">
            Academic background and qualifications
          </p>
        </div>

        {/* Education Cards */}
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              className="relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className={`h-full p-5 sm:p-6 bg-white dark:bg-gray-900 border rounded-xl sm:rounded-2xl transition-all duration-300 ${edu.current
                  ? 'border-blue-200 dark:border-blue-800/50'
                  : 'border-gray-100 dark:border-gray-800'
                }`}>
                {/* Current badge */}
                {edu.current && (
                  <div className="absolute -top-3 left-4 sm:left-6">
                    <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 bg-blue-600 text-white text-[10px] sm:text-xs font-semibold rounded-full">
                      <span className="relative flex h-1.5 w-1.5 sm:h-2 sm:w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 sm:h-2 sm:w-2 bg-white"></span>
                      </span>
                      Current
                    </span>
                  </div>
                )}

                <div className={edu.current ? 'pt-2' : ''}>
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-1">
                    {edu.school}
                  </h3>
                  <p className="text-sm text-blue-600 dark:text-blue-400 font-medium mb-1">
                    {edu.degree}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                    {edu.field}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 text-[10px] sm:text-xs text-gray-500 dark:text-gray-500 mb-3 sm:mb-4">
                    <span className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded">
                      {edu.period}
                    </span>
                    <span>{edu.location}</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {edu.highlights.map((item, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded border border-gray-100 dark:border-gray-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
