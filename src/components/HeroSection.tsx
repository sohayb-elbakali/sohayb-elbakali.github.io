'use client'

import React from 'react'
import { motion } from 'framer-motion'
import AnimatedSection from './AnimatedSection'

const HeroSection = () => {
  const [currentTitleIndex, setCurrentTitleIndex] = React.useState(0)
  
  const titles = [
    { 
      text: "DevOps & Cloud Enthusiast",
      subtitle: "Jenkins | Docker | AWS",
      color: "from-blue-600 to-cyan-500"
    },
    {
      text: "Java,Spring Boot & Microservices Developer",
      subtitle: "",
      color: "from-indigo-600 to-purple-500"
    },
    {
      text: "MERN Stack Developer",
      subtitle: "",
      color: "from-emerald-600 to-teal-500"
    }
  ]

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitleIndex((prev) => (prev + 1) % titles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden">
      {/* Floating elements in hero */}
      <motion.div
        className="absolute top-20 left-10 w-20 h-20 bg-blue-400/20 rounded-full blur-2xl"
        animate={{
          y: [0, -30, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-32 h-32 bg-indigo-400/20 rounded-full blur-2xl"
        animate={{
          y: [0, 30, 0],
          scale: [1.2, 1, 1.2],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 px-4">
            Hi, I'm{" "}
            <motion.span 
              className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              style={{ backgroundSize: "200% auto" }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              Sohayb El Bakali
            </motion.span>
          </h1>
          <motion.p 
            className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-2 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Software Engineering Student
          </motion.p>
          
          {/* Rotating Animated Titles */}
          <div className="h-24 sm:h-20 md:h-16 mb-8 flex items-center justify-center relative overflow-hidden px-4">
            {titles.map((title, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                animate={{
                  opacity: currentTitleIndex === index ? 1 : 0,
                  y: currentTitleIndex === index ? 0 : currentTitleIndex > index ? -30 : 30,
                  scale: currentTitleIndex === index ? 1 : 0.85,
                  filter: currentTitleIndex === index ? "blur(0px)" : "blur(10px)",
                }}
                transition={{ 
                  duration: 0.8,
                  ease: [0.43, 0.13, 0.23, 0.96],
                }}
                className="absolute"
              >
                <motion.h2 
                  className={`text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r ${title.color} bg-clip-text text-transparent whitespace-nowrap px-2`}
                  animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  }}
                  style={{ backgroundSize: "200% auto" }}
                  transition={{ 
                    backgroundPosition: {
                      duration: 4,
                      repeat: Infinity,
                      ease: "linear"
                    }
                  }}
                >
                  {title.text}
                </motion.h2>
                {title.subtitle && (
                  <motion.p 
                    className="text-sm sm:text-base text-gray-500 dark:text-gray-400 mt-1 text-center"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ 
                      opacity: currentTitleIndex === index ? 1 : 0,
                      y: currentTitleIndex === index ? 0 : 10,
                    }}
                    transition={{ 
                      delay: 0.3,
                      duration: 0.6,
                      ease: "easeOut"
                    }}
                  >
                    {title.subtitle}
                  </motion.p>
                )}
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            className="flex justify-center gap-3 sm:gap-4 md:gap-6 mb-8 flex-wrap px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <motion.a 
              href="mailto:sohaybelbakali@gmail.com" 
              className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-blue-500/10 to-blue-600/10 backdrop-blur-sm rounded-full border border-blue-200/50 dark:border-blue-700/50 hover:border-blue-400 dark:hover:border-blue-500 transition-all duration-300 shadow-lg hover:shadow-blue-500/25"
              whileHover={{ 
                scale: 1.08,
                y: -4,
                boxShadow: "0 10px 30px rgba(59, 130, 246, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-xl sm:text-2xl">📧</span>
              <span className="font-medium text-sm sm:text-base">Email</span>
            </motion.a>
            <motion.a 
              href="tel:+212638742555" 
              className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-indigo-500/10 to-indigo-600/10 backdrop-blur-sm rounded-full border border-indigo-200/50 dark:border-indigo-700/50 hover:border-indigo-400 dark:hover:border-indigo-500 transition-all duration-300 shadow-lg hover:shadow-indigo-500/25"
              whileHover={{ 
                scale: 1.08,
                y: -4,
                boxShadow: "0 10px 30px rgba(99, 102, 241, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-xl sm:text-2xl">📱</span>
              <span className="font-medium text-sm sm:text-base">Phone</span>
            </motion.a>
            <motion.a 
              href="https://github.com/sohayb-elbakali" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-gray-500/10 to-gray-600/10 backdrop-blur-sm rounded-full border border-gray-200/50 dark:border-gray-700/50 hover:border-gray-400 dark:hover:border-gray-500 transition-all duration-300 shadow-lg hover:shadow-gray-500/25"
              whileHover={{ 
                scale: 1.08,
                y: -4,
                boxShadow: "0 10px 30px rgba(107, 114, 128, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-xl sm:text-2xl">💻</span>
              <span className="font-medium text-sm sm:text-base">GitHub</span>
            </motion.a>
            <motion.a 
              href="https://linkedin.com/in/sohayb-el-bakali" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-purple-500/10 to-purple-600/10 backdrop-blur-sm rounded-full border border-purple-200/50 dark:border-purple-700/50 hover:border-purple-400 dark:hover:border-purple-500 transition-all duration-300 shadow-lg hover:shadow-purple-500/25"
              whileHover={{ 
                scale: 1.08,
                y: -4,
                boxShadow: "0 10px 30px rgba(139, 92, 246, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-xl sm:text-2xl">💼</span>
              <span className="font-medium text-sm sm:text-base">LinkedIn</span>
            </motion.a>
          </motion.div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4">
            <motion.a
              href="#contact"
              className="w-full sm:w-auto inline-block bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white px-8 sm:px-10 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg shadow-2xl hover:shadow-blue-500/50 relative overflow-hidden group text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 }}
              whileHover={{ 
                scale: 1.08,
                y: -3
              }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600"
                initial={{ x: "100%" }}
                whileHover={{ x: "0%" }}
                transition={{ duration: 0.5 }}
              />
              <span className="relative z-10">Get in Touch</span>
            </motion.a>
            
            <motion.a
              href="/cv_sohayb.pdf"
              download="Sohayb_El_Bakali_CV.pdf"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 px-8 sm:px-10 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg shadow-2xl hover:shadow-indigo-500/50 border-2 border-blue-600 dark:border-blue-400 relative overflow-hidden group"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 }}
              whileHover={{ 
                scale: 1.08,
                y: -3
              }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-10"
                transition={{ duration: 0.3 }}
              />
              <span className="relative z-10 text-2xl">📄</span>
              <span className="relative z-10">Download CV</span>
            </motion.a>
          </div>
        </motion.div>
      </AnimatedSection>
    </section>
  )
}

export default HeroSection
