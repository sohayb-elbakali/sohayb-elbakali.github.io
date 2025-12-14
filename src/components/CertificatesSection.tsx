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
    <section id="certificates" className="py-20 px-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gray-50/50 dark:bg-gray-950 -z-20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-100/40 via-transparent to-transparent dark:from-purple-900/20 dark:via-transparent dark:to-transparent -z-10" />

      {/* Section Separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />

      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <motion.div
          className="text-center mb-16 relative"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="inline-flex items-center justify-center mb-6 relative z-10 group"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <div className="absolute inset-0 bg-purple-100 dark:bg-purple-900/30 blur-2xl rounded-full opacity-60 group-hover:scale-125 transition-transform duration-500" />
            <div className="relative w-20 h-20 bg-white dark:bg-gray-800 rounded-3xl flex items-center justify-center shadow-xl border border-gray-100 dark:border-gray-700 transform group-hover:rotate-6 transition-transform duration-300">
              <Award className="w-10 h-10 text-purple-600 dark:text-purple-400" />
            </div>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 dark:from-purple-300 dark:via-blue-300 dark:to-purple-300 mb-4 tracking-tight">
            Certifications
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-medium">
            Professional validations of technical expertise
          </p>
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              className="group relative h-full"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              {/* Glass Card Container */}
              <div className="relative h-full bg-white/60 dark:bg-gray-900/40 backdrop-blur-xl border border-white/60 dark:border-gray-700/50 rounded-[2rem] 
                shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)]
                hover:shadow-[0_20px_50px_rgba(147,51,234,0.15)] dark:hover:shadow-[0_20px_50px_rgba(147,51,234,0.1)]
                overflow-hidden transition-all duration-300"
              >
                <div className="flex flex-col h-full p-8">

                  <div className="flex items-start gap-6">
                    {/* Icon Box */}
                    <div className={`
                      flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center text-3xl 
                      bg-white dark:bg-gray-800 shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-gray-100 dark:border-gray-700
                      group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 relative overflow-hidden
                    `}>
                      <div className={`absolute inset-0 opacity-20 ${cert.bgColor}`} />
                      <cert.icon className={`w-8 h-8 relative z-10 ${cert.color}`} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white line-clamp-2 leading-tight group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                          {cert.title}
                        </h3>
                        <ExternalLink className="w-5 h-5 text-gray-400 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1" />
                      </div>

                      <div className="flex items-center gap-2.5 mb-5">
                        <BadgeCheck className="w-4 h-4 text-blue-500 dark:text-blue-400" />
                        <span className="text-sm font-bold text-gray-700 dark:text-gray-300">
                          {cert.issuer}
                        </span>
                        <span className="text-gray-300 dark:text-gray-700 text-xs">•</span>
                        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                          {cert.date}
                        </span>
                      </div>

                      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-50/80 dark:bg-gray-800/50 rounded-lg border border-gray-100 dark:border-gray-700/50 group-hover:border-purple-200 dark:group-hover:border-purple-900/30 transition-colors">
                        <span className="text-[10px] uppercase tracking-wider text-gray-400 dark:text-gray-500 font-bold">ID</span>
                        <span className="text-xs font-mono font-bold text-gray-600 dark:text-gray-300 truncate max-w-[150px]">
                          {cert.id}
                        </span>
                      </div>
                    </div>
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
