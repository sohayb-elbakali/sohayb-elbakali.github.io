'use client'

import {
  Code2,
  Palette,
  Zap,
  Smartphone,
  Database,
  Cloud,
  FlaskConical,
  Wrench,
  Coffee,
  Brain
} from 'lucide-react'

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
        { name: 'Java', level: 90 },
        { name: 'JavaScript', level: 85 },
        { name: 'TypeScript', level: 85 },
        { name: 'Python', level: 75 },
        { name: 'PHP', level: 70 }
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
        { name: 'React', level: 90 },
        { name: 'Next.js', level: 85 },
        { name: 'Angular', level: 80 },
        { name: 'Tailwind CSS', level: 90 },
        { name: 'SCSS', level: 85 }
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
        { name: 'Spring Boot', level: 90 },
        { name: 'Node.js', level: 85 },
        { name: 'Django', level: 75 },
        { name: 'Microservices', level: 80 },
        { name: 'FastAPI', level: 75 }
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
        { name: 'React Native', level: 85 },
        { name: 'Android', level: 80 },
        { name: 'Kotlin', level: 75 },
        { name: 'Flutter', level: 70 }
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
        { name: 'MongoDB', level: 85 },
        { name: 'MySQL', level: 85 },
        { name: 'PostgreSQL', level: 80 },
        { name: 'Firebase', level: 80 },
        { name: 'Supabase', level: 75 }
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
        { name: 'AWS', level: 80 },
        { name: 'Docker', level: 85 },
        { name: 'Jenkins', level: 80 },
        { name: 'Git', level: 90 },
        { name: 'GitHub Actions', level: 75 },
        { name: 'SonarQube', level: 70 }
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
        { name: 'Vector Embeddings', level: 80 },
        { name: 'Python AI Stack', level: 85 },
        { name: 'PyTorch', level: 75 },
        { name: 'TensorFlow', level: 70 },
        { name: 'ETL Pipelines', level: 75 },
        { name: 'Power BI', level: 70 }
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
        { name: 'Jira', level: 85 },
        { name: 'Postman', level: 90 },
        { name: 'Figma', level: 75 },
        { name: 'Swagger/OpenAPI', level: 80 }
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
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 mb-4 shadow-lg shadow-orange-500/30">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Technical Skills
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">Technologies and tools I work with</p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
          {skillCategories.map((category) => {
            const Icon = category.icon
            return (
              <div
                key={category.title}
                className={`group relative overflow-hidden rounded-2xl border-2 ${category.borderColor} ${category.bgColor} hover:shadow-2xl transition-all duration-300`}
              >
                {/* Decorative elements */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-white dark:bg-gray-800 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500" />
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white dark:bg-gray-800 rounded-full opacity-30 group-hover:scale-150 transition-transform duration-500" />

                <div className="relative p-6">
                  {/* Icon Header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-12 h-12 rounded-xl ${category.bgColor} border-2 ${category.borderColor} flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                      <Icon className={`w-6 h-6 ${category.iconColor}`} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      {category.title}
                    </h3>
                  </div>

                  {/* Skills with progress bars */}
                  <div className="space-y-3">
                    {category.skills.map((skill, index) => (
                      <div key={skill.name} className="group/skill">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            {skill.name}
                          </span>
                          <span className={`text-xs font-semibold ${category.iconColor}`}>
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                          <div
                            className={`h-full bg-gradient-to-r ${category.color === 'blue' ? 'from-blue-400 to-blue-600' :
                              category.color === 'sky' ? 'from-sky-400 to-sky-600' :
                                category.color === 'green' ? 'from-green-400 to-green-600' :
                                  category.color === 'orange' ? 'from-orange-400 to-orange-600' :
                                    category.color === 'indigo' ? 'from-indigo-400 to-indigo-600' :
                                      category.color === 'cyan' ? 'from-cyan-400 to-cyan-600' :
                                        category.color === 'pink' ? 'from-pink-400 to-pink-600' :
                                          'from-teal-400 to-teal-600'
                              } rounded-full transition-all duration-1000 ease-out group-hover/skill:shadow-lg`}
                            style={{
                              width: `${skill.level}%`,
                              animation: `growWidth 1s ease-out ${index * 0.1}s both`
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom accent */}
                <div className={`h-1 bg-gradient-to-r ${category.color === 'blue' ? 'from-blue-400 to-blue-600' :
                  category.color === 'sky' ? 'from-sky-400 to-sky-600' :
                    category.color === 'green' ? 'from-green-400 to-green-600' :
                      category.color === 'orange' ? 'from-orange-400 to-orange-600' :
                        category.color === 'indigo' ? 'from-indigo-400 to-indigo-600' :
                          category.color === 'cyan' ? 'from-cyan-400 to-cyan-600' :
                            category.color === 'pink' ? 'from-pink-400 to-pink-600' :
                              'from-teal-400 to-teal-600'
                  }`} />
              </div>
            )
          })}
        </div>
      </div>

      <style jsx>{`
        @keyframes growWidth {
          from {
            width: 0%;
          }
        }
      `}</style>
    </section>
  )
}

export default SkillsSection
