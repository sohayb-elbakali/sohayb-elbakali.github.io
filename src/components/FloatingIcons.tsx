'use client'

import { motion } from 'framer-motion'
import { 
  Code2, Database, Palette, Zap, Cloud, Lock, 
  Cpu, Globe, Rocket, Terminal, Layers, Box,
  GitBranch, Smartphone, Monitor, Server
} from 'lucide-react'

export default function FloatingIcons() {
  const icons = [
    { Icon: Code2, delay: 0, duration: 20, x: '10%', y: '20%' },
    { Icon: Database, delay: 2, duration: 25, x: '80%', y: '10%' },
    { Icon: Palette, delay: 4, duration: 22, x: '15%', y: '70%' },
    { Icon: Zap, delay: 1, duration: 18, x: '85%', y: '60%' },
    { Icon: Cloud, delay: 3, duration: 24, x: '50%', y: '15%' },
    { Icon: Lock, delay: 5, duration: 21, x: '70%', y: '80%' },
    { Icon: Cpu, delay: 2.5, duration: 23, x: '25%', y: '45%' },
    { Icon: Globe, delay: 4.5, duration: 19, x: '90%', y: '35%' },
    { Icon: Rocket, delay: 1.5, duration: 26, x: '5%', y: '50%' },
    { Icon: Terminal, delay: 3.5, duration: 20, x: '60%', y: '25%' },
    { Icon: Layers, delay: 0.5, duration: 22, x: '40%', y: '65%' },
    { Icon: Box, delay: 5.5, duration: 24, x: '75%', y: '45%' },
    { Icon: GitBranch, delay: 2, duration: 21, x: '20%', y: '85%' },
    { Icon: Smartphone, delay: 4, duration: 23, x: '95%', y: '70%' },
    { Icon: Monitor, delay: 1, duration: 25, x: '35%', y: '10%' },
    { Icon: Server, delay: 3, duration: 19, x: '55%', y: '90%' },
  ]

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {icons.map((item, index) => {
        const Icon = item.Icon
        return (
          <motion.div
            key={index}
            className="absolute"
            style={{
              left: item.x,
              top: item.y,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0.03, 0.08, 0.03],
              scale: [1, 1.2, 1],
              rotate: [0, 360],
              y: [0, -30, 0],
            }}
            transition={{
              duration: item.duration,
              delay: item.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Icon className="w-12 h-12 md:w-16 md:h-16 text-blue-500 dark:text-blue-400" />
          </motion.div>
        )
      })}
    </div>
  )
}
