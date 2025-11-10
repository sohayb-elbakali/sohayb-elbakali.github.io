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
      duration: "2 months",
      description: "During this internship, I designed and developed a complete digital platform for vehicle rental management. I worked on a modern microservices-based architecture using Spring Boot for the backend, Next.js for the web Back-Office and React Native for the mobile application. I delivered secure authentication, optimized API design, and modular services to ensure scalability and maintainability. I collaborated in an Agile Scrum environment with weekly sprints, reviews and delivery iterations, improving teamwork, prioritization and product shipping discipline.",
      techStack: ["Spring Boot", "Microservices", "Java", "Next.js", "React Native", "REST APIs", "CI/CD", "Git"],
      highlights: ["Microservices Architecture", "Agile/Scrum", "Full Stack Development"],
      color: "from-blue-600 to-cyan-500",
      lineColor: "bg-blue-500",
      dotColor: "bg-blue-600 border-blue-300",
      codeSymbol: "{ }",
      side: "right"
    },
    {
      id: 2,
      title: "Software Development Intern",
      company: "Amendis (Veolia Group)",
      location: "Tétouan , Morocco",
      period: "Aug 2024",
      duration: "1 month",
      description: "I developed a complaint management system to digitalize internal processes and improve service efficiency. The solution was built using PHP/MySQL with a responsive Bootstrap UI. I implemented role-based access control, dynamic dashboards and optimized database queries to enhance performance and usability. This project gave me strong hands-on experience in transforming a real operational need into a functional web application used daily by internal teams.",
      techStack: ["PHP", "MySQL", "Bootstrap", "REST", "RBAC", "Database Design"],
      highlights: ["Database Optimization", "RBAC Implementation", "Legacy System Migration"],
      color: "from-indigo-600 to-purple-500",
      lineColor: "bg-indigo-500",
      dotColor: "bg-indigo-600 border-indigo-300",
      codeSymbol: "< />",
      side: "left"
    }
  ]

  return (
    <section id="experience" className="py-20 bg-gradient-to-b from-white via-gray-50/50 to-white dark:from-gray-950 dark:via-gray-900/50 dark:to-gray-950 relative overflow-hidden">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      
      {/* Floating code symbols */}
      <div className="absolute top-20 left-10 text-6xl font-mono text-blue-500/5 dark:text-blue-400/5 select-none">&lt;/&gt;</div>
      <div className="absolute bottom-20 right-10 text-6xl font-mono text-indigo-500/5 dark:text-indigo-400/5 select-none">&#123; &#125;</div>
      
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header with code-style decoration */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block mb-4"
          >
            <span className="font-mono text-sm text-gray-500 dark:text-gray-400">
              <span className="text-blue-600 dark:text-blue-400">const</span>{' '}
              <span className="text-purple-600 dark:text-purple-400">experience</span>{' '}
              <span className="text-gray-600 dark:text-gray-400">=</span>{' '}
              <span className="text-orange-600 dark:text-orange-400">[</span>
            </span>
          </motion.div>
          
          <motion.h2 
            className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent"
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
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-gray-600 dark:text-gray-400 text-sm sm:text-base max-w-2xl mx-auto"
          >
            Building scalable solutions and delivering impactful projects
          </motion.p>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Central vertical line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-indigo-500 to-purple-500 transform -translate-x-1/2"></div>
          
          {/* Mobile vertical line */}
          <div className="md:hidden absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-indigo-500 to-purple-500"></div>

          <div className="space-y-12 md:space-y-16">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className={`relative md:grid md:grid-cols-2 md:gap-8 items-start`}
              >
                {/* Desktop layout with alternating sides */}
                <div className={`hidden md:block ${exp.side === 'right' ? 'md:col-start-2' : 'md:col-start-1'}`}>
                  <ExperienceCard exp={exp} index={index} />
                </div>
                
                {/* Mobile layout - all left aligned */}
                <div className="md:hidden pl-16">
                  <ExperienceCard exp={exp} index={index} />
                </div>

                {/* Timeline dot - Desktop center */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.3, type: "spring", stiffness: 200 }}
                  className={`hidden md:block absolute left-1/2 top-8 transform -translate-x-1/2 w-6 h-6 rounded-full ${exp.dotColor} border-4 dark:border-gray-800 shadow-lg z-10`}
                >
                  <motion.div
                    className={`absolute inset-0 rounded-full ${exp.dotColor}`}
                    animate={{ 
                      scale: [1, 1.5, 1],
                      opacity: [1, 0, 1]
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                  />
                </motion.div>
                
                {/* Timeline dot - Mobile left */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.3, type: "spring", stiffness: 200 }}
                  className={`md:hidden absolute left-8 top-8 transform -translate-x-1/2 w-5 h-5 rounded-full ${exp.dotColor} border-4 border-white dark:border-gray-950 shadow-lg z-10`}
                >
                  <motion.div
                    className={`absolute inset-0 rounded-full ${exp.dotColor}`}
                    animate={{ 
                      scale: [1, 1.5, 1],
                      opacity: [1, 0, 1]
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                  />
                </motion.div>

                {/* Connecting line to dot - Desktop */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.4, duration: 0.4 }}
                  className={`hidden md:block absolute top-8 ${exp.side === 'right' ? 'left-1/2 ml-3' : 'right-1/2 mr-3'} w-8 h-0.5 ${exp.lineColor} origin-${exp.side === 'right' ? 'left' : 'right'}`}
                />
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* Closing bracket decoration */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <span className="font-mono text-sm text-gray-500 dark:text-gray-400">
            <span className="text-orange-600 dark:text-orange-400">]</span>
            <span className="text-gray-600 dark:text-gray-400">;</span>
          </span>
        </motion.div>
      </AnimatedSection>
    </section>
  )
}

