'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import AnimatedSection from './AnimatedSection'

const AboutSection = () => {
  return (
    <section id="about" className="py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="flex flex-col items-center gap-6">
            {/* Profile Picture */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.7,
                type: "spring",
                stiffness: 200,
                damping: 15
              }}
              className="relative w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full overflow-hidden cursor-pointer"
              whileHover={{
                scale: 1.05,
                rotateY: 5,
                rotateX: 5,
                z: 30,
                transition: { duration: 0.3 }
              }}
            >
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{
                  background: "linear-gradient(135deg, #3b82f6, #8b5cf6, #06b6d4, #3b82f6)",
                  backgroundSize: "300% 300%",
                }}
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
              <div className="absolute inset-1 rounded-full overflow-hidden bg-white dark:bg-gray-900">
                <Image
                  src="/profile-placeholder.png"
                  alt="Sohayb El Bakali"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>

            <motion.div 
              className="w-full max-w-4xl"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <motion.h2 
                className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 text-center bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                About Me
              </motion.h2>
              <motion.p 
                className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-3 leading-relaxed text-center px-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                I'm a passionate Software Engineering student and Full-Stack Developer with expertise in modern web technologies. With a strong foundation in both frontend and backend development, I create efficient, scalable, and user-friendly applications.
              </motion.p>
              <motion.p 
                className="text-sm sm:text-base text-gray-600 dark:text-gray-300 px-4 mb-3 leading-relaxed text-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                My journey in technology began with a curiosity about how things work, and evolved into a passion for building digital solutions that make a difference. I enjoy tackling complex problems and turning ideas into reality.
              </motion.p>
              <motion.p 
                className="text-sm sm:text-base text-gray-600 dark:text-gray-300 px-4 text-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                Beyond coding, I'm AWS Certified, have a strong interest in DevOps practices, and enjoy creating beautiful user experiences through thoughtful UI/UX design.
              </motion.p>
            </motion.div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

export default AboutSection
