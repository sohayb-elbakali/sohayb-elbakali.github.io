'use client'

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
import { motion } from 'framer-motion'

const SkillsSection = () => {
  const skillCategories = [
    {
      title: 'Languages',
      description: 'Core programming languages',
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
      description: 'UI frameworks & styling',
      skills: [
        { name: 'React', icon: SiReact },
        { name: 'Next.js', icon: SiNextdotjs },
        { name: 'Angular', icon: SiAngular },
        { name: 'Tailwind', icon: SiTailwindcss },
        { name: 'SCSS', icon: SiSass }
      ]
    },
    {
      title: 'Backend',
      description: 'Server-side technologies',
      skills: [
        { name: 'Spring Boot', icon: SiSpringboot },
        { name: 'Node.js', icon: SiNodedotjs },
        { name: 'Django', icon: SiDjango },
        { name: 'FastAPI', icon: SiFastapi }
      ]
    },
    {
      title: 'Mobile',
      description: 'Cross-platform development',
      skills: [
        { name: 'React Native', icon: SiReact },
        { name: 'Flutter', icon: SiFlutter },
        { name: 'Kotlin', icon: SiKotlin },
        { name: 'Android', icon: SiAndroid }
      ]
    },
    {
      title: 'Databases',
      description: 'Data storage solutions',
      skills: [
        { name: 'PostgreSQL', icon: SiPostgresql },
        { name: 'MongoDB', icon: SiMongodb },
        { name: 'MySQL', icon: SiMysql },
        { name: 'Firebase', icon: SiFirebase },
        { name: 'Supabase', icon: SiSupabase }
      ]
    },
    {
      title: 'DevOps & Cloud',
      description: 'Infrastructure & deployment',
      skills: [
        { name: 'AWS', icon: SiAmazonaws },
        { name: 'Docker', icon: SiDocker },
        { name: 'Jenkins', icon: SiJenkins },
        { name: 'Git', icon: SiGit },
        { name: 'GitHub Actions', icon: SiGithubactions }
      ]
    },
    {
      title: 'AI & Data',
      description: 'Machine learning tools',
      skills: [
        { name: 'PyTorch', icon: SiPytorch },
        { name: 'TensorFlow', icon: SiTensorflow },
        { name: 'Power BI', icon: SiPowerbi }
      ]
    },
    {
      title: 'Tools',
      description: 'Development workflow',
      skills: [
        { name: 'Jira', icon: SiJira },
        { name: 'Postman', icon: SiPostman },
        { name: 'Figma', icon: SiFigma },
        { name: 'Swagger', icon: SiSwagger }
      ]
    }
  ]

  return (
    <section id="skills" className="py-24 px-6 relative overflow-hidden bg-gray-50 dark:bg-gray-900/50">
      {/* Section Separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Technical Skills
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full mb-4" />
          <p className="text-gray-600 dark:text-gray-400 max-w-lg mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        {/* Skills Grid - Bento Layout */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              className={`group p-5 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl hover:border-gray-200 dark:hover:border-gray-700 hover:shadow-lg transition-all duration-300 ${categoryIndex === 0 || categoryIndex === 4 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: categoryIndex * 0.05 }}
            >
              {/* Category Header */}
              <div className="mb-4">
                <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-0.5">
                  {category.title}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-500">
                  {category.description}
                </p>
              </div>

              {/* Skills List */}
              <div className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-3 py-1.5 group/skill"
                  >
                    <div className="w-8 h-8 rounded-lg bg-gray-50 dark:bg-gray-800 flex items-center justify-center group-hover/skill:bg-gray-100 dark:group-hover/skill:bg-gray-700 transition-colors">
                      <skill.icon className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    </div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary Stats */}
        <motion.div
          className="mt-12 flex flex-wrap items-center justify-center gap-8 md:gap-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          {[
            { value: '5+', label: 'Languages' },
            { value: '8+', label: 'Frameworks' },
            { value: '5+', label: 'Databases' },
            { value: '6+', label: 'DevOps Tools' }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                {stat.value}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-500 uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default SkillsSection
