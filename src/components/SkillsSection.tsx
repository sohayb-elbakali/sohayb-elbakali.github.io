'use client'

import { motion } from 'framer-motion'

const SkillsSection = () => {
  const skillGroups = [
    {
      category: 'Languages',
      color: 'bg-blue-500',
      lightBg: 'bg-blue-50 dark:bg-blue-950/20',
      skills: ['Java', 'JavaScript', 'TypeScript', 'Python', 'PHP']
    },
    {
      category: 'Frontend',
      color: 'bg-cyan-500',
      lightBg: 'bg-cyan-50 dark:bg-cyan-950/20',
      skills: ['React', 'Next.js', 'Angular', 'Tailwind CSS', 'SCSS']
    },
    {
      category: 'Backend',
      color: 'bg-emerald-500',
      lightBg: 'bg-emerald-50 dark:bg-emerald-950/20',
      skills: ['Spring Boot', 'Node.js', 'Django', 'FastAPI', 'Express']
    },
    {
      category: 'Mobile',
      color: 'bg-violet-500',
      lightBg: 'bg-violet-50 dark:bg-violet-950/20',
      skills: ['React Native', 'Flutter', 'Kotlin', 'Expo']
    },
    {
      category: 'Databases',
      color: 'bg-orange-500',
      lightBg: 'bg-orange-50 dark:bg-orange-950/20',
      skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'Firebase', 'Supabase']
    },
    {
      category: 'DevOps & Cloud',
      color: 'bg-rose-500',
      lightBg: 'bg-rose-50 dark:bg-rose-950/20',
      skills: ['AWS', 'Docker', 'Jenkins', 'GitHub Actions', 'Kubernetes']
    }
  ]

  return (
    <section id="skills" className="py-16 sm:py-24 px-4 sm:px-6 relative overflow-hidden bg-gray-50 dark:bg-gray-900/50">
      {/* Section Separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Skills & Technologies
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full mb-4" />
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-lg mx-auto">
            Technologies I work with every day
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              className={`p-5 sm:p-6 rounded-2xl ${group.lightBg} border border-gray-100 dark:border-gray-800`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: groupIndex * 0.08 }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-2.5 mb-4">
                <div className={`w-2.5 h-2.5 rounded-full ${group.color}`} />
                <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wide">
                  {group.category}
                </h3>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 rounded-lg shadow-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SkillsSection
