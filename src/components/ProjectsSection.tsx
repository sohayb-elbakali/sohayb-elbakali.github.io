'use client'

import { Rocket, Brain, Globe, Smartphone, Server, Database, Layout, ListTodo, Map, Handshake } from 'lucide-react'
import {
  SiReact, SiSupabase, SiFastapi, SiRedux, SiJsonwebtokens,
  SiSpringboot, SiPostgresql, SiMysql, SiJenkins, SiDocker,
  SiNextdotjs, SiPhp, SiBootstrap, SiNodedotjs,
  SiTailwindcss, SiTypescript, SiExpo, SiStripe, SiCloudinary,
  SiVite, SiMongodb, SiMicrosoftsqlserver, SiSonarqube,
  SiFlutter, SiDart, SiFirebase, SiAngular, SiApachekafka, SiRedis
} from 'react-icons/si'

const ProjectsSection = () => {
  const techIcons: { [key: string]: any } = {
    "React": SiReact,
    "React 18": SiReact,
    "Supabase": SiSupabase,
    "FastAPI": SiFastapi,
    "AI/ML": Brain,
    "MERN": SiNodedotjs,
    "Node.js": SiNodedotjs,
    "Redux": SiRedux,
    "Redux Toolkit": SiRedux,
    "JWT": SiJsonwebtokens,
    "React Native": SiReact,
    "Expo": SiExpo,
    "Spring Boot": SiSpringboot,
    "Spring Boot 3": SiSpringboot,
    "PostgreSQL": SiPostgresql,
    "MySQL": SiMysql,
    "SQL Server": SiMicrosoftsqlserver,
    "Jenkins": SiJenkins,
    "Docker": SiDocker,
    "Next.js": SiNextdotjs,
    "Next.js 14": SiNextdotjs,
    "PHP": SiPhp,
    "Bootstrap": SiBootstrap,
    "Tailwind": SiTailwindcss,
    "TypeScript": SiTypescript,
    "Stripe": SiStripe,
    "Cloudinary": SiCloudinary,
    "Vite": SiVite,
    "SonarQube": SiSonarqube,
    "Flutter": SiFlutter,
    "Dart": SiDart,
    "Firebase": SiFirebase,
    "Angular": SiAngular,
    "Kafka": SiApachekafka,
    "RabbitMQ": SiApachekafka, // Using Kafka icon as generic message broker if RabbitMQ not available or just Kafka
    "Redis": SiRedis,
    "Firestore": SiFirebase
  }

  const projects = [
    {
      title: "SkillSwap",
      subtitle: "Event-Driven Skills Exchange",
      description: [
        "Mobile-first platform with Flutter App & Angular Admin Dashboard",
        "Event-Driven Microservices: Spring Boot, Kafka/RabbitMQ, Redis & API Gateway",
        "Real-time ecosystem: JWT Auth, Async Notifications & automated workflows"
      ],
      tech: ["Spring Boot", "Flutter", "Angular", "Firebase", "Firestore", "Kafka", "Redis", "Docker"],
      icon: Handshake,
      color: "text-violet-600",
      gradient: "from-violet-600 to-fuchsia-600"
    },
    {
      title: "TalentBrains",
      subtitle: "AI-Powered Talent Platform",
      description: [
        "AI matching engine: Vector embeddings & real-time Bidirectional scoring",
        "Role-specific portals with Kanban tracking & rich analytics",
        "Modern stack: React 18, Vite, Supabase Auth/DB & Python FastAPI (ML)"
      ],
      tech: ["React 18", "TypeScript", "Vite", "Supabase", "FastAPI", "Tailwind", "AI/ML"],
      icon: Brain,
      color: "text-blue-600",
      gradient: "from-blue-600 to-indigo-600"
    },
    {
      title: "Roxana Connect",
      subtitle: "Internship Ecosystem",
      description: [
        "Community-driven platform: Anonymous insights & visual deadline trackers",
        "Secure JWT Auth (Rate limiting/Device fingerprinting) & Kanban workflow",
        "Enterprise-ready: Next.js 14, Redux Toolkit, MongoDB & Cloudinary"
      ],
      tech: ["Next.js 14", "TypeScript", "Redux Toolkit", "Node.js", "MongoDB", "Tailwind"],
      icon: Layout,
      color: "text-emerald-600",
      gradient: "from-emerald-500 to-teal-600"
    },
    {
      title: "PermisConnect",
      subtitle: "Driving School Suite",
      description: [
        "Cross-platform Mobile (Expo) & Web ecosystem for scheduling & exams",
        "Feature-rich: Payments (Stripe), Real-time Chat & 'Tests Blancs' analytics",
        "Robust Backend: Spring Boot 3 Microservices, Docker & PostgreSQL"
      ],
      tech: ["Spring Boot 3", "React Native", "Expo", "Postgre SQL", "Stripe", "Docker"],
      icon: Smartphone,
      color: "text-rose-600",
      gradient: "from-rose-500 to-pink-600"
    },
    {
      title: "LogiTrans System",
      subtitle: "Transport & Logistics",
      description: [
        "Full-Stack Fleet Management: Angular Frontend & Spring Boot Microservices",
        "Operational efficiency: Real-time Map tracking, Fuel analytics & PDF Reports",
        "Smart Logistics: Route optimization, Driver scheduling & Maintenance tracking"
      ],
      tech: ["Angular", "Spring Boot", "MySQL", "Docker"],
      icon: Map,
      color: "text-red-600",
      gradient: "from-red-500 to-pink-600"
    },
    {
      title: "Flutter Task App",
      subtitle: "Real-time Todo Manager",
      description: [
        "Modern Mobile UI: Animated gradients, Category coding & Smooth transitions",
        "Firebase Integration: Real-time Firestore sync & Secure Authentication",
        "User-centric: Persistent sessions, Responsive layout & Personal workspaces"
      ],
      tech: ["Flutter", "Dart", "Firebase"],
      icon: ListTodo,
      color: "text-sky-500",
      gradient: "from-sky-400 to-blue-500"
    },

    {
      title: "Green Wings",
      subtitle: "Enterprise E-Commerce",
      description: [
        "Full-Stack Agile Scrum project: Spring Boot, Thymeleaf & SQL Server",
        "Advanced CI/CD: Jenkins Pipelines, Dockerization, SonarQube & Nexus",
        "High-performance architecture: MVC, Role-based Auth & <2s Response time"
      ],
      tech: ["Spring Boot", "Postgres SQL", "Jenkins", "Docker", "SonarQube", "Bootstrap"],
      icon: Server,
      color: "text-amber-600",
      gradient: "from-amber-500 to-orange-600"
    },
  ]

  return (
    <section id="projects" className="py-20 px-4 relative overflow-hidden" >
      {/* Dynamic Background */}
      < div className="absolute inset-0 bg-gray-50/50 dark:bg-gray-950 -z-20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-100/40 via-transparent to-transparent dark:from-blue-900/20 dark:via-transparent dark:to-transparent -z-10" />

      {/* Section Separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-20 relative">
          <div className="inline-flex items-center justify-center mb-6 relative z-10 group">
            {/* Decorative Background for Icon */}
            <div className="absolute inset-0 bg-blue-100 dark:bg-blue-900/30 blur-2xl rounded-full opacity-60 group-hover:scale-125 transition-transform duration-500" />
            <div className="relative w-20 h-20 bg-white dark:bg-gray-800 rounded-3xl flex items-center justify-center shadow-xl border border-gray-100 dark:border-gray-700 transform group-hover:rotate-6 transition-transform duration-300">
              <Rocket className="w-10 h-10 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-700 to-gray-900 dark:from-white dark:via-blue-300 dark:to-white mb-6 tracking-tight drop-shadow-sm">
            Featured Projects
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-medium leading-relaxed">
            Innovative solutions built with cutting-edge technology
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const ProjectIcon = project.icon
            return (
              <div
                key={index}
                className="group relative flex flex-col h-full"
              >
                <div className="relative flex flex-col h-full bg-white/60 dark:bg-gray-900/40 backdrop-blur-xl border border-white/60 dark:border-gray-700/50 rounded-[2rem] overflow-hidden 
                  shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)]
                  hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.25)] dark:hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.15)]
                  transition-all duration-500 hover:-translate-y-2 cursor-pointer
                ">

                  {/* Card Header Gradient */}
                  <div className={`h-2 w-full bg-gradient-to-r ${project.gradient}`} />

                  <div className="p-8 flex flex-col flex-grow">
                    {/* Header: Icon & Index */}
                    <div className="flex items-start justify-between mb-8">
                      <div className="relative w-16 h-16 rounded-2xl flex items-center justify-center bg-white dark:bg-gray-800 shadow-[0_2px_10px_rgb(0,0,0,0.06)] dark:shadow-none border border-gray-100 dark:border-gray-700 group-hover:scale-110 transition-transform duration-300">
                        {/* Use original color if it's an Fc Icon, or style standard icons */}
                        <ProjectIcon className="w-10 h-10" />
                      </div>

                      <span className="font-mono text-xs font-bold text-gray-400 dark:text-gray-500 px-3 py-1 rounded-full border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <div className="mb-6">
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {project.title}
                      </h3>
                      <p className={`text-xs font-bold tracking-widest uppercase bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent`}>
                        {project.subtitle}
                      </p>
                    </div>

                    {/* Description */}
                    <ul className="space-y-3 mb-8 flex-grow">
                      {project.description.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300 font-medium group/item">
                          <span className={`mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${project.gradient} flex-shrink-0 group-hover/item:scale-150 transition-transform`} />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Stack */}
                    <div className="pt-6 mt-auto border-t border-gray-100 dark:border-gray-800/50">
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech) => {
                          const Icon = techIcons[tech]
                          return (
                            <span
                              key={tech}
                              className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700 group-hover:border-blue-200 dark:group-hover:border-blue-900/30 transition-all hover:scale-105 hover:shadow-md"
                            >
                              {Icon && <Icon className={`w-3.5 h-3.5 ${project.color ? project.color : 'text-gray-500'}`} />}
                              {tech}
                            </span>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section >
  )
}

export default ProjectsSection
