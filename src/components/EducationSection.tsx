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
    <section id="education" className="py-20 px-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gray-50/50 dark:bg-gray-950 -z-20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-indigo-100/40 via-transparent to-transparent dark:from-indigo-900/20 dark:via-transparent dark:to-transparent -z-10" />

      {/* Section Separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />

      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <motion.div
          className="text-center mb-16 relative"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="inline-flex items-center justify-center mb-6 relative z-10 group"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <div className="absolute inset-0 bg-indigo-100 dark:bg-indigo-900/30 blur-2xl rounded-full opacity-60 group-hover:scale-125 transition-transform duration-500" />
            <div className="relative w-20 h-20 bg-white dark:bg-gray-800 rounded-3xl flex items-center justify-center shadow-xl border border-gray-100 dark:border-gray-700 transform group-hover:rotate-6 transition-transform duration-300">
              <GraduationCap className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />
            </div>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 dark:from-indigo-300 dark:via-purple-300 dark:to-indigo-300 mb-4 tracking-tight">
            Education
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-medium">
            Academic achievements and professional qualifications
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative space-y-12">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-1 bg-gradient-to-b from-indigo-500/30 via-purple-500/30 to-transparent md:-translate-x-1/2 rounded-full" />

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
              <div className="absolute left-4 md:left-1/2 w-6 h-6 md:-translate-x-1/2 mt-6 z-10 flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-white dark:bg-gray-950 border-4 border-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.6)]">
                  {edu.status === 'Current' && (
                    <div className="absolute inset-0 rounded-full bg-indigo-500 animate-ping opacity-75" />
                  )}
                </div>
              </div>

              {/* Content Card */}
              <div className="ml-12 md:ml-0 md:w-1/2 group">
                <div className={`
                    relative p-1 rounded-[2rem] bg-gradient-to-br from-white/60 to-white/30 dark:from-gray-800/60 dark:to-gray-900/30 
                    backdrop-blur-xl border border-white/50 dark:border-gray-700/50 
                    shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)]
                    hover:shadow-[0_20px_40px_rgba(99,102,241,0.2)] dark:hover:shadow-[0_20px_40px_rgba(99,102,241,0.15)]
                    transition-all duration-300 hover:-translate-y-1
                    ${index % 2 === 0 ? 'md:mr-10' : 'md:ml-10'}
                `}>
                  <div className="bg-white/50 dark:bg-gray-900/50 rounded-[1.75rem] p-8 h-full">
                    <div className="flex flex-col gap-2">
                      {/* Header */}
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className="flex items-center gap-4">
                          <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 shadow-sm">
                            {edu.icon && <edu.icon className="w-6 h-6" />}
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                              {edu.school}
                            </h3>
                            <p className="text-base font-semibold text-gray-600 dark:text-gray-300">
                              {edu.degree}
                            </p>
                          </div>
                        </div>

                      </div>

                      {/* Status Badge Only if current */}
                      {edu.status === 'Current' && (
                        <div className="absolute top-6 right-6">
                          <span className="px-3 py-1 text-[10px] font-bold tracking-wider uppercase bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 rounded-full flex items-center gap-1.5 border border-indigo-200 dark:border-indigo-500/30 shadow-sm">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                            </span>
                            Current
                          </span>
                        </div>
                      )}

                      {/* Footer Info */}
                      <div className="flex items-center gap-4 text-xs font-semibold text-gray-500 dark:text-gray-400 mt-4 pt-4 border-t border-gray-100 dark:border-gray-800/50">
                        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-50 dark:bg-gray-800/50 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors">
                          <Calendar className="w-4 h-4 text-indigo-500" />
                          <span>{edu.period}</span>
                        </div>
                        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-50 dark:bg-gray-800/50 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors">
                          <MapPin className="w-4 h-4 text-indigo-500" />
                          <span>{edu.location}</span>
                        </div>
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
