'use client'

import React from 'react'
import AnimatedSection from './AnimatedSection'
import { motion } from 'framer-motion'

interface Project {
  title: string;
  description: string;
  technologies: string[];
  color: string;
}

const ProjectCard: React.FC<{ 
  title: string;
  description: string;
  technologies: string[];
  color: string;
  index: number;
}> = ({ title, description, technologies, color, index }) => {
  const [isHovered, setIsHovered] = React.useState(false)
  
  return (
    <motion.div
      className="group relative rounded-2xl overflow-hidden bg-white dark:bg-gray-800 border border-gray-200/50 dark:border-gray-700/50"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ 
        scale: 1.03, 
        y: -12,
        boxShadow: "0 25px 60px -12px rgba(37, 99, 235, 0.3)"
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* Animated gradient border effect */}
      <motion.div 
        className="absolute inset-0 rounded-2xl"
        style={{
          background: `linear-gradient(135deg, ${color}, transparent)`,
          opacity: 0.1,
        }}
        animate={isHovered ? {
          opacity: [0.1, 0.2, 0.1],
        } : {}}
        transition={{ duration: 2, repeat: Infinity }}
      />
      
      {/* Project cover with title */}
      <div 
        className="h-48 flex items-center justify-center p-6 relative overflow-hidden"
        style={{ 
          background: `linear-gradient(135deg, ${color}dd 0%, ${color} 100%)`
        }}
      >
        {/* Animated background pattern */}
        <motion.div 
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 1px, transparent 1px),
                             radial-gradient(circle at 80% 80%, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '30px 30px',
          }}
          animate={isHovered ? {
            x: [0, 10, 0],
            y: [0, 10, 0],
          } : {}}
          transition={{ duration: 3, repeat: Infinity }}
        />
        
        {/* Animated shine effect */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          initial={{ x: '-100%' }}
          animate={isHovered ? { x: '200%' } : { x: '-100%' }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
        
        {/* Floating circles decoration */}
        <motion.div 
          className="absolute top-4 right-4 w-20 h-20 rounded-full border-2 border-white/20"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute bottom-4 left-4 w-16 h-16 rounded-full border-2 border-white/20"
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        />
        
        <div className="relative z-10 text-center">
          <motion.h3 
            className="text-2xl font-bold text-white drop-shadow-2xl"
            animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {title}
          </motion.h3>
        </div>
      </div>
      
      {/* Project description and technologies */}
      <div className="p-6 relative">
        <motion.p 
          className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed"
          animate={isHovered ? { x: 2 } : { x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {description}
        </motion.p>
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech, idx) => (
            <motion.span 
              key={tech} 
              className="px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm"
              style={{ 
                background: `linear-gradient(135deg, ${color}15, ${color}25)`,
                border: `1.5px solid ${color}40`,
                color: color
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ 
                scale: 1.1,
                backgroundColor: `${color}30`,
                transition: { duration: 0.2 }
              }}
            >
              {tech}
            </motion.span>
          ))}
        </div>
        
        {/* Hover indicator */}
        <motion.div 
          className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          animate={isHovered ? { x: [0, 5, 0] } : {}}
          transition={{ duration: 1, repeat: Infinity }}
        >
          <span className="text-2xl" style={{ color }}>→</span>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function ProjectsSection() {
  const projects: Project[] = [
    {
      title: "TalentBrains – AI Talent Matching Platform",
      description: "Designed an AI-based matching engine using vector embeddings and scoring algorithms. Built multi-role authentication, messaging, candidate profiles, and analytics dashboards. Developed a modern UI using React + Tailwind with reusable components.",
      technologies: ["React.js", "Supabase", "FastAPI", "Vector Embeddings", "Tailwind CSS", "AI/ML"],
      color: "#0ea5e9" 
    },
    {
      title: "Roxana Connect – Internship Tracking & Community",
      description: "Implemented an internship tracking system with Kanban boards, activity logs, and project analytics. Added community features including posts, comments, notifications, and user interactions. Secured APIs with JWT, RBAC, rate limiting, and email verification.",
      technologies: ["MongoDB", "Express.js", "React", "Node.js", "Redux", "JWT", "RBAC"],
      color: "#10b981" 
    },
    {
      title: "Driving License Community App",
      description: "Developed profiles, chat functionalities, and media sharing using Firebase backend services. Integrated Firebase Auth, push notifications, and real-time updates. Built a secure REST backend with Spring Boot and repository-pattern design.",
      technologies: ["React Native", "Firebase", "Spring Boot", "Java", "REST API"],
      color: "#f97316"
    },
    {
      title: "Transport Management System",
      description: "Developed CRUD modules using standalone Angular components and reactive forms. Integrated Leaflet for dynamic route and map visualization. Designed a scalable Angular architecture with reusable services and modular structure.",
      technologies: ["Angular", "TypeScript", "Leaflet", "Standalone Components", "Reactive Forms"],
      color: "#3b82f6" 
    },
    {
      title: "E-Commerce Platform with CI/CD Pipeline",
      description: "Built backend modules (orders, products, payments, users) with clean layered architecture. Integrated Spring Security, validation layers, and automated unit testing reaching 85%. Delivered an automated CI/CD pipeline (Jenkins → SonarQube → Docker → AWS).",
      technologies: ["Spring Boot", "MySQL", "Jenkins", "Docker", "AWS EC2", "SonarQube", "CI/CD"],
      color: "#8b5cf6" 
    },
    {
      title: "Vehicle Rental Microservices Platform",
      description: "Developed during internship at Marketing Confort, this platform features a Spring Boot microservices architecture secured by Keycloak, a Next.js web back-office, and a React Native mobile application. Implemented secure authentication flows, RBAC, and optimized high-traffic REST APIs.",
      technologies: ["Spring Boot", "Microservices", "Next.js", "React Native", "Keycloak"],
      color: "#ec4899"
    },
    {
      title: "Hospital Management System",
      description: "Desktop application developed using Java Swing with MVC architecture for efficient hospital management and patient tracking. Implemented comprehensive modules for patient records, appointments, and medical staff coordination.",
      technologies: ["Java", "Swing", "MVC"],
      color: "#06b6d4"
    },
    {
      title: "Complaint Management System",
      description: "Developed during internship at Amendis (Veolia Group). Complete complaint management web platform using PHP/MySQL with role-based access control (RBAC), dashboards, and workflow automation. Designed secure backend modules and optimized database access layers.",
      technologies: ["PHP", "MySQL", "Bootstrap", "RBAC"],
      color: "#14b8a6"
    }
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  return (
    <section id="projects" className="py-12 sm:py-16 bg-gray-50 dark:bg-gray-800/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <motion.h2 
            className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-8 text-center bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ backgroundSize: "200% auto" }}
            animate={{
              backgroundPosition: ["0% center", "100% center", "0% center"],
            }}
            transition={{
              backgroundPosition: {
                duration: 5,
                repeat: Infinity,
                ease: "linear"
              }
            }}
          >
            Featured Projects
          </motion.h2>
        </AnimatedSection>
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-5"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {projects.map((project, index) => (
            <ProjectCard key={`${project.title}-${index}`} {...project} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
