'use client'

import { Boxes, Brain, Kanban, Car, ShoppingCart, MapPin, FileText, Sparkles, Zap, Rocket, Github, ExternalLink, Star, GitFork, Folder, Users } from 'lucide-react'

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
      icon: Brain,
      color: "indigo"
    },
    {
      title: "Roxana Connect",
      subtitle: "Internship Tracking",
      description: [
        "Kanban boards and project analytics",
        "Community features with posts and notifications"
      ],
      tech: ["MERN", "Redux", "JWT"],
      icon: Kanban,
      color: "emerald"
    },
    {
      title: "PermisConnect",
      subtitle: "Driving School Platform",
      description: [
        "Mobile app for students and instructors",
        "Course, test, and payment management"
      ],
      tech: ["React Native", "Spring Boot", "PostgreSQL"],
      icon: Users,
      color: "rose"
    },
    {
      title: "E-Commerce Platform",
      subtitle: "CI/CD Pipeline",
      description: [
        "Backend with clean architecture",
        "Automated CI/CD: Jenkins → Docker → AWS"
      ],
      tech: ["Spring Boot", "MySQL", "Jenkins", "Docker"],
      icon: ShoppingCart,
      color: "amber"
    },
    {
      title: "Vehicle Rental",
      subtitle: "Marketing Confort",
      description: [
        "Microservices with Spring Boot",
        "Secure auth and optimized APIs"
      ],
      tech: ["Spring Boot", "Next.js", "React Native"],
      icon: Car,
      color: "blue"
    },
    {
      title: "Complaint System",
      subtitle: "Amendis (Veolia)",
      description: [
        "Web platform with PHP/MySQL",
        "RBAC and workflow automation"
      ],
      tech: ["PHP", "MySQL", "Bootstrap"],
      icon: FileText,
      color: "cyan"
    }
  ]

  return (
    <section id="projects" className="py-16 px-4 bg-gray-50/50 dark:bg-black/20">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-400 mb-3">
            <Folder className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Projects
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, index) => {
            const Icon = project.icon
            return (
              <div
                key={index}
                className="group relative flex flex-col bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-800/50 rounded-2xl overflow-hidden hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-2xl hover:shadow-blue-500/10 dark:hover:shadow-blue-500/20 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Content */}
                <div className="relative p-5 flex flex-col flex-grow">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`p-2.5 rounded-xl bg-gradient-to-br from-${project.color}-400 to-${project.color}-600 shadow-lg shadow-${project.color}-500/30 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1">
                    {project.title}
                  </h3>
                  <p className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-wide">
                    {project.subtitle}
                  </p>

                  <ul className="space-y-1 mb-3 flex-grow">
                    {project.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-1.5 text-xs text-gray-600 dark:text-gray-400">
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-gray-400 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-[10px] font-medium border border-gray-200 dark:border-gray-700 rounded text-gray-600 dark:text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
