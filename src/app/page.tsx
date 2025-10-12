'use client'

import React from 'react'
import Navigation from '@/components/Navigation'
import AnimatedSection from '@/components/AnimatedSection'
import Image from 'next/image'
import { IconType } from 'react-icons'
import { motion } from 'framer-motion'
import { 
  DiJava, DiJavascript, DiPython, DiPhp,
  DiReact, DiHtml5, DiCss3,
  DiNodejs, DiMongodb, DiMysql, DiPostgresql,
  DiGit, DiGithub, DiAndroid
} from 'react-icons/di'
import {
  SiTypescript, SiTailwindcss, SiBootstrap,
  SiSpring, SiAmazon, SiDocker, SiJenkins,
  SiFigma, SiFirebase, SiLaravel, SiExpress,
  SiAngular
} from 'react-icons/si'

interface Skill {
  icon: IconType;
  name: string;
  color: string;
}

interface SkillsSection {
  languages: Skill[];
  frontend: Skill[];
  backend: Skill[];
  other: Skill[];
}

const SkillIcon: React.FC<{ skill: Skill }> = ({ skill }) => (
  <motion.div
    className="flex flex-col items-center"
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.95 }}
  >
    <skill.icon 
      className="w-12 h-12 mb-2" 
      style={{ color: skill.color }}
    />
    <span className="text-sm text-gray-600 dark:text-gray-400">{skill.name}</span>
  </motion.div>
)

const ProjectCard: React.FC<{ 
  title: string;
  description: string;
  technologies: string[];
}> = ({ title, description, technologies }) => (
  <motion.div
    className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden"
    whileHover={{ scale: 1.02 }}
    transition={{ duration: 0.2 }}
  >
    <div className="p-6">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-300 mb-4">{description}</p>
      <div className="flex flex-wrap gap-2">
        {technologies.map((tech) => (
          <span key={tech} className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm">
            {tech}
          </span>
        ))}
      </div>
    </div>
  </motion.div>
)

