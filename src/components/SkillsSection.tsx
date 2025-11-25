'use client'

import {
  Code2,
  Palette,
  Zap,
  Smartphone,
  Database,
  Cloud,
  Wrench,
  Brain,
  Share2,
  Binary,
  Workflow
} from 'lucide-react'
import {
  SiJavascript, SiTypescript, SiPython, SiPhp,
  SiReact, SiNextdotjs, SiAngular, SiTailwindcss, SiSass,
  SiSpringboot, SiNodedotjs, SiDjango, SiFastapi,
  SiAndroid, SiKotlin, SiFlutter,
  SiMongodb, SiMysql, SiPostgresql, SiFirebase, SiSupabase,
  SiAmazonaws, SiDocker, SiJenkins, SiGit, SiGithubactions, SiSonarqube,
  SiPytorch, SiTensorflow, SiPowerbi,
  SiJira, SiPostman, SiFigma, SiSwagger
} from 'react-icons/si'
import { FaJava } from 'react-icons/fa'

const SkillsSection = () => {
  const skillCategories = [
    {
      title: 'Languages',
      icon: Code2,
      color: 'blue',
      bgColor: 'bg-blue-50 dark:bg-blue-950/20',
      borderColor: 'border-blue-200 dark:border-blue-900',
      iconColor: 'text-blue-600 dark:text-blue-400',
      skills: [
        { name: 'Java', icon: FaJava },
        { name: 'JavaScript', icon: SiJavascript },
        { name: 'TypeScript', icon: SiTypescript },
        { name: 'Python', icon: SiPython },
        { name: 'PHP', icon: SiPhp }
      ]
    },
    {
      title: 'Frontend',
      icon: Palette,
      color: 'sky',
      bgColor: 'bg-sky-50 dark:bg-sky-950/20',
      borderColor: 'border-sky-200 dark:border-sky-900',
      iconColor: 'text-sky-600 dark:text-sky-400',
      skills: [
        { name: 'React', icon: SiReact },
        { name: 'Next.js', icon: SiNextdotjs },
        { name: 'Angular', icon: SiAngular },
        { name: 'Tailwind CSS', icon: SiTailwindcss },
        { name: 'SCSS', icon: SiSass }
      ]
    },
    {
      title: 'Backend',
      icon: Zap,
      color: 'green',
      bgColor: 'bg-green-50 dark:bg-green-950/20',
      borderColor: 'border-green-200 dark:border-green-900',
      iconColor: 'text-green-600 dark:text-green-400',
      skills: [
        { name: 'Spring Boot', icon: SiSpringboot },
        { name: 'Node.js', icon: SiNodedotjs },
        { name: 'Django', icon: SiDjango },
        { name: 'Microservices', icon: Share2 },
        { name: 'FastAPI', icon: SiFastapi }
      ]
    },
    {
      title: 'Mobile',
      icon: Smartphone,
      color: 'orange',
      bgColor: 'bg-orange-50 dark:bg-orange-950/20',
      borderColor: 'border-orange-200 dark:border-orange-900',
      iconColor: 'text-orange-600 dark:text-orange-400',
      skills: [
        { name: 'React Native', icon: SiReact },
        { name: 'Android', icon: SiAndroid },
        { name: 'Kotlin', icon: SiKotlin },
        { name: 'Flutter', icon: SiFlutter }
      ]
    },
    {
      title: 'Databases',
      icon: Database,
      color: 'indigo',
      bgColor: 'bg-indigo-50 dark:bg-indigo-950/20',
      borderColor: 'border-indigo-200 dark:border-indigo-900',
      iconColor: 'text-indigo-600 dark:text-indigo-400',
      skills: [
        { name: 'MongoDB', icon: SiMongodb },
        { name: 'MySQL', icon: SiMysql },
        { name: 'PostgreSQL', icon: SiPostgresql },
        { name: 'Firebase', icon: SiFirebase },
        { name: 'Supabase', icon: SiSupabase }
      ]
    },
    {
      title: 'DevOps & Cloud',
      icon: Cloud,
      color: 'cyan',
      bgColor: 'bg-cyan-50 dark:bg-cyan-950/20',
      borderColor: 'border-cyan-200 dark:border-cyan-900',
      iconColor: 'text-cyan-600 dark:text-cyan-400',
      skills: [
        { name: 'AWS', icon: SiAmazonaws },
        { name: 'Docker', icon: SiDocker },
        { name: 'Jenkins', icon: SiJenkins },
        { name: 'Git', icon: SiGit },
        { name: 'GitHub Actions', icon: SiGithubactions },
        { name: 'SonarQube', icon: SiSonarqube }
      ]
    },
    {
      title: 'AI & Data',
      icon: Brain,
      color: 'pink',
      bgColor: 'bg-pink-50 dark:bg-pink-950/20',
      borderColor: 'border-pink-200 dark:border-pink-900',
      iconColor: 'text-pink-600 dark:text-pink-400',
      skills: [
        { name: 'Vector Embeddings', icon: Binary },
        { name: 'Python AI Stack', icon: SiPython },
        { name: 'PyTorch', icon: SiPytorch },
        { name: 'TensorFlow', icon: SiTensorflow },
        { name: 'ETL Pipelines', icon: Workflow },
        { name: 'Power BI', icon: SiPowerbi }
      ]
    },
    {
      title: 'Tools',
      icon: Wrench,
      color: 'teal',
      bgColor: 'bg-teal-50 dark:bg-teal-950/20',
      borderColor: 'border-teal-200 dark:border-teal-900',
      iconColor: 'text-teal-600 dark:text-teal-400',
      skills: [
        { name: 'Jira', icon: SiJira },
        { name: 'Postman', icon: SiPostman },
        { name: 'Figma', icon: SiFigma },
        { name: 'Swagger/OpenAPI', icon: SiSwagger }
      ]
    }
  ]

  return (
    <section id="skills" className="py-20 px-4 bg-gradient-to-b from-white via-gray-50 to-white dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 relative">
      {/* Section Separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />

      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 mb-4 shadow-lg shadow-blue-500/30">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Technical Skills
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">Technologies and tools I work with</p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => {
            const Icon = category.icon
            return (
              <div
                key={category.title}
                className={`group relative overflow-hidden rounded-2xl border ${category.borderColor} ${category.bgColor} hover:shadow-xl transition-all duration-300`}
              >
                {/* Decorative elements */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-white dark:bg-gray-800 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500" />
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white dark:bg-gray-800 rounded-full opacity-30 group-hover:scale-150 transition-transform duration-500" />

                <div className="relative p-6">
                  {/* Icon Header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-10 h-10 rounded-lg ${category.bgColor} border ${category.borderColor} flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                      <Icon className={`w-5 h-5 ${category.iconColor}`} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      {category.title}
                    </h3>
                  </div>

                  {/* Skills Chips */}
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="flex items-center gap-2 px-3 py-2 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-lg border border-gray-100 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-sm transition-all duration-200 group/skill"
                      >
                        <skill.icon className={`w-4 h-4 ${category.iconColor} group-hover/skill:scale-110 transition-transform`} />
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          {skill.name}
                        </span>
                      </div>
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

export default SkillsSection
