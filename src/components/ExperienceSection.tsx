'use client'

import { Briefcase, Calendar, MapPin, Building2, Sparkles } from 'lucide-react'

export default function ExperienceSection() {
  const experiences = [
    {
      title: "Full Stack Development Intern",
      company: "Marketing Confort",
      location: "Fes, Morocco",
      period: "July – Aug 2025",
      description: [
        "Contributed to the development of a modular vehicle rental platform using Spring Boot (microservices), Next.js, and React Native.",
        "Implemented secure authentication flows, RBAC, and optimized high-traffic REST APIs.",
        "Improved service modularity, domain organization, and microservice interoperability.",
        "Participated in Agile Scrum, including sprint planning, code reviews, and delivery iterations."
      ],
      tech: ["Spring Boot", "Microservices", "Next.js", "React Native", "Keycloak", "REST APIs"],
      gradient: "from-blue-500 to-cyan-500",
      iconBg: "bg-gradient-to-br from-blue-500 to-cyan-500"
    },
    {
      title: "Software Development Intern",
      company: "Amendis (Veolia Group)",
      location: "Tétouan, Morocco",
      period: "Aug 2024",
      description: [
        "Developed a complete complaint management web platform using PHP/MySQL.",
        "Implemented role-based access control (RBAC), dashboards, and workflow automation.",
        "Designed secure backend modules and optimized database access layers."
      ],
      tech: ["PHP", "MySQL", "Bootstrap", "RBAC"],
      gradient: "from-purple-500 to-pink-500",
      iconBg: "bg-gradient-to-br from-purple-500 to-pink-500"
    }
  ]

  return (
    <section id="experience" className="py-32 px-6 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 mb-4">
            <Briefcase className="w-7 h-7 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Professional Experience
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Real-world impact through internships and projects
          </p>
        </div>

        {/* Experience List */}
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative group"
            >
              {/* Decorative line */}
              <div className={`absolute left-6 top-16 bottom-0 w-0.5 bg-gradient-to-b ${exp.gradient} opacity-20`} />

              <div className="relative p-8 border-2 border-gray-200 dark:border-gray-800 rounded-2xl bg-white dark:bg-gray-900 hover:border-gray-300 dark:hover:border-gray-700 transition-all">
                {/* Icon */}
                <div className={`absolute -left-3 top-8 w-12 h-12 rounded-xl ${exp.iconBg} flex items-center justify-center shadow-lg`}>
                  <Building2 className="w-6 h-6 text-white" />
                </div>

                <div className="pl-12">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                        {exp.title}
                      </h3>
                      <p className="text-lg font-medium text-gray-700 dark:text-gray-300">
                        {exp.company}
                      </p>
                    </div>
                    {index === 0 && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800 rounded-full">
                        <Sparkles className="w-3 h-3" />
                        Latest
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-600 dark:text-gray-400">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg">
                      <Calendar className="w-4 h-4 text-blue-600" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg">
                      <MapPin className="w-4 h-4 text-purple-600" />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-6">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-600 dark:text-gray-400 leading-relaxed">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium border border-gray-300 dark:border-gray-700 rounded-lg text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-900"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
