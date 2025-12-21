'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'

const AboutSection = () => {
  const expertise = [
    {
      title: 'Full-Stack Development',
      description: 'Building end-to-end web applications with React, Next.js, Spring Boot, and Node.js',
      color: 'bg-blue-500'
    },
    {
      title: 'Cloud & DevOps',
      description: 'Deploying scalable systems with AWS, Docker, and CI/CD pipelines',
      color: 'bg-indigo-500'
    },
    {
      title: 'Mobile Development',
      description: 'Creating cross-platform apps with React Native and Flutter',
      color: 'bg-violet-500'
    },
    {
      title: 'AI & Machine Learning',
      description: 'Integrating intelligent features with FastAPI, vector embeddings, and ML models',
      color: 'bg-purple-500'
    }
  ]

  return (
    <section id="about" className="py-16 sm:py-24 px-4 sm:px-6 relative overflow-hidden bg-white dark:bg-gray-950">
      {/* Section Separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-[280px,1fr] gap-8 lg:gap-16">
          {/* Left - Profile Card */}
          <motion.div
            className="mx-auto lg:mx-0"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative">
              {/* Decorative background - hidden on mobile */}
              <div className="hidden sm:block absolute -inset-4 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 rounded-3xl blur-2xl" />

              {/* Profile Card */}
              <div className="relative bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 sm:p-6 shadow-xl">
                {/* Image */}
                <div className="w-full aspect-square max-w-[200px] sm:max-w-none mx-auto rounded-xl overflow-hidden mb-4">
                  <img
                    src="/profile-placeholder.png"
                    alt="Sohayb El Bakali"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Name & Title */}
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white text-center">
                  Sohayb El Bakali
                </h3>
                <p className="text-sm text-blue-600 dark:text-blue-400 font-medium text-center mb-3">
                  Software Engineer
                </p>

                {/* Location */}
                <div className="flex items-center justify-center gap-1.5 text-sm text-gray-500 dark:text-gray-500 mb-4">
                  <MapPin className="w-4 h-4" />
                  <span>Rabat, Morocco</span>
                </div>

                {/* Status */}
                <div className="flex justify-center">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      Open to work
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            className="space-y-6 sm:space-y-8"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {/* Bio */}
            <div className="space-y-3 sm:space-y-4">
              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                I'm a <span className="font-semibold text-gray-900 dark:text-white">Software Engineering student</span> at the School of Information Sciences (ESI) in Rabat, specializing in Information Systems and Digital Transformation.
              </p>
              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                With professional experience at <span className="font-semibold text-gray-900 dark:text-white">Veolia</span> and <span className="font-semibold text-gray-900 dark:text-white">Marketing Confort</span>, I've built enterprise-grade applications, from microservices architecture to AI-powered platforms.
              </p>
            </div>

            {/* Expertise Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {expertise.map((item, index) => (
                <motion.div
                  key={index}
                  className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-1 h-full min-h-[40px] ${item.color} rounded-full flex-shrink-0`} />
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
                        {item.title}
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-500 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Current Focus */}
            <motion.div
              className="p-4 sm:p-5 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-800"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider mb-2">
                Currently Working On
              </p>
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                <span className="font-semibold text-gray-900 dark:text-white">TalentBrains</span> — an AI-powered talent matching platform using vector embeddings and machine learning for intelligent recruitment.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
