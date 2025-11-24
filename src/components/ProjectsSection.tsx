'use client'

import { Rocket } from 'lucide-react'

const ProjectsSection = () => {
  const projects = [
    {
      title: "TalentBrains",
      subtitle: "AI Talent Matching",
      description: [
        "AI matching engine with vector embeddings",
        "Multi-role auth, messaging, and analytics"
      ],
      tech: ["React", "Supabase", "FastAPI", "AI/ML"],
      emoji: "🧠",
      gradient: "from-purple-500 to-indigo-600"
    },
    {
      title: "Roxana Connect",
      subtitle: "Internship Tracking",
      description: [
        "Kanban boards and project analytics",
        "Community features with posts and notifications"
      ],
      tech: ["MERN", "Redux", "JWT"],
      emoji: "📋",
      gradient: "from-emerald-500 to-teal-600"
    },
    {
      title: "PermisConnect",
      subtitle: "Driving School Platform",
      description: [
        "Mobile app for students and instructors",
        "Course, test, and payment management"
      ],
      tech: ["React Native", "Spring Boot", "PostgreSQL"],
      emoji: "🚗",
      gradient: "from-rose-500 to-pink-600"
    },
    {
      title: "E-Commerce Platform",
      subtitle: "CI/CD Pipeline",
      description: [
        "Backend with clean architecture",
        "Automated CI/CD: Jenkins → Docker → AWS"
      ],
      tech: ["Spring Boot", "MySQL", "Jenkins", "Docker"],
      emoji: "🛒",
      gradient: "from-amber-500 to-orange-600"
    },
    {
      title: "Vehicle Rental",
      subtitle: "Marketing Confort",
      description: [
        "Microservices with Spring Boot",
        "Secure auth and optimized APIs"
      ],
      tech: ["Spring Boot", "Next.js", "React Native"],
      emoji: "🚙",
      gradient: "from-blue-500 to-cyan-600"
    },
    {
      title: "Complaint System",
      subtitle: "Amendis (Veolia)",
      description: [
        "Web platform with PHP/MySQL",
        "RBAC and workflow automation"
      ],
      tech: ["PHP", "MySQL", "Bootstrap"],
      emoji: "📝",
      gradient: "from-cyan-500 to-blue-600"
    }
  ]

  return (
    <section id="projects" className="py-20 px-4 bg-gradient-to-b from-gray-50/50 to-white dark:from-gray-900/50 dark:to-gray-950 relative">
      {/* Section Separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />
      
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 mb-4 shadow-lg shadow-purple-500/30">
            <Rocket className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Featured Projects
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">Building innovative solutions with modern technologies</p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative flex flex-col bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-2xl hover:shadow-blue-500/20 dark:hover:shadow-blue-500/30 transition-all duration-300 hover:-translate-y-2"
            >
              {/* Top gradient bar */}
              <div className={`h-1.5 bg-gradient-to-r ${project.gradient}`} />
              
              {/* Content */}
              <div className="relative p-6 flex flex-col flex-grow">
                {/* Icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {project.emoji}
                  </div>
                  <div className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-full">
                    <span className="text-[10px] font-bold text-gray-600 dark:text-gray-400">#{index + 1}</span>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                  {project.title}
                </h3>
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-4 uppercase tracking-wide">
                  {project.subtitle}
                </p>

                <ul className="space-y-2 mb-4 flex-grow">
                  {project.description.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
