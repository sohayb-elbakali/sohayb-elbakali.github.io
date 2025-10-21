'use client'

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedSection from './AnimatedSection'

const HeroSection = () => {
  const [currentTitleIndex, setCurrentTitleIndex] = React.useState(0)
  const [showCVModal, setShowCVModal] = React.useState(false)

  const titles = [
    {
      text: "DevOps & Cloud Enthusiast",
      subtitle: "Jenkins | Docker | AWS",
      color: "from-blue-600 to-cyan-500"
    },
    {
      text: "Spring Boot - Microservices Developer",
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
    <>
      <section id="home" className="min-h-screen flex items-center justify-center pt-24 relative overflow-hidden bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/40 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
        {/* Enhanced floating elements */}
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-blue-400/30 to-cyan-400/30 rounded-full blur-3xl"
          animate={{
            y: [0, -40, 0],
            x: [0, 20, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl"
          animate={{
            y: [0, 40, 0],
            x: [0, -20, 0],
            scale: [1.2, 1, 1.2],
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-br from-indigo-400/30 to-blue-400/30 rounded-full blur-3xl"
          animate={{
            y: [0, 30, 0],
            x: [0, -30, 0],
            scale: [1.2, 1, 1.2],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-40 left-20 w-28 h-28 bg-gradient-to-br from-cyan-400/20 to-teal-400/20 rounded-full blur-3xl"
          animate={{
            y: [0, -25, 0],
            x: [0, 25, 0],
            scale: [1, 1.4, 1],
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
              className="flex justify-center gap-3 sm:gap-4 mb-10 flex-wrap px-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <motion.a
                href="mailto:sohaybelbakali@gmail.com"
                className="flex items-center gap-2 px-5 sm:px-7 py-3 sm:py-3.5 bg-gradient-to-r from-blue-500/15 to-blue-600/15 backdrop-blur-md rounded-2xl border-2 border-blue-300/50 dark:border-blue-600/50 hover:border-blue-400 dark:hover:border-blue-500 transition-all duration-200 shadow-xl hover:shadow-blue-500/40"
                whileHover={{
                  scale: 1.08,
                  y: -5,
                  boxShadow: "0 15px 40px rgba(59, 130, 246, 0.4)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-2xl sm:text-2xl">📧</span>
                <span className="font-bold text-sm sm:text-base text-blue-700 dark:text-blue-300">Email</span>
              </motion.a>
              <motion.a
                href="tel:+212638742555"
                className="flex items-center gap-2 px-5 sm:px-7 py-3 sm:py-3.5 bg-gradient-to-r from-indigo-500/15 to-indigo-600/15 backdrop-blur-md rounded-2xl border-2 border-indigo-300/50 dark:border-indigo-600/50 hover:border-indigo-400 dark:hover:border-indigo-500 transition-all duration-200 shadow-xl hover:shadow-indigo-500/40"
                whileHover={{
                  scale: 1.08,
                  y: -5,
                  boxShadow: "0 15px 40px rgba(99, 102, 241, 0.4)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-2xl sm:text-2xl">📱</span>
                <span className="font-bold text-sm sm:text-base text-indigo-700 dark:text-indigo-300">Phone</span>
              </motion.a>
              <motion.a
                href="https://github.com/sohayb-elbakali"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 sm:px-7 py-3 sm:py-3.5 bg-gradient-to-r from-gray-500/15 to-gray-600/15 backdrop-blur-md rounded-2xl border-2 border-gray-300/50 dark:border-gray-600/50 hover:border-gray-400 dark:hover:border-gray-500 transition-all duration-200 shadow-xl hover:shadow-gray-500/40"
                whileHover={{
                  scale: 1.08,
                  y: -5,
                  boxShadow: "0 15px 40px rgba(107, 114, 128, 0.4)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-2xl sm:text-2xl">💻</span>
                <span className="font-bold text-sm sm:text-base text-gray-700 dark:text-gray-300">GitHub</span>
              </motion.a>
              <motion.a
                href="https://linkedin.com/in/sohayb-el-bakali"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 sm:px-7 py-3 sm:py-3.5 bg-gradient-to-r from-purple-500/15 to-purple-600/15 backdrop-blur-md rounded-2xl border-2 border-purple-300/50 dark:border-purple-600/50 hover:border-purple-400 dark:hover:border-purple-500 transition-all duration-200 shadow-xl hover:shadow-purple-500/40"
                whileHover={{
                  scale: 1.08,
                  y: -5,
                  boxShadow: "0 15px 40px rgba(139, 92, 246, 0.4)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-2xl sm:text-2xl">💼</span>
                <span className="font-bold text-sm sm:text-base text-purple-700 dark:text-purple-300">LinkedIn</span>
              </motion.a>
            </motion.div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4">
              <motion.a
                href="#contact"
                className="w-full sm:w-auto inline-block bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white px-10 sm:px-12 py-4 sm:py-5 rounded-2xl font-bold text-base sm:text-lg shadow-2xl hover:shadow-blue-500/60 relative overflow-hidden group text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 }}
                whileHover={{
                  scale: 1.05,
                  y: -5,
                  boxShadow: "0 25px 50px rgba(59, 130, 246, 0.5)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600"
                  initial={{ x: "100%" }}
                  whileHover={{ x: "0%" }}
                  transition={{ duration: 0.6 }}
                />
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <span>Get in Touch</span>
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </span>
              </motion.a>

              <div className="flex gap-3 w-full sm:w-auto">
                <motion.button
                  onClick={() => setShowCVModal(true)}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-white dark:bg-gray-800 text-indigo-600 dark:text-indigo-400 px-6 sm:px-8 py-4 sm:py-5 rounded-2xl font-bold text-base sm:text-lg shadow-2xl hover:shadow-indigo-500/60 border-2 border-indigo-600 dark:border-indigo-400 relative overflow-hidden group"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 }}
                  whileHover={{
                    scale: 1.05,
                    y: -5,
                    boxShadow: "0 25px 50px rgba(99, 102, 241, 0.5)"
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-10"
                    transition={{ duration: 0.3 }}
                  />
                  <span className="relative z-10 text-2xl">👁️</span>
                  <span className="relative z-10">View CV</span>
                </motion.button>

                <motion.a
                  href="/cv_sohayb.pdf"
                  download="Sohayb_El_Bakali_CV.pdf"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 sm:px-8 py-4 sm:py-5 rounded-2xl font-bold text-base sm:text-lg shadow-2xl hover:shadow-emerald-500/60 relative overflow-hidden group"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.1 }}
                  whileHover={{
                    scale: 1.05,
                    y: -5,
                    boxShadow: "0 25px 50px rgba(16, 185, 129, 0.5)"
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-teal-600 to-cyan-600"
                    initial={{ x: "100%" }}
                    whileHover={{ x: "0%" }}
                    transition={{ duration: 0.6 }}
                  />
                  <span className="relative z-10 text-2xl">⬇️</span>
                  <span className="relative z-10">Download</span>
                </motion.a>
              </div>
            </div>
          </motion.div>
        </AnimatedSection>
      </section>

      {/* CV Preview Modal */}
      <AnimatePresence>
        {showCVModal && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowCVModal(false)}
          >
            <motion.div
              className="relative w-full max-w-6xl h-[90vh] bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden"
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-4 sm:p-6 flex items-center justify-between shadow-lg">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">📄</span>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">CV Preview</h3>
                    <p className="text-sm text-blue-100">Sohayb El Bakali</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <motion.a
                    href="/cv_sohayb.pdf"
                    download="Sohayb_El_Bakali_CV.pdf"
                    className="hidden sm:flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-xl font-semibold backdrop-blur-sm transition-all"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span>⬇️</span>
                    <span>Download</span>
                  </motion.a>
                  <motion.button
                    onClick={() => setShowCVModal(false)}
                    className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-white/20 hover:bg-white/30 rounded-xl text-white font-bold text-xl backdrop-blur-sm transition-all"
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label="Close modal"
                  >
                    ✕
                  </motion.button>
                </div>
              </div>

              {/* PDF Viewer */}
              <div className="w-full h-full pt-20 sm:pt-24 pb-4">
                <iframe
                  src="/cv_sohayb.pdf#toolbar=0"
                  className="w-full h-full rounded-b-3xl"
                  title="CV Preview"
                />
              </div>

              {/* Mobile Download Button */}
              <motion.a
                href="/cv_sohayb.pdf"
                download="Sohayb_El_Bakali_CV.pdf"
                className="sm:hidden absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3 rounded-full font-bold shadow-2xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>⬇️</span>
                <span>Download CV</span>
              </motion.a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default HeroSection
