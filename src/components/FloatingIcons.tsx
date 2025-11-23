'use client'

import { motion } from 'framer-motion'
import { 
  Code2, Database, Palette, Zap, Cloud, Lock, 
  Cpu, Globe, Rocket, Terminal, Layers, Box,
  GitBranch, Smartphone, Monitor, Server
} from 'lucide-react'

export default function FloatingIcons() {
  // Reduce number of icons for better mobile performance
  const icons = [
    { Icon: Code2, delay: 0, duration: 25, x: '10%', y: '20%' },
    { Icon: Database, delay: 2, duration: 30, x: '80%', y: '10%' },
    { Icon: Cloud, delay: 3, duration: 28, x: '50%', y: '15%' },
    { Icon: Rocket, delay: 1.5, duration: 32, x: '5%', y: '50%' },
    { Icon: Terminal, delay: 3.5, duration: 26, x: '60%', y: '25%' },
    { Icon: Layers, delay: 0.5, duration: 29, x: '40%', y: '65%' },
    { Icon: GitBranch, delay: 2, duration: 27, x: '20%', y: '85%' },
    { Icon: Monitor, delay: 1, duration: 31, x: '85%', y: '70%' },
  ]

  return (
    // Hide on mobile for better performance
    <div className="hidden md:block fixed inset-0 overflow-hidden pointer-events-none z-0">
      {icons.map((item, index) => {
        const Icon = item.Icon
        return (
          <motion.div
            key={index}
            className="absolute will-change-transform"
            style={{
              left: item.x,
              top: item.y,
            }}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.04, 0.08, 0.04],
              y: [0, -20, 0],
            }}
            transition={{
              duration: item.duration,
              delay: item.delay,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Icon className="w-14 h-14 lg:w-16 lg:h-16 text-blue-500 dark:text-blue-400" />
          </motion.div>
        )
      })}
    </div>
  )
}
