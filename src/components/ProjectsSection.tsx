'use client'

import { Boxes, Brain, Kanban, Car, ShoppingCart, MapPin, FileText, Sparkles, Zap, Rocket, Github, ExternalLink, Star, GitFork, Folder, Users } from 'lucide-react'

const ProjectsSection = () => {
  const projects = [
    {
      title: "Vehicle Rental Platform",
      subtitle: "Marketing Confort Internship",
      description: [
        "Contributed to the development of a modular vehicle rental platform using Spring Boot (microservices), Next.js, and React Native.",
        "Implemented secure authentication flows, RBAC, and optimized high-traffic REST APIs.",
        "Improved service modularity, domain organization, and microservice interoperability.",
        "Participated in Agile Scrum, including sprint planning, code reviews, and delivery iterations."
      ],
      tech: ["Spring Boot", "Microservices", "Next.js", "React Native", "Keycloak"],
      icon: Car,
      color: "violet"
    },
    {
      title: "Complaint Management System",
      subtitle: "Amendis (Veolia) Internship",
      description: [
        "Developed a complete complaint management web platform using PHP/MySQL.",
        "Implemented role-based access control (RBAC), dashboards, and workflow automation.",
        "Designed secure backend modules and optimized database access layers."
      ],
      tech: ["PHP", "MySQL", "Bootstrap", "RBAC"],
      icon: FileText,
      color: "cyan"
    },
    {
      title: "TalentBrains",
      subtitle: "AI Talent Matching Platform",
      description: [
        "Designed an AI-based matching engine using vector embeddings and scoring algorithms.",
        "Built multi-role authentication, messaging, candidate profiles, and analytics dashboards.",
        "Developed a modern UI using React + Tailwind with reusable components."
      ],
      tech: ["React", "Supabase", "FastAPI", "AI/ML", "Tailwind"],
      icon: Brain,
      color: "indigo"
    },
    {
      title: "Roxana Connect",
      subtitle: "Internship Tracking & Community Platform",
      description: [
        "Implemented an internship tracking system with Kanban boards, activity logs, and project analytics.",
        "Added community features including posts, comments, notifications, and user interactions.",
        "Secured APIs with JWT, RBAC, rate limiting, and email verification."
      ],
      tech: ["MERN Stack", "Redux", "JWT", "RBAC"],
      icon: Kanban,
      color: "emerald"
    },
    {
      title: "PermisConnect",
      subtitle: "Driving School Management Platform",
      description: [
        "Full digital solution designed to modernize and automate the management of driving schools.",
        "Provides an intuitive mobile application (Expo/React Native) and a powerful Spring Boot backend.",
        "Helps students, instructors, and administrators manage courses, tests, payments, communication, and performance tracking."
      ],
      tech: ["React Native", "Expo", "Spring Boot", "PostgreSQL"],
      icon: Users,
      color: "rose"
    },
    {
      title: "Transport Management System",
      subtitle: "Logistics Management",
      description: [
        "Developed CRUD modules using standalone Angular components and reactive forms.",
        "Integrated Leaflet for dynamic route and map visualization.",
        "Designed a scalable Angular architecture with reusable services and modular structure."
      ],
      tech: ["Angular", "TypeScript", "Leaflet"],
      icon: MapPin,
      color: "blue"
    },
    {
      title: "E-Commerce Platform",
      subtitle: "CI/CD Pipeline Demo",
      description: [
        "Built backend modules (orders, products, payments, users) with clean layered architecture.",
        "Integrated Spring Security, validation layers, and automated unit testing reaching 85%.",
        "Delivered an automated CI/CD pipeline (Jenkins → SonarQube → Docker → AWS)."
      ],
      tech: ["Spring Boot", "MySQL", "Jenkins", "Docker", "AWS", "SonarQube"],
      icon: ShoppingCart,
      color: "amber"
    }
  ]

  return (
    <section id="projects" className="py-40 px-6 bg-gray-50/50 dark:bg-black/20">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 mb-6 shadow-lg shadow-blue-500/20 ring-1 ring-white/10">
            <Folder className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
            Featured Projects
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A showcase of my technical journey, from enterprise solutions to experimental labs.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon
            return (
              <div
                key={index}
                className="group relative flex flex-col bg-white dark:bg-gray-900/80 backdrop-blur-sm border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 hover:-translate-y-2"
              >
                {/* Top Bar (Browser/Window style) */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-2.5 h-2.5 rounded-full bg-${project.color}-500 shadow-sm`} />
                    <span className="text-xs font-mono font-medium text-gray-500 dark:text-gray-400 opacity-70 group-hover:opacity-100 transition-opacity">
                      {project.title.toLowerCase().replace(/\s+/g, '-')}.tsx
                    </span>
                  </div>

                  {/* Action Buttons - Always visible but subtle, pop on hover */}
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                    <button className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-gray-800 text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors" title="View Code">
                      <Github className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-gray-800 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors" title="Live Demo">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-7 flex flex-col flex-grow">
                  <div className="flex items-start justify-between mb-6">
                    <div className={`p-3.5 rounded-2xl bg-${project.color}-50 dark:bg-${project.color}-500/10 text-${project.color}-600 dark:text-${project.color}-400 ring-1 ring-${project.color}-100 dark:ring-${project.color}-500/20 group-hover:scale-110 transition-transform duration-500`}>
                      <Icon className="w-7 h-7" />
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-6 uppercase tracking-wide text-xs">
                    {project.subtitle}
                  </p>

                  <ul className="space-y-2 mb-8 flex-grow">
                    {project.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                        <span className={`mt-1.5 w-1.5 h-1.5 rounded-full bg-${project.color}-400 flex-shrink-0`} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6 border-t border-gray-100 dark:border-gray-800">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-[11px] font-medium border border-gray-200 dark:border-gray-700 rounded-full text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.tech.length > 4 && (
                        <span className="px-3 py-1 text-[11px] font-medium border border-gray-200 dark:border-gray-700 rounded-full text-gray-500 dark:text-gray-500 bg-gray-50 dark:bg-gray-800/50">
                          +{project.tech.length - 4}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Hover Gradient Line */}
                <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-${project.color}-500 to-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`} />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
