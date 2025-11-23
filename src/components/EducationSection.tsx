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
    <section id="education" className="py-32 px-6">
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
            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 mb-4"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <GraduationCap className="w-7 h-7 text-white" />
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Education
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Academic journey and qualifications
          </p>
        </motion.div>

        {/* Education List */}
        <div className="space-y-6">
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
                className="relative p-8 border border-gray-200/50 dark:border-gray-800/50 rounded-2xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm hover:border-green-300 dark:hover:border-green-700 transition-all overflow-hidden group"
                whileHover={{ y: -4, boxShadow: "0 25px 50px rgba(34, 197, 94, 0.15)" }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-transparent to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Decorative corner with glow */}
                <motion.div 
                  className={`absolute top-0 right-0 w-28 h-28 bg-gradient-to-br ${edu.gradient} opacity-10 rounded-bl-full blur-xl`}
                  whileHover={{ scale: 1.3, opacity: 0.2 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.div 
                  className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${edu.gradient} opacity-15 rounded-bl-full`}
                  whileHover={{ scale: 1.2 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Icon with enhanced shadow */}
                <motion.div 
                  className={`absolute -left-3 top-8 w-14 h-14 rounded-xl ${edu.iconBg} flex items-center justify-center shadow-xl shadow-green-500/30`}
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <BookOpen className="w-7 h-7 text-white" />
                </motion.div>

                <div className="pl-12">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                        {edu.school}
                      </h3>
                      <p className="text-gray-700 dark:text-gray-300">
                        {edu.degree}
                      </p>
                    </div>
                    <span className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-full ${edu.status === 'Current'
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700'
                      }`}>
                      {edu.status === 'Current' && <Sparkles className="w-3 h-3" />}
                      {edu.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-3 text-sm text-gray-600 dark:text-gray-400">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg">
                      <Calendar className="w-4 h-4 text-blue-600" />
                      <span>{edu.period}</span>
                    </div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg">
                      <MapPin className="w-4 h-4 text-sky-600" />
                      <span>{edu.location}</span>
                    </div>
                  </div>
                </div>

                {/* Bottom accent line */}
                <motion.div 
                  className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${edu.gradient} rounded-b-2xl`}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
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
