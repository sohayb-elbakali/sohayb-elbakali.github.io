'use client'

import { Boxes, Brain, Kanban, Car, ShoppingCart, MapPin, FileText, Sparkles, Zap, Rocket } from 'lucide-react'

const ProjectsSection = () => {
  const projects = [
    {
      title: "TalentBrains – AI Talent Matching Platform",
      description: "AI-based matching engine using vector embeddings. Multi-role authentication, messaging, and analytics dashboards.",
      tech: ["React", "Supabase", "FastAPI", "AI/ML", "Tailwind"],
      icon: Brain,
      gradient: "from-purple-500 to-pink-500",
      borderColor: "border-purple-200 dark:border-purple-900",
      bgColor: "bg-purple-50 dark:bg-purple-950/20"
    },
    {
      title: "Roxana Connect – Internship Tracking",
      description: "Internship tracking with Kanban boards, community features, and secure APIs with JWT and RBAC.",
      tech: ["MERN Stack", "Redux", "JWT", "RBAC"],
      icon: Kanban,
      gradient: "from-green-500 to-emerald-500",
      borderColor: "border-green-200 dark:border-green-900",
      bgColor: "bg-green-50 dark:bg-green-950/20"
    },
    {
      title: "Vehicle Rental Microservices Platform",
      description: "Spring Boot microservices secured by Keycloak, Next.js back-office, and React Native mobile app.",
      tech: ["Spring Boot", "Microservices", "Next.js", "React Native", "Keycloak"],
      icon: Car,
      gradient: "from-blue-500 to-cyan-500",
      borderColor: "border-blue-200 dark:border-blue-900",
      bgColor: "bg-blue-50 dark:bg-blue-950/20"
    },
    {
      title: "E-Commerce Platform with CI/CD",
      description: "Full backend with Spring Security, automated testing (85% coverage), and CI/CD pipeline.",
      tech: ["Spring Boot", "MySQL", "Jenkins", "Docker", "AWS", "SonarQube"],
      icon: ShoppingCart,
      gradient: "from-orange-500 to-red-500",
      borderColor: "border-orange-200 dark:border-orange-900",
      bgColor: "bg-orange-50 dark:bg-orange-950/20"
    },
    {
      title: "Transport Management System",
      description: "Angular app with CRUD modules, reactive forms, and Leaflet for route visualization.",
      tech: ["Angular", "TypeScript", "Leaflet"],
      icon: MapPin,
      gradient: "from-indigo-500 to-purple-500",
      borderColor: "border-indigo-200 dark:border-indigo-900",
      bgColor: "bg-indigo-50 dark:bg-indigo-950/20"
    },
    {
      title: "Complaint Management System",
      description: "PHP/MySQL platform with RBAC, dashboards, and workflow automation for Amendis (Veolia).",
      tech: ["PHP", "MySQL", "Bootstrap", "RBAC"],
      icon: FileText,
      gradient: "from-teal-500 to-cyan-500",
      borderColor: "border-teal-200 dark:border-teal-900",
      bgColor: "bg-teal-50 dark:bg-teal-950/20"
    }
  ]

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-pink-600 mb-4">
            <Boxes className="w-7 h-7 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Featured Projects
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Building innovative solutions with modern technologies
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => {
            const Icon = project.icon
            return (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-2xl border-2 ${project.borderColor} ${project.bgColor} hover:shadow-xl transition-all duration-300`}
              >
                {/* Decorative corner */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${project.gradient} opacity-10 rounded-bl-full`} />
                
                {/* Icon badge */}
                <div className="p-6 pb-4">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${project.gradient} mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 group-hover:translate-x-1 transition-transform">
                    {project.title}
                  </h3>
                  
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium border border-gray-300 dark:border-gray-700 rounded-lg text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-900"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom accent line */}
                <div className={`h-1 bg-gradient-to-r ${project.gradient}`} />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
