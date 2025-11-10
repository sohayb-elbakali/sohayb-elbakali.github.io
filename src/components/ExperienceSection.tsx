'use client'

import React from 'react'
import AnimatedSection from './AnimatedSection'
import { motion } from 'framer-motion'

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
      color: "from-blue-600 to-cyan-500",
      borderColor: "border-blue-100 dark:border-blue-900/30",
      iconColor: "text-blue-600 dark:text-blue-400",
      icon: "💼"
    },
    {
      id: 2,
      title: "Software Development Intern",
      company: "Amendis (Veolia Group)",
      location: "Morocco",
      period: "Aug 2024",
      description: "I developed a complaint management system to digitalize internal processes and improve service efficiency. The solution was built using PHP/MySQL with a responsive Bootstrap UI. I implemented role-based access control, dynamic dashboards and optimized database queries to enhance performance and usability. This project gave me strong hands-on experience in transforming a real operational need into a functional web application used daily by internal teams.",
      techStack: ["PHP", "MySQL", "Bootstrap", "REST", "RBAC", "Database Design"],
      color: "from-indigo-600 to-purple-500",
      borderColor: "border-indigo-100 dark:border-indigo-900/30",
      iconColor: "text-indigo-600 dark:text-indigo-400",
      icon: "🚀"
    }
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  }

  return (
    <section id="experience" className="py-20 bg-gray-50/50 dark:bg-gray-900/50">
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 
          className="text-3xl sm:text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ backgroundSize: "200% auto" }}
          animate={{
            backgroundPosition: ["0% center", "100% center", "0% center"],
          }}
          transition={{
            backgroundPosition: {
              duration: 5,
              repeat: Infinity,
              ease: "linear"
            }
          }}
        >
          Professional Experience
        </motion.h2>

        <motion.div 
          className="space-y-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-2xl shadow-lg overflow-hidden group border ${exp.borderColor}`}
              whileHover={{ 
                scale: 1.01,
                y: -5,
                boxShadow: "0 20px 40px rgba(59, 130, 246, 0.15)"
              }}
            >
              {/* Animated gradient background */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-r ${exp.color} opacity-0 group-hover:opacity-5`}
                transition={{ duration: 0.4 }}
              />
              
              {/* Decorative element */}
              <motion.div
                className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${exp.color} opacity-10 rounded-full blur-3xl`}
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.1, 0.2, 0.1],
                }}
                transition={{ duration: 5, repeat: Infinity }}
              />

              <div className="relative z-10">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-3 mb-2">
                      <span className="text-3xl mt-1">{exp.icon}</span>
                      <div>
                        <motion.h3 
                          className={`text-xl sm:text-2xl font-bold bg-gradient-to-r ${exp.color} bg-clip-text text-transparent`}
                          whileHover={{ x: 5 }}
                          transition={{ duration: 0.2 }}
                        >
                          {exp.title}
                        </motion.h3>
                        <p className="text-lg font-semibold text-gray-700 dark:text-gray-300 mt-1">
                          {exp.company}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-start sm:items-end gap-1 text-sm text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-1.5 bg-gray-100 dark:bg-gray-700/50 px-3 py-1 rounded-full">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4 text-sm sm:text-base">
                  {exp.description}
                </p>

                {/* Tech Stack */}
                <div className="mt-4">
                  <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                    Tech Stack:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.techStack.map((tech, techIndex) => (
                      <motion.span
                        key={techIndex}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: techIndex * 0.05 }}
                        whileHover={{ scale: 1.1, y: -2 }}
                        className={`px-3 py-1.5 text-xs sm:text-sm font-medium bg-gradient-to-r ${exp.color} text-white rounded-lg shadow-sm`}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Timeline connector (only for non-last items) */}
              {index < experiences.length - 1 && (
                <motion.div
                  className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-0.5 h-8 bg-gradient-to-b from-gray-300 to-transparent dark:from-gray-700"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.3 }}
                />
              )}
            </motion.div>
          ))}
        </motion.div>
      </AnimatedSection>
    </section>
  )
}
