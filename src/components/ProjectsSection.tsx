'use client'

import { Rocket, Brain, Globe, Smartphone, Server, Database, Layout } from 'lucide-react'
import {
  SiReact, SiSupabase, SiFastapi, SiRedux, SiJsonwebtokens,
  SiSpringboot, SiPostgresql, SiMysql, SiJenkins, SiDocker,
  SiNextdotjs, SiPhp, SiBootstrap, SiNodedotjs
} from 'react-icons/si'

const ProjectsSection = () => {
  const techIcons: { [key: string]: any } = {
    "React": SiReact,
    "Supabase": SiSupabase,
    "FastAPI": SiFastapi,
    "AI/ML": Brain,
    "MERN": SiNodedotjs,
    "Redux": SiRedux,
    "JWT": SiJsonwebtokens,
    "React Native": SiReact,
    "Spring Boot": SiSpringboot,
    "PostgreSQL": SiPostgresql,
    "MySQL": SiMysql,
    "Jenkins": SiJenkins,
    "Docker": SiDocker,
    "Next.js": SiNextdotjs,
    "PHP": SiPhp,
    "Bootstrap": SiBootstrap
  }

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
      icon: Layout,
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
      icon: Smartphone,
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
      icon: Server,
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
      icon: Globe,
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
      icon: Database,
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
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 mb-4 shadow-lg shadow-blue-500/30">
            <Rocket className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Featured Projects
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">Building innovative solutions with modern technologies</p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const ProjectIcon = project.icon
            return (
              <div
                key={index}
                className="group relative flex flex-col bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-lg shadow-gray-200/50 dark:shadow-none hover:shadow-2xl hover:shadow-blue-500/20 dark:hover:shadow-blue-900/20 transition-all duration-300 hover:-translate-y-2"
              >
                {/* Top gradient bar */}
                <div className={`h-2 bg-gradient-to-r ${project.gradient}`} />

                {/* Content */}
                <div className="relative p-6 flex flex-col flex-grow">
                  {/* Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${project.gradient} flex items-center justify-center text-3xl shadow-lg shadow-blue-500/20 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                      <ProjectIcon className="w-7 h-7 text-white" />
                    </div>
                    <div className="px-3 py-1 bg-gray-50 dark:bg-gray-800 rounded-full border border-gray-100 dark:border-gray-700">
                      <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400">0{index + 1}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-bold text-blue-600 dark:text-blue-400 mb-4 uppercase tracking-wider">
                    {project.subtitle}
                  </p>

                  <ul className="space-y-3 mb-6 flex-grow">
                    {project.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600 dark:text-gray-300">
                        <span className={`mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${project.gradient} flex-shrink-0`} />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-6 mt-auto border-t border-gray-100 dark:border-gray-800">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => {
                        const Icon = techIcons[tech]
                        return (
                          <span
                            key={tech}
                            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold bg-gray-50 dark:bg-gray-800/50 text-gray-600 dark:text-gray-300 rounded-lg border border-gray-100 dark:border-gray-700 group-hover:border-blue-100 dark:group-hover:border-blue-900/50 transition-colors"
                          >
                            {Icon && <Icon className="w-3.5 h-3.5 opacity-70" />}
                            {tech}
                          </span>
                        )
                      })}
                    </div>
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
