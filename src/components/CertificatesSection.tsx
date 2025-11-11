'use client'

import React from 'react'
import AnimatedSection from './AnimatedSection'
import { motion } from 'framer-motion'
import { FaAws } from 'react-icons/fa'
import { SiUdemy, SiIbm } from 'react-icons/si'
import { TbCertificate } from 'react-icons/tb'

export default function CertificatesSection() {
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
    <section id="certificates" className="py-12 sm:py-16 bg-gray-50 dark:bg-gray-800/50">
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
          Certificates
        </motion.h2>
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* AWS Cloud Technical Essentials */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative bg-white dark:bg-gray-800 p-4 sm:p-5 rounded-xl shadow-md overflow-hidden group border-l-4 border-orange-500"
            whileHover={{ 
              scale: 1.01,
              y: -3,
              boxShadow: "0 15px 30px rgba(249, 115, 22, 0.15)"
            }}
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                <FaAws className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <motion.h3 
                  className="text-base sm:text-lg font-semibold mb-1 text-orange-600 dark:text-orange-400"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  AWS Cloud Technical Essentials
                </motion.h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  Amazon Web Services (AWS)
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500 mb-3">
                  Issued Mar 2025
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mb-3">
                  Credential ID EAI9ARS6F0X4
                </p>
                <motion.button
                  className="text-sm text-orange-600 dark:text-orange-400 font-medium flex items-center gap-2 hover:gap-3 transition-all"
                  whileHover={{ x: 3 }}
                >
                  Show credential <span>→</span>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* FullStack Web Development */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg overflow-hidden group border-l-4 border-purple-500"
            whileHover={{ 
              scale: 1.02,
              y: -5,
              boxShadow: "0 20px 40px rgba(139, 92, 246, 0.2)"
            }}
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                <SiUdemy className="w-10 h-10 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <motion.h3 
                  className="text-xl font-semibold mb-1 text-purple-600 dark:text-purple-400"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  FullStack Web Development: Node | Express | MongoDB
                </motion.h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  Udemy
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500 mb-3">
                  Issued Nov 2024
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mb-2">
                  Credential ID UC-a4c25699-b118-4f7e-a08c-af48ad223a0e
                </p>
                <p className="text-xs text-blue-600 dark:text-blue-400 mb-3">
                  Skills: Express.js • Node.js • MongoDB
                </p>
                <motion.button
                  className="text-sm text-purple-600 dark:text-purple-400 font-medium flex items-center gap-2 hover:gap-3 transition-all"
                  whileHover={{ x: 3 }}
                >
                  Show credential <span>→</span>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Agile Project Management */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg overflow-hidden group border-l-4 border-blue-500"
            whileHover={{ 
              scale: 1.02,
              y: -5,
              boxShadow: "0 20px 40px rgba(59, 130, 246, 0.2)"
            }}
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <TbCertificate className="w-10 h-10 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <motion.h3 
                  className="text-xl font-semibold mb-1 text-blue-600 dark:text-blue-400"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  Agile Project Management
                </motion.h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  HP LIFE
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500 mb-3">
                  Issued Oct 2024
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mb-3">
                  Credential ID bafb1722-ee08-4f69-acc4-daf115a60749
                </p>
                <motion.button
                  className="text-sm text-blue-600 dark:text-blue-400 font-medium flex items-center gap-2 hover:gap-3 transition-all"
                  whileHover={{ x: 3 }}
                >
                  Show credential <span>→</span>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Python for Data Science, AI & Development */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg overflow-hidden group border-l-4 border-cyan-500"
            whileHover={{ 
              scale: 1.02,
              y: -5,
              boxShadow: "0 20px 40px rgba(6, 182, 212, 0.2)"
            }}
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-lg flex items-center justify-center">
                <SiIbm className="w-10 h-10 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <motion.h3 
                  className="text-xl font-semibold mb-1 text-cyan-600 dark:text-cyan-400"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  Python for Data Science, AI & Development
                </motion.h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  IBM
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500 mb-3">
                  Issued 2024
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mb-3">
                  Credential ID 6SBTB4HDMUE
                </p>
                <motion.button
                  className="text-sm text-cyan-600 dark:text-cyan-400 font-medium flex items-center gap-2 hover:gap-3 transition-all"
                  whileHover={{ x: 3 }}
                >
                  Show credential <span>→</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </AnimatedSection>
    </section>
  )
}
