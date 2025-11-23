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
    <section id="certificates" className="py-20 px-6 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <motion.div 
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <motion.div 
            className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-600 mb-3"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <Award className="w-6 h-6 text-white" />
          </motion.div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Certificates
          </h2>
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 gap-3">
          {certificates.map((cert, index) => {
            const Icon = cert.icon
            return (
              <motion.div
                key={index}
                className="relative group overflow-hidden p-3 border border-gray-200/50 dark:border-gray-800/50 rounded-lg bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm hover:border-orange-300 dark:hover:border-orange-700 transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, boxShadow: "0 4px 20px rgba(249, 115, 22, 0.1)" }}
              >
                <div className="flex items-start gap-3">
                  {/* Icon */}
                  <div className={`flex-shrink-0 w-10 h-10 rounded-lg ${cert.iconBg} flex items-center justify-center`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-1 line-clamp-2">
                      {cert.title}
                    </h3>

                    <div className="flex items-center gap-1.5 mb-1.5">
                      <BadgeCheck className="w-3 h-3 text-blue-600 flex-shrink-0" />
                      <p className="text-xs font-medium text-gray-700 dark:text-gray-300 truncate">
                        {cert.issuer}
                      </p>
                    </div>

                    <p className="text-[10px] text-gray-500 dark:text-gray-500 mb-1.5">
                      Issued {cert.date}
                    </p>

                    <div className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded">
                      <p className="text-[9px] text-gray-600 dark:text-gray-400 font-mono truncate">
                        {cert.id}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Top accent line */}
                <motion.div 
                  className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${cert.gradient}`}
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
