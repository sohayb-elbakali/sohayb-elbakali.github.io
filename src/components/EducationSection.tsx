'use client'

import React from 'react'
import AnimatedSection from './AnimatedSection'
import { motion } from 'framer-motion'

export default function EducationSection() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  return (
    <section id="education" className="py-12 sm:py-16">
      <AnimatedSection className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 
          className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-8 text-center bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent"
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
          Education
        </motion.h2>
        <motion.div 
          className="space-y-4 sm:space-y-5"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative bg-white dark:bg-gray-800 p-5 sm:p-6 rounded-xl shadow-md overflow-hidden group border border-blue-100 dark:border-blue-900/30"
            whileHover={{ 
              scale: 1.01,
              y: -3,
              boxShadow: "0 15px 30px rgba(59, 130, 246, 0.15)"
            }}
          >
            {/* Animated gradient background */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100"
              transition={{ duration: 0.4 }}
            />
            
            {/* Decorative element */}
            <motion.div
              className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-transparent rounded-full blur-2xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            
            <div className="relative z-10">
              <motion.h3 
                className="text-lg sm:text-xl font-semibold mb-1.5 text-blue-600 dark:text-blue-400"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                School of Information Sciences (ESI)
              </motion.h3>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-1">
                Engineering Degree in Information Systems and Digital Transformation
              </p>
              <p className="text-gray-500 dark:text-gray-400 flex items-center gap-2">
                <span>📅</span>
                <span>2023 – Present | Rabat, Morocco</span>
              </p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative bg-white dark:bg-gray-800 p-5 sm:p-6 rounded-xl shadow-md overflow-hidden group border border-indigo-100 dark:border-indigo-900/30"
            whileHover={{ 
              scale: 1.01,
              y: -3,
              boxShadow: "0 15px 30px rgba(99, 102, 241, 0.15)"
            }}
          >
            {/* Animated gradient background */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100"
              transition={{ duration: 0.4 }}
            />
            
            {/* Decorative element */}
            <motion.div
              className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-br from-indigo-400/20 to-transparent rounded-full blur-2xl"
              animate={{
                scale: [1.2, 1, 1.2],
                opacity: [0.5, 0.3, 0.5],
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            
            <div className="relative z-10">
              <motion.h3 
                className="text-lg sm:text-xl font-semibold mb-1.5 text-indigo-600 dark:text-indigo-400"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                Moulay Alhassan Center
              </motion.h3>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-1">
                Preparatory Classes for Engineering Schools (CPGE)
              </p>
              <p className="text-gray-500 dark:text-gray-400 flex items-center gap-2">
                <span>📅</span>
                <span>2021 – 2023 | Tangier, Morocco</span>
              </p>
            </div>
          </motion.div>
        </motion.div>
      </AnimatedSection>
    </section>
  )
}
