'use client'

import React from 'react'
import AnimatedSection from './AnimatedSection'
import { motion } from 'framer-motion'
import { FaGraduationCap, FaUniversity, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa'

export default function EducationSection() {
  const education = [
    {
      id: 1,
      school: "School of Information Sciences (ESI)",
      degree: "Engineering Degree in Information Systems and Digital Transformation",
      period: "2023 – Present",
      location: "Rabat, Morocco",
      color: "from-blue-600 to-cyan-500",
      icon: FaUniversity,
      status: "Current"
    },
    {
      id: 2,
      school: "Moulay Alhassan Center",
      degree: "Preparatory Classes for Engineering Schools (CPGE)",
      period: "2021 – 2023",
      location: "Tangier, Morocco",
      color: "from-indigo-600 to-purple-500",
      icon: FaGraduationCap,
      status: "Completed"
    }
  ]

  return (
    <section id="education" className="py-12 sm:py-16 bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
      <AnimatedSection className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <motion.div className="inline-flex items-center gap-2 mb-3">
            <FaGraduationCap className="text-3xl text-blue-600 dark:text-blue-400" />
          </motion.div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Education
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="relative bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden group border border-gray-200 dark:border-gray-700"
            >
              {/* Gradient overlay */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${edu.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
              />

              {/* Decorative corner */}
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${edu.color} opacity-20 rounded-bl-full`} />

              {/* Status badge */}
              <div className="absolute top-4 right-4 z-10">
                <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                  edu.status === 'Current' 
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                    : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                }`}>
                  {edu.status}
                </span>
              </div>

              <div className="relative z-10 p-6">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  className={`inline-flex items-center justify-center w-14 h-14 rounded-lg bg-gradient-to-br ${edu.color} text-white mb-4 shadow-lg`}
                >
                  <edu.icon className="text-2xl" />
                </motion.div>

                {/* School name */}
                <h3 className={`text-lg sm:text-xl font-bold mb-2 bg-gradient-to-r ${edu.color} bg-clip-text text-transparent`}>
                  {edu.school}
                </h3>

                {/* Degree */}
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                  {edu.degree}
                </p>

                {/* Details */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <FaCalendarAlt className="text-blue-500" />
                    <span>{edu.period}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <FaMapMarkerAlt className="text-purple-500" />
                    <span>{edu.location}</span>
                  </div>
                </div>
              </div>

              {/* Bottom accent line */}
              <motion.div
                className={`h-1 bg-gradient-to-r ${edu.color}`}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 + 0.3, duration: 0.5 }}
              />
            </motion.div>
          ))}
        </div>
      </AnimatedSection>
    </section>
  )
}
