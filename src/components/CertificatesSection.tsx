'use client'

import { Award, Cloud, Code, Users, Brain, BadgeCheck } from 'lucide-react'
import { motion } from 'framer-motion'

export default function CertificatesSection() {
  const certificates = [
    {
      title: "AWS Cloud Technical Essentials",
      issuer: "Coursera",
      date: "Mar 2025",
      id: "EAI9ARS6F0X4",
      icon: Cloud,
      gradient: "from-orange-500 to-red-500",
      iconBg: "bg-gradient-to-br from-orange-500 to-red-500"
    },
    {
      title: "React & Node.js Full-Stack Development",
      issuer: "Udemy",
      date: "Nov 2024",
      id: "UC-a4c25699-b118-4f7e-a08c-af48ad223a0e",
      icon: Code,
      gradient: "from-blue-500 to-sky-500",
      iconBg: "bg-gradient-to-br from-blue-500 to-sky-500"
    },
    {
      title: "Agile Project Management",
      issuer: "HP LIFE",
      date: "Oct 2024",
      id: "bafb1722-ee08-4f69-acc4-daf115a60749",
      icon: Users,
      gradient: "from-blue-500 to-cyan-500",
      iconBg: "bg-gradient-to-br from-blue-500 to-cyan-500"
    },
    {
      title: "Python for Data Science, AI & Development",
      issuer: "IBM",
      date: "2024",
      id: "6SBTB4HDMUE",
      icon: Brain,
      gradient: "from-teal-500 to-green-500",
      iconBg: "bg-gradient-to-br from-teal-500 to-green-500"
    }
  ]

  return (
    <section id="certificates" className="py-32 px-6 bg-gray-50 dark:bg-gray-900/50">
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
            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-yellow-500 to-orange-600 mb-4"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <Award className="w-7 h-7 text-white" />
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Certificates
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Professional certifications and achievements
          </p>
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {certificates.map((cert, index) => {
            const Icon = cert.icon
            return (
              <motion.div
                key={index}
                className="relative group overflow-hidden p-6 border border-gray-200/50 dark:border-gray-800/50 rounded-2xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm hover:border-yellow-300 dark:hover:border-yellow-700 transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4, boxShadow: "0 25px 50px rgba(234, 179, 8, 0.15)" }}
              >
                {/* Decorative corner with glow */}
                <motion.div 
                  className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${cert.gradient} opacity-10 rounded-bl-full blur-xl`}
                  whileHover={{ scale: 1.3, opacity: 0.2 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.div 
                  className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${cert.gradient} opacity-20 rounded-bl-full`}
                  whileHover={{ scale: 1.2 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Icon badge with enhanced shadow */}
                <motion.div 
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${cert.iconBg} mb-4 shadow-lg shadow-${cert.gradient.split('-')[1]}-500/30`}
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <Icon className="w-6 h-6 text-white" />
                </motion.div>

                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 pr-8">
                  {cert.title}
                </h3>

                <div className="flex items-center gap-2 mb-3">
                  <BadgeCheck className="w-4 h-4 text-blue-600" />
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {cert.issuer}
                  </p>
                </div>

                <p className="text-sm text-gray-500 dark:text-gray-500 mb-3">
                  Issued {cert.date}
                </p>

                <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                  <p className="text-xs text-gray-600 dark:text-gray-400 font-mono break-all">
                    {cert.id}
                  </p>
                </div>

                {/* Bottom accent line */}
                <motion.div 
                  className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${cert.gradient}`}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
