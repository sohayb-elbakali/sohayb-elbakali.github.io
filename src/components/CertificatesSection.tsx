'use client'

import { Award, BadgeCheck, ExternalLink } from 'lucide-react'
import { motion } from 'framer-motion'
import { SiAmazonaws, SiUdemy, SiHp, SiIbm, SiCoursera } from 'react-icons/si'

export default function CertificatesSection() {
  const certificates = [
    {
      title: "AWS Cloud Technical Essentials",
      issuer: "Coursera",
      date: "Mar 2025",
      id: "EAI9ARS6F0X4",
      icon: SiAmazonaws,
      color: "text-orange-500",
      bgColor: "bg-orange-50 dark:bg-orange-900/20"
    },
    {
      title: "React & Node.js Full-Stack Development",
      issuer: "Udemy",
      date: "Nov 2024",
      id: "UC-a4c25699-b118-4f7e-a08c-af48ad223a0e",
      icon: SiUdemy,
      color: "text-purple-600",
      bgColor: "bg-purple-50 dark:bg-purple-900/20"
    },
    {
      title: "Agile Project Management",
      issuer: "HP LIFE",
      date: "Oct 2024",
      id: "bafb1722-ee08-4f69-acc4-daf115a60749",
      icon: SiHp,
      color: "text-blue-600",
      bgColor: "bg-blue-50 dark:bg-blue-900/20"
    },
    {
      title: "Python for Data Science, AI & Development",
      issuer: "IBM",
      date: "2024",
      id: "6SBTB4HDMUE",
      icon: SiIbm,
      color: "text-blue-500",
      bgColor: "bg-blue-50 dark:bg-blue-900/20"
    }
  ]

  return (
    <section id="certificates" className="py-20 px-6 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900/50 dark:to-gray-950 relative">
      {/* Section Separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />

      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 mb-4 shadow-lg shadow-blue-500/30"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <Award className="w-6 h-6 text-white" />
          </motion.div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Certifications
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">Professional certifications and achievements</p>
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              className="group relative p-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-lg shadow-gray-200/50 dark:shadow-none hover:shadow-2xl hover:shadow-blue-500/20 dark:hover:shadow-blue-900/20 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div className="flex items-start gap-5">
                {/* Icon */}
                <div className={`flex-shrink-0 w-16 h-16 rounded-2xl ${cert.bgColor} flex items-center justify-center text-4xl shadow-md group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                  <cert.icon className={`w-8 h-8 ${cert.color}`} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {cert.title}
                    </h3>
                    <ExternalLink className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-4">
                    <div className="flex items-center gap-1.5">
                      <BadgeCheck className="w-4 h-4 text-blue-500 dark:text-blue-400 flex-shrink-0" />
                      <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 truncate">
                        {cert.issuer}
                      </p>
                    </div>
                    <span className="text-gray-300 dark:text-gray-700 hidden sm:inline">•</span>
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                      {cert.date}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700 group-hover:border-blue-100 dark:group-hover:border-blue-900/30 transition-colors">
                    <span className="text-[10px] uppercase tracking-wider text-gray-500 dark:text-gray-400 font-bold">ID</span>
                    <span className="text-xs font-mono font-medium text-gray-600 dark:text-gray-300">
                      {cert.id}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
