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
    <section id="skills" className="py-20 px-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gray-50/50 dark:bg-gray-950 -z-20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-100/20 via-transparent to-transparent dark:from-blue-900/10 dark:via-transparent dark:to-transparent -z-10" />

      {/* Section Separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />

      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-20 relative">
          <div className="inline-flex items-center justify-center mb-6 relative z-10 group">
            {/* Decorative Background for Icon */}
            <div className="absolute inset-0 bg-blue-100 dark:bg-blue-900/30 blur-2xl rounded-full opacity-60 group-hover:scale-125 transition-transform duration-500" />
            <div className="relative w-20 h-20 bg-white dark:bg-gray-800 rounded-3xl flex items-center justify-center shadow-xl border border-gray-100 dark:border-gray-700 transform group-hover:rotate-6 transition-transform duration-300">
              <Zap className="w-10 h-10 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 dark:from-blue-300 dark:via-cyan-300 dark:to-blue-300 mb-6 tracking-tight">
            Technical Skills
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-medium">
            Technologies and tools I work with
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => {
            const Icon = category.icon
            return (
              <div
                key={category.title}
                className="group relative h-full"
              >
                <div className={`
                    relative h-full bg-white/60 dark:bg-gray-900/40 backdrop-blur-xl border border-white/60 dark:border-gray-700/50 rounded-[2rem] 
                    shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)]
                    hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.15)] dark:hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.1)]
                    overflow-hidden transition-all duration-300 hover:-translate-y-1
                `}>
                  {/* Top Accent Line */}
                  <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${category.color === 'blue' ? 'from-blue-500 to-cyan-500' :
                      category.color === 'sky' ? 'from-sky-500 to-blue-500' :
                        category.color === 'green' ? 'from-emerald-500 to-green-500' :
                          category.color === 'orange' ? 'from-orange-500 to-yellow-500' :
                            category.color === 'indigo' ? 'from-indigo-500 to-purple-500' :
                              category.color === 'cyan' ? 'from-cyan-500 to-teal-500' :
                                category.color === 'pink' ? 'from-pink-500 to-rose-500' :
                                  'from-teal-500 to-emerald-500'
                    }`} />

                  <div className="relative p-8 h-full flex flex-col">
                    {/* Icon Header */}
                    <div className="flex items-center gap-5 mb-8">
                      <div className={`
                        w-14 h-14 rounded-2xl flex items-center justify-center 
                        bg-white dark:bg-gray-800 shadow-lg border border-gray-100 dark:border-gray-700
                        group-hover:scale-110 group-hover:rotate-3 transition-all duration-300
                      `}>
                        <Icon className={`w-7 h-7 ${category.iconColor}`} />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {category.title}
                      </h3>
                    </div>

                    {/* Skills Chips */}
                    <div className="flex flex-wrap gap-2.5">
                      {category.skills.map((skill) => (
                        <div
                          key={skill.name}
                          className="flex items-center gap-2 px-3.5 py-2 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-md transition-all duration-200 group/skill cursor-default"
                        >
                          <skill.icon className={`w-4 h-4 ${category.iconColor} group-hover/skill:scale-110 transition-transform`} />
                          <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                            {skill.name}
                          </span>
                        </div>
                      ))}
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

export default SkillsSection