// Experience Card Component
function ExperienceCard({ exp, index }: { exp: any; index: number }) {
  const [isExpanded, setIsExpanded] = React.useState(false)
  
  // Truncate description to first 150 characters
  const truncatedDescription = exp.description.slice(0, 150) + '...'
  const shouldShowButton = exp.description.length > 150
  
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden group"
    >
      {/* Code symbol decoration */}
      <div className="absolute top-4 right-4 text-5xl font-mono text-gray-200/20 dark:text-gray-700/20 select-none group-hover:scale-110 transition-transform">
        {exp.codeSymbol}
      </div>
      
      {/* Animated gradient background */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-br ${exp.color} opacity-0 group-hover:opacity-5`}
        transition={{ duration: 0.3 }}
      />
      
      {/* Glowing corner effect */}
      <motion.div
        className={`absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br ${exp.color} opacity-20 rounded-full blur-2xl`}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <div className="relative z-10">
        {/* Company & Title */}
        <div className="mb-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <motion.h3 
              className={`text-xl sm:text-2xl font-bold bg-gradient-to-r ${exp.color} bg-clip-text text-transparent group-hover:scale-[1.02] transition-transform origin-left`}
            >
              {exp.title}
            </motion.h3>
            <span className="text-xs font-mono px-2 py-1 bg-gray-100 dark:bg-gray-700/50 text-gray-600 dark:text-gray-300 rounded">
              {index === 0 ? 'Latest' : 'Previous'}
            </span>
          </div>
          
          <p className="text-lg font-semibold text-gray-800 dark:text-gray-200 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            {exp.company}
          </p>
        </div>

        {/* Period & Location */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm bg-gradient-to-r from-gray-100 to-gray-50 dark:from-gray-700/50 dark:to-gray-800/50 px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-600">
            <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="font-medium text-gray-700 dark:text-gray-300">{exp.period}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm bg-gradient-to-r from-gray-100 to-gray-50 dark:from-gray-700/50 dark:to-gray-800/50 px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-600">
            <svg className="w-4 h-4 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-medium text-gray-700 dark:text-gray-300">{exp.duration}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm bg-gradient-to-r from-gray-100 to-gray-50 dark:from-gray-700/50 dark:to-gray-800/50 px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-600">
            <svg className="w-4 h-4 text-purple-600 dark:text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="font-medium text-gray-700 dark:text-gray-300">{exp.location}</span>
          </span>
        </div>

        {/* Key Highlights */}
        <div className="mb-4">
          <h4 className="text-xs font-mono text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wider flex items-center gap-2">
            <span className="text-blue-600 dark:text-blue-400">//</span> Key Highlights
          </h4>
          <div className="flex flex-wrap gap-2">
            {exp.highlights.map((highlight: string, idx: number) => (
              <span
                key={idx}
                className="text-xs sm:text-sm px-3 py-1 bg-gray-100 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 rounded-md font-medium border border-gray-200 dark:border-gray-600"
              >
                ✦ {highlight}
              </span>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="mb-4">
          <motion.div
            initial={false}
            animate={{ height: isExpanded ? 'auto' : 'auto' }}
            className="overflow-hidden"
          >
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed border-l-2 border-gray-200 dark:border-gray-700 pl-4">
              {isExpanded ? exp.description : truncatedDescription}
            </p>
          </motion.div>
          
          {shouldShowButton && (
            <motion.button
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors group/btn"
              whileHover={{ x: 3 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>{isExpanded ? 'Show less' : 'Show more'}</span>
              <motion.svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </motion.svg>
            </motion.button>
          )}
        </div>

        {/* Tech Stack */}
        <div>
          <h4 className="text-xs font-mono text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-wider flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            Tech Stack
          </h4>
          <div className="flex flex-wrap gap-2">
            {exp.techStack.map((tech: string, techIndex: number) => (
              <motion.span
                key={techIndex}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: techIndex * 0.03 }}
                whileHover={{ scale: 1.1, y: -2 }}
                className={`px-3 py-1.5 text-xs sm:text-sm font-semibold bg-gradient-to-r ${exp.color} text-white rounded-lg shadow-md hover:shadow-lg transition-shadow`}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>
      </div>

      {/* Terminal-like corner decoration */}
      <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-gray-100/50 to-transparent dark:from-gray-900/50 rounded-t-2xl flex items-center px-3 gap-1.5">
        <div className="w-2 h-2 rounded-full bg-red-400"></div>
        <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
        <div className="w-2 h-2 rounded-full bg-green-400"></div>
      </div>
    </motion.div>
  )
}
