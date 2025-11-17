'use client'

import { GraduationCap, Calendar, MapPin, BookOpen, Sparkles } from 'lucide-react'

export default function EducationSection() {
  const education = [
    {
      school: "School of Information Sciences (ESI)",
      degree: "Engineering Degree in Information Systems and Digital Transformation",
      period: "2023 – Present",
      location: "Rabat, Morocco",
      status: "Current",
      gradient: "from-blue-500 to-indigo-500",
      iconBg: "bg-gradient-to-br from-blue-500 to-indigo-500"
    },
    {
      school: "Moulay Alhassan Center",
      degree: "Preparatory Classes for Engineering Schools (CPGE)",
      period: "2021 – 2023",
      location: "Tangier, Morocco",
      status: "Completed",
      gradient: "from-purple-500 to-pink-500",
      iconBg: "bg-gradient-to-br from-purple-500 to-pink-500"
    }
  ]

  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 mb-4">
            <GraduationCap className="w-7 h-7 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Education
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Academic journey and qualifications
          </p>
        </div>

        {/* Education List */}
        <div className="space-y-6">
          {education.map((edu, index) => (
            <div
              key={index}
              className="relative group"
            >
              <div className="relative p-8 border-2 border-gray-200 dark:border-gray-800 rounded-2xl bg-white dark:bg-gray-900 hover:border-gray-300 dark:hover:border-gray-700 transition-all">
                {/* Decorative corner */}
                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${edu.gradient} opacity-10 rounded-bl-full`} />
                
                {/* Icon */}
                <div className={`absolute -left-3 top-8 w-12 h-12 rounded-xl ${edu.iconBg} flex items-center justify-center shadow-lg`}>
                  <BookOpen className="w-6 h-6 text-white" />
                </div>

                <div className="pl-12">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                        {edu.school}
                      </h3>
                      <p className="text-gray-700 dark:text-gray-300">
                        {edu.degree}
                      </p>
                    </div>
                    <span className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-full ${
                      edu.status === 'Current'
                        ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700'
                    }`}>
                      {edu.status === 'Current' && <Sparkles className="w-3 h-3" />}
                      {edu.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-3 text-sm text-gray-600 dark:text-gray-400">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg">
                      <Calendar className="w-4 h-4 text-blue-600" />
                      <span>{edu.period}</span>
                    </div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg">
                      <MapPin className="w-4 h-4 text-purple-600" />
                      <span>{edu.location}</span>
                    </div>
                  </div>
                </div>

                {/* Bottom accent line */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${edu.gradient} rounded-b-2xl`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
