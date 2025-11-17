'use client'

import { Award, Cloud, Code, Users, Brain, BadgeCheck } from 'lucide-react'

export default function CertificatesSection() {
  const certificates = [
    {
      title: "AWS Cloud Technical Essentials",
      issuer: "Amazon Web Services (AWS)",
      date: "Mar 2025",
      id: "EAI9ARS6F0X4",
      icon: Cloud,
      gradient: "from-orange-500 to-red-500",
      iconBg: "bg-gradient-to-br from-orange-500 to-red-500"
    },
    {
      title: "FullStack Web Development: Node | Express | MongoDB",
      issuer: "Udemy",
      date: "Nov 2024",
      id: "UC-a4c25699-b118-4f7e-a08c-af48ad223a0e",
      icon: Code,
      gradient: "from-purple-500 to-pink-500",
      iconBg: "bg-gradient-to-br from-purple-500 to-pink-500"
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
    <section id="certificates" className="py-24 px-6 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-yellow-500 to-orange-600 mb-4">
            <Award className="w-7 h-7 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Certificates
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Professional certifications and achievements
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {certificates.map((cert, index) => {
            const Icon = cert.icon
            return (
              <div
                key={index}
                className="relative group overflow-hidden p-6 border-2 border-gray-200 dark:border-gray-800 rounded-2xl bg-white dark:bg-gray-900 hover:border-gray-300 dark:hover:border-gray-700 transition-all"
              >
                {/* Decorative corner */}
                <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${cert.gradient} opacity-10 rounded-bl-full`} />
                
                {/* Icon badge */}
                <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${cert.iconBg} mb-4`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>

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
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${cert.gradient}`} />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
