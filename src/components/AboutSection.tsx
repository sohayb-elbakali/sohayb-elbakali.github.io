'use client'

import { User, Code2, Sparkles, Rocket, Target, Heart } from 'lucide-react'

const AboutSection = () => {
  const highlights = [
    { icon: Rocket, text: 'Full-stack development', color: 'text-blue-600' },
    { icon: Target, text: 'Cloud-native systems', color: 'text-purple-600' },
    { icon: Heart, text: 'Clean architecture', color: 'text-pink-600' }
  ]

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 mb-4">
            <User className="w-7 h-7 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
        </div>

        {/* Highlights */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-gray-800 rounded-full bg-white dark:bg-gray-900"
            >
              <item.icon className={`w-4 h-4 ${item.color}`} />
              <span className="text-sm text-gray-700 dark:text-gray-300">{item.text}</span>
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="space-y-6 text-gray-600 dark:text-gray-400 leading-relaxed">
          <p>
            Software engineering student with solid experience in full-stack development, backend engineering, and cloud-native systems. I design and build scalable applications using modern frameworks such as Spring Boot, Angular, and the MERN stack, with a strong focus on clean architecture, API design, authentication, and database modeling.
          </p>
          
          <p>
            Passionate about DevOps culture, cloud technologies, and AI-enhanced development workflows. I am driven to contribute to innovative, high-impact engineering projects and bring value through problem-solving, technical rigor, and continuous learning.
          </p>
          
          <p>
            With hands-on experience from internships at Marketing Confort and Amendis (Veolia Group), I've contributed to real-world enterprise applications, participated in Agile Scrum teams, and delivered production-ready solutions using microservices architecture, CI/CD pipelines, and modern cloud platforms.
          </p>
        </div>

        {/* Fun fact */}
        <div className="mt-12 p-6 border-2 border-dashed border-blue-200 dark:border-blue-900 rounded-2xl bg-blue-50/50 dark:bg-blue-950/20">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-white mb-1">Fun fact</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                I love turning coffee into code and building things that make a difference.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
