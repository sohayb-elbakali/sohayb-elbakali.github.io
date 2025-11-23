'use client'

import { GraduationCap, Calendar, MapPin, BookOpen, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

export default function EducationSection() {
  const education = [
    {
      school: "School of Information Sciences (ESI)",
      degree: "Engineering Degree in Information Systems and Digital Transformation",
      period: "2023 – Present",
      location: "Rabat, Morocco",
      status: "Current",
      gradient: "from-blue-500 to-indigo-500",
      iconBg: "bg-gradient-to-br from-blue-500 to-indigo-500"
    },
    {
      school: "Moulay Alhassan Center",
      degree: "Preparatory Classes for Engineering Schools (CPGE)",
      period: "2021 – 2023",
      location: "Tangier, Morocco",
      status: "Completed",
      gradient: "from-blue-500 to-sky-500",
      iconBg: "bg-gradient-to-br from-blue-500 to-sky-500"
    }
  ]

  return (
    <section id="education" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <motion.div 
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <motion.div 
            className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 mb-3"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <GraduationCap className="w-6 h-6 text-white" />
          </motion.div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Education
          </h2>
        </motion.div>

        {/* Education List */}
        <div className="space-y-3">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              className="relative group"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <motion.div 
                className="relative flex items-start gap-4 p-4 border border-gray-200/50 dark:border-gray-800/50 rounded-lg bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm hover:border-blue-300 dark:hover:border-blue-700 transition-all"
                whileHover={{ x: 4, boxShadow: "0 4px 20px rgba(59, 130, 246, 0.1)" }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Left side - Icon */}
                <div className={`flex-shrink-0 w-12 h-12 rounded-lg ${edu.iconBg} flex items-center justify-center`}>
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>

                {/* Right side - Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="text-base font-bold text-gray-900 dark:text-white">
                      {edu.school}
                    </h3>
                    {edu.status === 'Current' && (
                      <span className="flex-shrink-0 inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold rounded-full bg-green-500 text-white">
                        <Sparkles className="w-2.5 h-2.5" />
                        NOW
                      </span>
                    )}
                  </div>
                  
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {edu.degree}
                  </p>

                  <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{edu.period}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      <span>{edu.location}</span>
                    </div>
                  </div>
                </div>

                {/* Left border accent */}
                <motion.div 
                  className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${edu.gradient} rounded-l-lg`}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
