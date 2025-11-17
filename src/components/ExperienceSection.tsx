'use client'

import React from 'react'
import AnimatedSection from './AnimatedSection'
import { motion } from 'framer-motion'
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt, FaCode } from 'react-icons/fa'

export default function ExperienceSection() {
  const experiences = [
    {
      id: 1,
      title: "Full Stack Development Intern",
      company: "Marketing Confort Fes",
      location: "Fes, Morocco",
      period: "July – Aug 2025",
      description: "During this internship, I designed and developed a complete digital platform for vehicle rental management. I worked on a modern microservices-based architecture using Spring Boot for the backend, Next.js for the web Back-Office and React Native for the mobile application. I delivered secure authentication, optimized API design, and modular services to ensure scalability and maintainability. I collaborated in an Agile Scrum environment with weekly sprints, reviews and delivery iterations, improving teamwork, prioritization and product shipping discipline.",
      techStack: ["Spring Boot", "Microservices", "Java", "Next.js", "React Native", "REST APIs", "CI/CD", "Git"],
      color: "from-blue-600 to-cyan-500"
    },
    {
      id: 2,
      title: "Software Development Intern",
      company: "Amendis (Veolia Group)",
      location: "Tétouan, Morocco",
      period: "Aug 2024",
      description: "I developed a complaint management system to digitalize internal processes and improve service efficiency. The solution was built using PHP/MySQL with a responsive Bootstrap UI. I implemented role-based access control, dynamic dashboards and optimized database queries to enhance performance and usability. This project gave me strong hands-on experience in transforming a real operational need into a functional web application used daily by internal teams.",
      techStack: ["PHP", "MySQL", "Bootstrap", "REST", "RBAC", "Database Design"],
      color: "from-indigo-600 to-purple-500"
    }
  ]

  return (
    <section id="experience" className="py-16 bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
      <AnimatedSection className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.div className="inline-flex items-center gap-2 mb-3">
            <FaBriefcase className="text-3xl text-blue-600 dark:text-blue-400" />
          </motion.div>
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent mb-3">
            Professional Experience
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Building scalable solutions and delivering impactful projects
          </p>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -3 }}
              className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden"
            >
              {/* Gradient accent bar */}
              <div className={`h-2 bg-gradient-to-r ${exp.color}`} />

              <div className="p-6 sm:p-8">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                  <div className="flex-1">
                    <h3 className={`text-xl sm:text-2xl font-bold bg-gradient-to-r ${exp.color} bg-clip-text text-transparent mb-2`}>
                      {exp.title}
                    </h3>
                    <p className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">
                      {exp.company}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <span className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <FaCalendarAlt className="text-blue-500" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <FaMapMarkerAlt className="text-purple-500" />
                        {exp.location}
                      </span>
                    </div>
                  </div>
                  
                  <motion.div
                    whileHover={{ rotate: 5, scale: 1.05 }}
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${exp.color} text-white shadow-lg flex-shrink-0`}
                  >
                    <FaCode className="text-2xl" />
                  </motion.div>
                </div>

                {/* Description */}
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                  {exp.description}
                </p>

                {/* Tech Stack */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <FaCode className="text-blue-500" />
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.techStack.map((tech, techIndex) => (
                      <motion.span
                        key={techIndex}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: techIndex * 0.05 }}
                        whileHover={{ scale: 1.05, y: -2 }}
                        className="px-4 py-2 text-sm font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Decorative corner gradient */}
              <motion.div
                className={`absolute -top-20 -right-20 w-60 h-60 bg-gradient-to-br ${exp.color} opacity-10 rounded-full blur-3xl pointer-events-none`}
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.1, 0.15, 0.1],
                }}
                transition={{ duration: 5, repeat: Infinity }}
              />
            </motion.div>
          ))}
        </div>
      </AnimatedSection>
    </section>
  )
}
