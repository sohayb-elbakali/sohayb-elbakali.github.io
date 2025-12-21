'use client'

import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import {
  SiReact, SiSupabase, SiFastapi, SiRedux,
  SiSpringboot, SiPostgresql, SiMysql, SiDocker,
  SiNextdotjs, SiNodedotjs,
  SiTailwindcss, SiTypescript, SiExpo, SiStripe,
  SiVite, SiMongodb, SiSonarqube,
  SiFlutter, SiFirebase, SiAngular, SiApachekafka, SiRedis
} from 'react-icons/si'

const ProjectsSection = () => {
  const techIcons: { [key: string]: any } = {
    "React": SiReact, "React 18": SiReact, "Supabase": SiSupabase, "FastAPI": SiFastapi,
    "Node.js": SiNodedotjs, "Redux Toolkit": SiRedux, "React Native": SiReact, "Expo": SiExpo,
    "Spring Boot": SiSpringboot, "Spring Boot 3": SiSpringboot, "PostgreSQL": SiPostgresql,
    "MySQL": SiMysql, "Docker": SiDocker, "Next.js": SiNextdotjs, "Next.js 14": SiNextdotjs,
    "Tailwind": SiTailwindcss, "TypeScript": SiTypescript, "Stripe": SiStripe,
    "Vite": SiVite, "SonarQube": SiSonarqube, "Flutter": SiFlutter, "Firebase": SiFirebase,
    "Angular": SiAngular, "Kafka": SiApachekafka, "Redis": SiRedis, "MongoDB": SiMongodb
  }

  const featuredProjects = [
    {
      title: "TalentBrains",
      subtitle: "AI-Powered Talent Matching Platform",
      description: "Intelligent recruitment platform with vector embeddings for semantic matching, real-time bidirectional scoring, role-specific portals, and Kanban tracking.",
      tech: ["React 18", "TypeScript", "Vite", "Supabase", "FastAPI", "Tailwind"],
      gradient: "from-blue-600 to-indigo-600"
    },
    {
      title: "SkillSwap",
      subtitle: "Event-Driven Skills Exchange Platform",
      description: "Mobile-first platform with Flutter App & Angular Admin Dashboard. Microservices architecture with Kafka, Redis, API Gateway, and real-time notifications.",
      tech: ["Spring Boot", "Flutter", "Angular", "Firebase", "Kafka", "Docker"],
      gradient: "from-violet-600 to-purple-600"
    }
  ]

  const otherProjects = [
    {
      title: "Roxana Connect",
      subtitle: "Internship Ecosystem",
      description: "A student community platform connecting interns with companies. Features anonymous company reviews, application deadline tracking, and secure authentication with device fingerprinting.",
      tech: ["Next.js 14", "TypeScript", "MongoDB"],
      color: "border-emerald-500"
    },
    {
      title: "PermisConnect",
      subtitle: "Driving School Suite",
      description: "All-in-one driving school management system with lesson scheduling, online exam simulation, Stripe payment integration, real-time instructor-student chat, and performance analytics dashboard.",
      tech: ["Spring Boot 3", "React Native", "PostgreSQL"],
      color: "border-rose-500"
    },
    {
      title: "LogiTrans System",
      subtitle: "Fleet Management",
      description: "Enterprise logistics solution for fleet tracking with real-time GPS mapping, fuel consumption analytics, intelligent route optimization, and automated PDF report generation.",
      tech: ["Angular", "Spring Boot", "MySQL"],
      color: "border-amber-500"
    },
    {
      title: "Green Wings",
      subtitle: "Enterprise E-Commerce",
      description: "High-performance e-commerce platform with complete CI/CD pipeline automation using Jenkins, containerized microservices with Docker, code quality monitoring via SonarQube, and sub-2s page load times.",
      tech: ["Spring Boot", "PostgreSQL", "Docker"],
      color: "border-cyan-500"
    }
  ]

  return (
    <section id="projects" className="py-16 sm:py-24 px-4 sm:px-6 relative overflow-hidden bg-gray-50 dark:bg-gray-900/50">
      {/* Section Separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full mb-4" />
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-lg mx-auto">
            A selection of projects showcasing my technical expertise
          </p>
        </div>

        {/* Featured Projects */}
        <div className="space-y-4 sm:space-y-6 mb-10 sm:mb-12">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={index}
              className="group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="relative p-5 sm:p-8 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl sm:rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300">
                {/* Gradient accent */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.gradient}`} />

                <div className="flex flex-col gap-4 sm:gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 sm:gap-3 mb-2">
                      <span className={`px-2 py-0.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider rounded-full bg-gradient-to-r ${project.gradient} text-white`}>
                        Featured
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-1">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-blue-600 dark:text-blue-400 mb-3 sm:mb-4">
                      {project.subtitle}
                    </p>
                    <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {project.tech.map((tech) => {
                      const Icon = techIcons[tech]
                      return (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-md sm:rounded-lg"
                        >
                          {Icon && <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />}
                          {tech}
                        </span>
                      )
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other Projects Grid */}
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-4 sm:mb-6 text-center">
            Other Notable Projects
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {otherProjects.map((project, index) => (
              <motion.div
                key={index}
                className="group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className={`h-full p-4 sm:p-5 bg-white dark:bg-gray-900 border-l-4 ${project.color} border-t border-r border-b border-gray-100 dark:border-gray-800 rounded-lg sm:rounded-xl hover:shadow-lg transition-all duration-300`}>
                  <h4 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white mb-1">
                    {project.title}
                  </h4>
                  <p className="text-[10px] sm:text-xs font-medium text-gray-500 dark:text-gray-500 mb-2 sm:mb-3">
                    {project.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-3 sm:mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1 sm:gap-1.5">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-medium bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-500 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