export default function Home() {
  const skills: SkillsSection = {
    languages: [
      { icon: DiJava, name: 'Java', color: '#007396' },
      { icon: DiJavascript, name: 'JavaScript', color: '#F7DF1E' },
      { icon: SiTypescript, name: 'TypeScript', color: '#3178C6' },
      { icon: DiPython, name: 'Python', color: '#3776AB' },
      { icon: DiPhp, name: 'PHP', color: '#777BB4' }
    ],
    frontend: [
      { icon: DiReact, name: 'React.js', color: '#61DAFB' },
      { icon: SiAngular, name: 'Angular', color: '#DD0031' },
      { icon: DiHtml5, name: 'HTML5', color: '#E34F26' },
      { icon: DiCss3, name: 'CSS3', color: '#1572B6' },
      { icon: SiTailwindcss, name: 'Tailwind', color: '#06B6D4' },
      { icon: SiBootstrap, name: 'Bootstrap', color: '#7952B3' }
    ],
    backend: [
      { icon: DiNodejs, name: 'Node.js', color: '#339933' },
      { icon: SiExpress, name: 'Express', color: '#000000' },
      { icon: SiSpring, name: 'Spring Boot', color: '#6DB33F' },
      { icon: SiLaravel, name: 'Laravel', color: '#FF2D20' },
      { icon: SiAmazon, name: 'AWS', color: '#FF9900' },
      { icon: SiDocker, name: 'Docker', color: '#2496ED' },
      { icon: SiJenkins, name: 'Jenkins', color: '#D24939' }
    ],
    other: [
      { icon: DiAndroid, name: 'Android', color: '#3DDC84' },
      { icon: DiReact, name: 'React Native', color: '#61DAFB' },
      { icon: SiFigma, name: 'Figma', color: '#F24E1E' },
      { icon: DiMongodb, name: 'MongoDB', color: '#47A248' },
      { icon: DiMysql, name: 'MySQL', color: '#4479A1' },
      { icon: DiPostgresql, name: 'PostgreSQL', color: '#4169E1' },
      { icon: SiFirebase, name: 'Firebase', color: '#FFCA28' },
      { icon: DiGit, name: 'Git', color: '#F05032' },
      { icon: DiGithub, name: 'GitHub', color: '#181717' }
    ]
  }

  const projects = [
    {
      title: "Driving License Community App",
      description: "Mobile app developed with Kotlin and React Native, featuring real-time chat between driving instructors and learners. Integrated Firebase for authentication and cloud storage.",
      technologies: ["Kotlin", "React Native", "Node.js", "Firebase"]
    },
    {
      title: "DevOps CI/CD Pipeline",
      description: "Built end-to-end Jenkins pipeline with Git integration, JUnit testing, SonarQube analysis, and Nexus artifact storage. Reduced deployment time by 70% through automation.",
      technologies: ["Jenkins", "Docker", "AWS EC2", "SonarQube"]
    },
    {
      title: "FutureMoms Health App",
      description: "Designed and implemented a health app for expecting mothers with complete wireframes and prototypes using Figma. Conducted user research to optimize workflows.",
      technologies: ["Figma", "React.js", "UI/UX"]
    },
    {
      title: "AI-Enhanced SaaS Platform",
      description: "Full-stack application with React.js frontend and Node.js/Express backend. Integrated OpenAI API for content generation and Stripe for subscription billing.",
      technologies: ["React.js", "Node.js", "OpenAI API", "Stripe"]
    },
    {
      title: "Hospital Management System",
      description: "Desktop application developed using Java Swing with MVC architecture for efficient hospital management and patient tracking.",
      technologies: ["Java", "Swing", "MVC"]
    },
    {
      title: "Complaint Management System",
      description: "Developed during internship at Amendis (Veolia Group), featuring PHP/MySQL backend with Bootstrap UI and role-based access control.",
      technologies: ["PHP", "MySQL", "Bootstrap"]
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

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-16">
        <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative w-40 h-40 mx-auto mb-8 rounded-full overflow-hidden"
          >
            <Image
              src="/profile-placeholder.jpg"
              alt="Sohayb El Bakali"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <h1 className="text-4xl sm:text-6xl font-bold mb-4">
              Hi, I'm <span className="text-blue-600 dark:text-blue-400">Sohayb El Bakali</span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 mb-4">
              Software Engineering Student | Full-Stack Developer
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              AWS Certified | DevOps Enthusiast | UI/UX Designer
            </p>
            <div className="flex justify-center gap-4 mb-8">
              <motion.a 
                href="mailto:sohaybelbakali@gmail.com" 
                className="text-gray-600 dark:text-gray-300 hover:text-blue-600"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                📧 Email
              </motion.a>
              <motion.a 
                href="tel:+212638742555" 
                className="text-gray-600 dark:text-gray-300 hover:text-blue-600"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                📱 +212 638 742 555
              </motion.a>
              <motion.a 
                href="https://linkedin.com/in/sohayb-el-bakali" 
                className="text-gray-600 dark:text-gray-300 hover:text-blue-600"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                💼 LinkedIn
              </motion.a>
            </div>
            <motion.a
              href="#contact"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get in Touch
            </motion.a>
          </motion.div>
        </AnimatedSection>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-12 text-center">Technical Skills</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg"
            >
              <h3 className="text-xl font-semibold mb-6">Languages</h3>
              <div className="grid grid-cols-3 gap-6">
                {skills.languages.map((skill) => (
                  <motion.div key={skill.name} variants={item}>
                    <SkillIcon skill={skill} />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg"
            >
              <h3 className="text-xl font-semibold mb-6">Frontend</h3>
              <div className="grid grid-cols-3 gap-6">
                {skills.frontend.map((skill) => (
                  <motion.div key={skill.name} variants={item}>
                    <SkillIcon skill={skill} />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg"
            >
              <h3 className="text-xl font-semibold mb-6">Backend & Cloud</h3>
              <div className="grid grid-cols-3 gap-6">
                {skills.backend.map((skill) => (
                  <motion.div key={skill.name} variants={item}>
                    <SkillIcon skill={skill} />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg"
            >
              <h3 className="text-xl font-semibold mb-6">Tools & More</h3>
              <div className="grid grid-cols-3 gap-6">
                {skills.other.map((skill) => (
                  <motion.div key={skill.name} variants={item}>
                    <SkillIcon skill={skill} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-12 text-center">Featured Projects</h2>
          </AnimatedSection>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            variants={container}
            initial="hidden"
            animate="show"
          >
            {projects.map((project) => (
              <motion.div key={project.title} variants={item}>
                <ProjectCard {...project} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20">
        <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">Education</h2>
          <motion.div 
            className="space-y-8"
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.div 
              variants={item}
              className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <h3 className="text-xl font-semibold">School of Information Sciences (ESI)</h3>
              <p className="text-gray-600 dark:text-gray-300">Engineering Degree in Information Systems and Digital Transformation</p>
              <p className="text-gray-500">2023 – Present | Rabat, Morocco</p>
            </motion.div>
            <motion.div 
              variants={item}
              className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <h3 className="text-xl font-semibold">Moulay Alhassan Center</h3>
              <p className="text-gray-600 dark:text-gray-300">Preparatory Classes for Engineering Schools (CPGE)</p>
              <p className="text-gray-500">2021 – 2023 | Tangier, Morocco</p>
            </motion.div>
          </motion.div>
        </AnimatedSection>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-800">
        <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">Get in Touch</h2>
          <div className="max-w-xl mx-auto">
            <motion.form 
              className="space-y-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Name
                </label>
                <motion.input
                  whileFocus={{ scale: 1.01 }}
                  type="text"
                  id="name"
                  className="w-full px-4 py-2 rounded-md border dark:bg-gray-800 dark:border-gray-700"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email
                </label>
                <motion.input
                  whileFocus={{ scale: 1.01 }}
                  type="email"
                  id="email"
                  className="w-full px-4 py-2 rounded-md border dark:bg-gray-800 dark:border-gray-700"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <motion.textarea
                  whileFocus={{ scale: 1.01 }}
                  id="message"
                  rows={4}
                  className="w-full px-4 py-2 rounded-md border dark:bg-gray-800 dark:border-gray-700"
                ></motion.textarea>
              </div>
              <motion.button
                type="submit"
                className="w-full bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Send Message
              </motion.button>
            </motion.form>
          </div>
        </AnimatedSection>
      </section>
    </main>
  )
} 
 