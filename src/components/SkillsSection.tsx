'use client'

import React from 'react'
import AnimatedSection from './AnimatedSection'
import { motion } from 'framer-motion'
import { IconType } from 'react-icons'
import { 
  DiJava, DiJavascript, DiPython, DiPhp,
  DiReact, DiHtml5, DiCss3,
  DiNodejs, DiMongodb, DiMysql, DiPostgresql,
  DiGit, DiGithub, DiAndroid
} from 'react-icons/di'
import {
  SiTypescript, SiTailwindcss, SiBootstrap,
  SiSpring, SiDocker, SiJenkins,
  SiFigma, SiFirebase, SiLaravel, SiExpress,
  SiAngular, SiNextdotjs, SiKotlin, SiJunit5,
  SiSonarqube, SiFastapi, SiSupabase, SiGithubactions,
  SiFlutter, SiRedux, SiPostman, SiSelenium, SiJest,
  SiJira, SiTrello, SiNotion, SiSlack, SiDiscord
} from 'react-icons/si'
import { TbApi } from 'react-icons/tb'
import { FaAws, FaShieldAlt } from 'react-icons/fa'
import { RiGovernmentLine } from 'react-icons/ri'

interface Skill {
  icon: IconType;
  name: string;
  color: string;
}

interface SkillsData {
  languages: Skill[]
  frontend: Skill[]
  mobile: Skill[]
  backend: Skill[]
  cloud: Skill[]
  databases: Skill[]
  design: Skill[]
  testing: Skill[]
  tools: Skill[]
  security: Skill[]
}

