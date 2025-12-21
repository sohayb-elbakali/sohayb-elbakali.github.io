'use client'

import { motion } from 'framer-motion'
import { SiAmazonaws, SiUdemy, SiHp, SiIbm } from 'react-icons/si'
import { ExternalLink } from 'lucide-react'

export default function CertificatesSection() {
  const certificates = [
    {
      title: "AWS Cloud Technical Essentials",
      issuer: "Amazon Web Services",
      platform: "Coursera",
      date: "Mar 2025",
      icon: SiAmazonaws,
      color: "text-orange-500",
      bgColor: "bg-orange-50 dark:bg-orange-950/30",
      borderColor: "border-orange-200 dark:border-orange-800/50"
    },
    {
      title: "React & Node.js Full-Stack Development",
      issuer: "Maximilian Schwarzmüller",
      platform: "Udemy",
      date: "Nov 2024",
      icon: SiUdemy,
      color: "text-purple-600",
      bgColor: "bg-purple-50 dark:bg-purple-950/30",
      borderColor: "border-purple-200 dark:border-purple-800/50"
    },
    {
      title: "Agile Project Management",
      issuer: "HP LIFE",
      platform: "HP",
      date: "Oct 2024",
      icon: SiHp,
      color: "text-blue-600",
      bgColor: "bg-blue-50 dark:bg-blue-950/30",
      borderColor: "border-blue-200 dark:border-blue-800/50"
    },
    {
      title: "Python for Data Science, AI & Development",
      issuer: "IBM",
      platform: "Coursera",
      date: "2024",
      icon: SiIbm,
      color: "text-blue-500",
      bgColor: "bg-blue-50 dark:bg-blue-950/30",
      borderColor: "border-blue-200 dark:border-blue-800/50"
    }
  ]

  return (
    <section id="certificates" className="py-16 sm:py-24 px-4 sm:px-6 relative overflow-hidden bg-white dark:bg-gray-950">
      {/* Section Separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Certifications
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full mb-4" />
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-lg mx-auto">
            Professional certifications and credentials
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              className={`group p-4 sm:p-5 bg-gray-50 dark:bg-gray-900 border ${cert.borderColor} rounded-xl hover:shadow-lg transition-all duration-300`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="flex items-start gap-3 sm:gap-4">
                {/* Icon */}
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl ${cert.bgColor} flex items-center justify-center flex-shrink-0`}>
                  <cert.icon className={`w-5 h-5 sm:w-6 sm:h-6 ${cert.color}`} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white leading-tight">
                      {cert.title}
                    </h3>
                    <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                  </div>

                  <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-500 mt-1">
                    {cert.issuer} • {cert.platform}
                  </p>

                  <p className="text-[10px] sm:text-xs font-medium text-gray-400 dark:text-gray-600 mt-1.5 sm:mt-2">
                    {cert.date}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
