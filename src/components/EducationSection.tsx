'use client'

import { GraduationCap, Calendar, MapPin, Sparkles, BookOpen, Library } from 'lucide-react'
import { motion } from 'framer-motion'

export default function EducationSection() {
  const education = [
    {
      school: "School of Information Sciences (ESI)",
      degree: "Engineering Degree in Information Systems and Digital Transformation",
      period: "2023 – Present",
      location: "Rabat, Morocco",
      status: "Current",
      icon: Library
    },
    {
      school: "Moulay Alhassan Center",
      degree: "Preparatory Classes for Engineering Schools (CPGE)",
      period: "2021 – 2023",
      location: "Tangier, Morocco",
      status: "Completed",
      icon: BookOpen
    }
  ]

  return (
    <section id="education" className="py-20 px-6 bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-950 dark:to-gray-900/50 relative">
      {/* Section Separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />

      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 mb-4 shadow-lg shadow-blue-500/30"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <GraduationCap className="w-6 h-6 text-white" />
          </motion.div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Education
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">Academic background and qualifications</p>
        </motion.div>

        {/* Timeline */}
        <div className="relative space-y-12">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-blue-200 via-indigo-200 to-transparent dark:from-blue-900 dark:via-indigo-900 md:-translate-x-1/2" />

          {education.map((edu, index) => (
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
              <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full border-4 border-white dark:border-gray-950 bg-indigo-600 dark:bg-indigo-500 shadow-lg md:-translate-x-1/2 mt-1.5 z-10">
                {edu.status === 'Current' && (
                  <span className="absolute -inset-2 rounded-full bg-indigo-500/20 animate-ping" />
                )}
              </div>

              {/* Content Card */}
              <div className="ml-12 md:ml-0 md:w-1/2">
                <div className={`p-6 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                  }`}>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {edu.icon && <edu.icon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />}
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {edu.school}
                        </h3>
                      </div>
                      {edu.status === 'Current' && (
                        <span className="px-2 py-0.5 text-[10px] font-bold bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center gap-1">
                          <Sparkles className="w-2.5 h-2.5" />
                          NOW
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mt-1">
                      {edu.degree}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mt-3">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{edu.period}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{edu.location}</span>
                      </div>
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
