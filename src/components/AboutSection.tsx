'use client'

import { motion } from 'framer-motion'
import { Code2, Cloud, Smartphone, Brain, Crown, Building2, Bot, Rocket, Sparkles } from 'lucide-react'
import { FaChess } from 'react-icons/fa'
import { tones, type Tone } from './theme'

export default function AboutSection() {
  const services: { icon: typeof Code2; title: string; description: string; tone: Tone }[] = [
    {
      icon: Code2,
      title: 'Full-Stack Development',
      description: 'Building end-to-end web applications with React, Next.js, Spring Boot, and Node.js',
      tone: 'blue',
    },
    {
      icon: Cloud,
      title: 'Cloud & DevOps',
      description: 'Deploying scalable systems with AWS, Docker, and CI/CD pipelines',
      tone: 'sky',
    },
    {
      icon: Smartphone,
      title: 'Mobile Development',
      description: 'Creating cross-platform apps with React Native and Flutter',
      tone: 'teal',
    },
    {
      icon: Brain,
      title: 'AI & Machine Learning',
      description: 'Integrating intelligent features with FastAPI, vector embeddings, and ML models',
      tone: 'cyan',
    },
  ]

  const interests: { title: string; icon: React.ComponentType<{ className?: string }>; description: string; tone: Tone; badge?: string }[] = [
    {
      title: 'FinTech & Enterprise Software',
      icon: Building2,
      description: 'Passionate about building scalable financial systems, payroll platforms, and business applications that solve real-world operational challenges.',
      tone: 'navy',
    },
    {
      title: 'AI & Workflow Automation',
      icon: Bot,
      description: 'Exploring AI-powered automation using LLMs, n8n, MCP, and modern agentic workflows to streamline business processes.',
      tone: 'cyan',
    },
    {
      title: 'Entrepreneurship',
      icon: Rocket,
      description: 'Building products from idea to deployment, with a strong interest in SaaS, startups, and solving practical problems through technology.',
      tone: 'sky',
    },
    {
      title: 'Chess & Strategic Thinking',
      icon: FaChess,
      description: 'Founder of the ESI Chess Club. Enjoy applying analytical thinking, long-term planning, and problem-solving both in chess and software engineering.',
      tone: 'brand',
      badge: 'Founder',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants} className="mb-6">
        <h2 className="text-2xl lg:text-3xl font-extrabold text-brand-900 tracking-tight">About <span className="text-brand-600">Me</span></h2>
        <div className="section-underline" />
      </motion.div>

      <motion.div variants={itemVariants} className="mb-8 space-y-3 text-[15px] text-slate-600 leading-relaxed max-w-3xl">
        <p>
          I&apos;m a <span className="text-brand-900 font-semibold">Software Engineer</span> and <span className="text-brand-900 font-semibold">AI engineering enthusiast</span>, graduated from the School of Information Sciences (ESI) in Rabat, specializing in Information Systems and Digital Transformation.
        </p>
        <p>
          With professional experience at <span className="text-brand-600 font-semibold">BlueTalent Consulting</span>, <span className="text-brand-600 font-semibold">Veolia</span>, and <span className="text-brand-600 font-semibold">Marketing Confort</span>, plus freelance projects, I&apos;ve built enterprise-grade applications, from microservices architectures to AI-powered platforms. Lately I&apos;m going deeper into <span className="text-brand-900 font-semibold">AI engineering</span>, building LLM-powered features and agentic automation workflows that solve real business problems.
        </p>
      </motion.div>

      <motion.div variants={itemVariants} className="mb-8">
        <h3 className="text-lg font-bold text-brand-900 mb-4">What I&apos;m Doing</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className="card card-interactive flex gap-4 p-4"
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${tones[service.tone]}`}>
                <service.icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h4 className="text-sm font-bold text-brand-900 mb-1">{service.title}</h4>
                <p className="text-[13px] text-slate-500 leading-relaxed">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="mb-8">
        <h3 className="text-lg font-bold text-brand-900 mb-4">Interests &amp; Passion</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {interests.map((interest) => (
            <motion.div
              key={interest.title}
              variants={itemVariants}
              className="card card-interactive flex gap-4 p-4"
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${tones[interest.tone]}`}>
                <interest.icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h4 className="text-sm font-bold text-brand-900">{interest.title}</h4>
                  {interest.badge && (
                    <span className="px-1.5 py-0.5 bg-brand-50 ring-1 ring-inset ring-brand-200 text-brand-700 text-[10px] font-bold uppercase rounded-md flex items-center gap-1 flex-shrink-0">
                      <Crown className="w-3 h-3" />
                      {interest.badge}
                    </span>
                  )}
                </div>
                <p className="text-[13px] text-slate-500 leading-relaxed">{interest.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 p-4 rounded-2xl bg-brand-50 border border-brand-100"
      >
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="w-8 h-8 rounded-lg bg-brand-800 text-white flex items-center justify-center shadow-sm">
            <Sparkles className="w-4 h-4" />
          </span>
          <p className="text-[11px] font-bold text-brand-700 uppercase tracking-wider">
            Currently Working On
          </p>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed">
          <span className="text-brand-900 font-semibold">TalentBrains</span>, an AI-powered talent matching platform using vector embeddings and machine learning for intelligent recruitment.
        </p>
      </motion.div>
    </motion.div>
  )
}
