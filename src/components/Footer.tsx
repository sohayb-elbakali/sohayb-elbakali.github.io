'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope, FaCode, FaTerminal, FaCoffee } from 'react-icons/fa'
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiNodedotjs, SiDocker } from 'react-icons/si'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const techIcons = [
    { Icon: SiReact, color: 'text-cyan-500' },
    { Icon: SiNextdotjs, color: 'text-gray-900 dark:text-white' },
    { Icon: SiTypescript, color: 'text-blue-600' },
    { Icon: SiTailwindcss, color: 'text-cyan-400' },
    { Icon: SiNodedotjs, color: 'text-green-600' },
    { Icon: SiDocker, color: 'text-blue-500' },
  ]

  return (
    <footer className="bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Tech Stack Icons */}
        <motion.div
          className="flex justify-center items-center gap-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {techIcons.map(({ Icon, color }, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.2, rotate: 5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <Icon className={`${color} text-2xl sm:text-3xl opacity-70 hover:opacity-100 transition-opacity`} />
            </motion.div>
          ))}
        </motion.div>

        {/* Social Links */}
        <motion.div
          className="flex justify-center items-center gap-4 mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <motion.a
            href="https://github.com/sohayb-elbakali"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-lg bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-blue-600 hover:text-white transition-all duration-300"
            whileHover={{ scale: 1.1, y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaGithub size={22} />
          </motion.a>
          <motion.a
            href="https://linkedin.com/in/sohayb-el-bakali"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-lg bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-blue-600 hover:text-white transition-all duration-300"
            whileHover={{ scale: 1.1, y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaLinkedin size={22} />
          </motion.a>
          <motion.a
            href="mailto:sohaybelbakali@gmail.com"
            className="w-12 h-12 rounded-lg bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-blue-600 hover:text-white transition-all duration-300"
            whileHover={{ scale: 1.1, y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaEnvelope size={22} />
          </motion.a>
        </motion.div>

        {/* Coder Quote */}
        <motion.div
          className="text-center mb-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center justify-center gap-2 font-mono">
            <FaTerminal className="text-green-500" />
            <span>{'<code>'}</span>
            <FaCoffee className="text-amber-600" />
            <span>+</span>
            <FaCode className="text-blue-500" />
            <span>= 💻</span>
            <span>{'</code>'}</span>
          </p>
        </motion.div>

        {/* Copyright */}
        <motion.div
          className="text-center border-t border-gray-200 dark:border-gray-800 pt-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="text-sm text-gray-600 dark:text-gray-400">
            © {currentYear} <span className="font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Sohayb El Bakali</span>
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