const SkillIcon: React.FC<{ skill: Skill; index: number }> = ({ skill, index }) => {
  const [isHovered, setIsHovered] = React.useState(false)
  
  return (
    <motion.div
      className="flex flex-col items-center relative"
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ 
        duration: 0.4, 
        delay: index * 0.05,
        type: "spring",
        stiffness: 200
      }}
      whileHover={{ 
        scale: 1.15,
        y: -5,
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.95 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* Animated glow effect */}
      <motion.div
        className="absolute inset-0 rounded-full blur-xl"
        style={{ backgroundColor: skill.color }}
        initial={{ opacity: 0 }}
        animate={isHovered ? { opacity: 0.3, scale: 1.5 } : { opacity: 0, scale: 1 }}
        transition={{ duration: 0.3 }}
      />
      
      {/* Icon with rotation on hover */}
      <motion.div
        animate={isHovered ? { rotate: [0, -10, 10, -10, 0] } : { rotate: 0 }}
        transition={{ duration: 0.5 }}
      >
        <skill.icon 
          className="w-12 h-12 mb-2 relative z-10" 
          style={{ color: skill.color }}
        />
      </motion.div>
      
      {/* Name with slide-up animation */}
      <motion.span 
        className="text-sm text-gray-600 dark:text-gray-400 font-medium relative z-10"
        animate={isHovered ? { y: -2 } : { y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {skill.name}
      </motion.span>
    </motion.div>
  )
}

export default function SkillsSection() {
  const skills: SkillsData = {
    languages: [
      { icon: DiJava, name: 'Java', color: '#007396' },
      { icon: DiJavascript, name: 'JavaScript', color: '#F7DF1E' },
      { icon: SiTypescript, name: 'TypeScript', color: '#3178C6' },
      { icon: DiPython, name: 'Python', color: '#3776AB' },
      { icon: DiPhp, name: 'PHP', color: '#777BB4' }
    ],
    frontend: [
      { icon: DiReact, name: 'React.js', color: '#61DAFB' },
      { icon: SiNextdotjs, name: 'Next.js', color: '#000000' },
      { icon: SiAngular, name: 'Angular', color: '#DD0031' },
      { icon: SiRedux, name: 'Redux', color: '#764ABC' },
      { icon: DiHtml5, name: 'HTML5', color: '#E34F26' },
      { icon: DiCss3, name: 'CSS3', color: '#1572B6' },
      { icon: SiTailwindcss, name: 'Tailwind', color: '#06B6D4' },
      { icon: SiBootstrap, name: 'Bootstrap', color: '#7952B3' }
    ],
    mobile: [
      { icon: DiAndroid, name: 'Android', color: '#3DDC84' },
      { icon: SiKotlin, name: 'Kotlin', color: '#7F52FF' },
      { icon: DiReact, name: 'React Native', color: '#61DAFB' },
      { icon: SiFlutter, name: 'Flutter', color: '#02569B' }
    ],
    backend: [
      { icon: DiNodejs, name: 'Node.js', color: '#339933' },
      { icon: SiExpress, name: 'Express.js', color: '#000000' },
      { icon: SiSpring, name: 'Spring Boot', color: '#6DB33F' },
      { icon: SiLaravel, name: 'Laravel', color: '#FF2D20' },
      { icon: SiFastapi, name: 'FastAPI', color: '#009688' },
      { icon: TbApi, name: 'REST API', color: '#FF6C37' }
    ],
    cloud: [
      { icon: FaAws, name: 'AWS', color: '#FF9900' },
      { icon: SiDocker, name: 'Docker', color: '#2496ED' },
      { icon: SiJenkins, name: 'Jenkins', color: '#D24939' },
      { icon: SiGithubactions, name: 'GitHub Actions', color: '#2088FF' },
      { icon: SiSonarqube, name: 'SonarQube', color: '#4E9BCD' },
      { icon: DiGit, name: 'Git', color: '#F05032' },
      { icon: DiGithub, name: 'GitHub', color: '#181717' }
    ],
    databases: [
      { icon: DiMongodb, name: 'MongoDB', color: '#47A248' },
      { icon: DiMysql, name: 'MySQL', color: '#4479A1' },
      { icon: DiPostgresql, name: 'PostgreSQL', color: '#4169E1' },
      { icon: SiFirebase, name: 'Firebase', color: '#FFCA28' },
      { icon: SiSupabase, name: 'Supabase', color: '#3ECF8E' }
    ],
    design: [
      { icon: SiFigma, name: 'Figma', color: '#F24E1E' }
    ],
    testing: [
      { icon: SiJunit5, name: 'JUnit', color: '#25A162' },
      { icon: SiPostman, name: 'Postman', color: '#FF6C37' },
      { icon: SiSelenium, name: 'Selenium', color: '#43B02A' },
      { icon: SiJest, name: 'Jest', color: '#C21325' }
    ],
    tools: [
      { icon: SiJira, name: 'Jira', color: '#0052CC' },
      { icon: SiTrello, name: 'Trello', color: '#0079BF' },
      { icon: SiNotion, name: 'Notion', color: '#000000' },
      { icon: SiSlack, name: 'Slack', color: '#4A154B' },
      { icon: SiDiscord, name: 'Discord', color: '#5865F2' }
    ],
    security: [
      { icon: FaShieldAlt, name: 'JWT', color: '#000000' },
      { icon: RiGovernmentLine, name: 'OAuth2', color: '#EB5424' },
      { icon: FaShieldAlt, name: 'Keycloak', color: '#4D4D4D' }
    ]
  }

  return (
    <section id="skills" className="py-12 sm:py-16">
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
            Technical Skills
          </motion.h2>
        </AnimatedSection>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {/* Languages */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ 
              scale: 1.02,
              boxShadow: "0 20px 40px rgba(59, 130, 246, 0.2)"
            }}
            className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md border border-blue-100 dark:border-blue-900/30 transition-all duration-300"
          >
            <motion.h3 
              className="text-lg font-semibold mb-4 text-blue-600 dark:text-blue-400"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Languages
            </motion.h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              {skills.languages.map((skill, idx) => (
                <SkillIcon key={skill.name} skill={skill} index={idx} />
              ))}
            </div>
          </motion.div>

          {/* Frontend */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ 
              scale: 1.02,
              boxShadow: "0 20px 40px rgba(99, 102, 241, 0.2)"
            }}
            className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-indigo-100 dark:border-indigo-900/30 transition-all duration-300"
          >
            <motion.h3 
              className="text-xl font-semibold mb-6 text-indigo-600 dark:text-indigo-400"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Frontend
            </motion.h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
              {skills.frontend.map((skill, idx) => (
                <SkillIcon key={skill.name} skill={skill} index={idx} />
              ))}
            </div>
          </motion.div>

          {/* Mobile */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            whileHover={{ 
              scale: 1.02,
              boxShadow: "0 20px 40px rgba(236, 72, 153, 0.2)"
            }}
            className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-pink-100 dark:border-pink-900/30 transition-all duration-300"
          >
            <motion.h3 
              className="text-xl font-semibold mb-6 text-pink-600 dark:text-pink-400"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35 }}
            >
              Mobile
            </motion.h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
              {skills.mobile.map((skill, idx) => (
                <SkillIcon key={skill.name} skill={skill} index={idx} />
              ))}
            </div>
          </motion.div>

          {/* Backend */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ 
              scale: 1.02,
              boxShadow: "0 20px 40px rgba(34, 197, 94, 0.2)"
            }}
            className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-green-100 dark:border-green-900/30 transition-all duration-300"
          >
            <motion.h3 
              className="text-xl font-semibold mb-6 text-green-600 dark:text-green-400"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              Backend
            </motion.h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
              {skills.backend.map((skill, idx) => (
                <SkillIcon key={skill.name} skill={skill} index={idx} />
              ))}
            </div>
          </motion.div>

          {/* Cloud & DevOps */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
            whileHover={{ 
              scale: 1.02,
              boxShadow: "0 20px 40px rgba(249, 115, 22, 0.2)"
            }}
            className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-orange-100 dark:border-orange-900/30 transition-all duration-300"
          >
            <motion.h3 
              className="text-xl font-semibold mb-6 text-orange-600 dark:text-orange-400"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45 }}
            >
              Cloud & DevOps
            </motion.h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
              {skills.cloud.map((skill, idx) => (
                <SkillIcon key={skill.name} skill={skill} index={idx} />
              ))}
            </div>
          </motion.div>

          {/* Databases */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ 
              scale: 1.02,
              boxShadow: "0 20px 40px rgba(139, 92, 246, 0.2)"
            }}
            className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-purple-100 dark:border-purple-900/30 transition-all duration-300"
          >
            <motion.h3 
              className="text-xl font-semibold mb-6 text-purple-600 dark:text-purple-400"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              Databases
            </motion.h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
              {skills.databases.map((skill, idx) => (
                <SkillIcon key={skill.name} skill={skill} index={idx} />
              ))}
            </div>
          </motion.div>

          {/* Design */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.35 }}
            whileHover={{ 
              scale: 1.02,
              boxShadow: "0 20px 40px rgba(239, 68, 68, 0.2)"
            }}
            className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-red-100 dark:border-red-900/30 transition-all duration-300"
          >
            <motion.h3 
              className="text-xl font-semibold mb-6 text-red-600 dark:text-red-400"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.55 }}
            >
              Design
            </motion.h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
              {skills.design.map((skill, idx) => (
                <SkillIcon key={skill.name} skill={skill} index={idx} />
              ))}
            </div>
          </motion.div>

          {/* Testing */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ 
              scale: 1.02,
              boxShadow: "0 20px 40px rgba(16, 185, 129, 0.2)"
            }}
            className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-emerald-100 dark:border-emerald-900/30 transition-all duration-300"
          >
            <motion.h3 
              className="text-xl font-semibold mb-6 text-emerald-600 dark:text-emerald-400"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              Testing
            </motion.h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
              {skills.testing.map((skill, idx) => (
                <SkillIcon key={skill.name} skill={skill} index={idx} />
              ))}
            </div>
          </motion.div>

          {/* Project & Collaboration Tools */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.45 }}
            whileHover={{ 
              scale: 1.02,
              boxShadow: "0 20px 40px rgba(59, 130, 246, 0.2)"
            }}
            className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-cyan-100 dark:border-cyan-900/30 transition-all duration-300"
          >
            <motion.h3 
              className="text-xl font-semibold mb-6 text-cyan-600 dark:text-cyan-400"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.65 }}
            >
              Project & Collaboration
            </motion.h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
              {skills.tools.map((skill, idx) => (
                <SkillIcon key={skill.name} skill={skill} index={idx} />
              ))}
            </div>
          </motion.div>

          {/* Security */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            whileHover={{ 
              scale: 1.02,
              boxShadow: "0 20px 40px rgba(220, 38, 38, 0.2)"
            }}
            className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-rose-100 dark:border-rose-900/30 transition-all duration-300"
          >
            <motion.h3 
              className="text-xl font-semibold mb-6 text-rose-600 dark:text-rose-400"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
            >
              Security
            </motion.h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
              {skills.security.map((skill, idx) => (
                <SkillIcon key={skill.name} skill={skill} index={idx} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
