'use client';

import React from 'react';
import { motion } from 'framer-motion';

const AnimatedBackground = () => {
  // Programming icons as simple shapes/symbols
  const programmingIcons = [
    { icon: '</>', x: 10, y: 20, delay: 0, color: 'text-blue-400/40 dark:text-blue-500/30' },
    { icon: '{}', x: 85, y: 15, delay: 2, color: 'text-indigo-400/40 dark:text-indigo-500/30' },
    { icon: '[]', x: 20, y: 75, delay: 4, color: 'text-sky-400/40 dark:text-sky-500/30' },
    { icon: '<>', x: 75, y: 80, delay: 1, color: 'text-cyan-400/40 dark:text-cyan-500/30' },
    { icon: '()', x: 50, y: 40, delay: 3, color: 'text-blue-400/40 dark:text-blue-500/30' },
    { icon: '=>', x: 30, y: 50, delay: 5, color: 'text-indigo-400/40 dark:text-indigo-500/30' },
    { icon: '!=', x: 65, y: 30, delay: 2.5, color: 'text-sky-400/40 dark:text-sky-500/30' },
    { icon: '&&', x: 15, y: 45, delay: 4.5, color: 'text-cyan-400/40 dark:text-cyan-500/30' },
    { icon: '||', x: 80, y: 55, delay: 1.5, color: 'text-blue-400/40 dark:text-blue-500/30' },
    { icon: '++', x: 40, y: 70, delay: 3.5, color: 'text-indigo-400/40 dark:text-indigo-500/30' },
  ];

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden w-full h-full pointer-events-none">
      {/* Rich gradient background with mesh */}
      <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-indigo-50 via-white via-purple-50/30 to-blue-50 dark:from-gray-950 dark:via-slate-900 dark:via-purple-950/20 dark:to-indigo-950"></div>

      {/* Noise texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>

      {/* Subtle animated mesh - Desktop only */}
      <motion.div
        className="hidden md:block absolute inset-0 w-full h-full opacity-40 dark:opacity-20"
        style={{
          background: `
            radial-gradient(circle at 15% 50%, rgba(59, 130, 246, 0.15), transparent 25%),
            radial-gradient(circle at 85% 30%, rgba(56, 189, 248, 0.15), transparent 25%)
          `,
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Animated programming icons/symbols - Desktop only */}
      {programmingIcons.map((item, index) => (
        <motion.div
          key={index}
          className={`hidden md:block absolute text-4xl font-mono font-bold ${item.color} blur-[1px]`}
          style={{
            left: `${item.x}%`,
            top: `${item.y}%`,
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [0.2, 0.5, 0.2],
            rotate: [0, 15, 0],
          }}
          transition={{
            duration: 10 + Math.random() * 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: item.delay,
          }}
        >
          {item.icon}
        </motion.div>
      ))}

      {/* Vibrant floating gradient orbs */}
      <motion.div
        className="absolute top-0 left-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-400/20 to-indigo-400/20 dark:from-blue-600/10 dark:to-indigo-600/10 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen"
        animate={{
          x: [-100, 150, -100],
          y: [-50, 80, -50],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-sky-400/20 to-cyan-400/20 dark:from-sky-600/10 dark:to-cyan-600/10 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen"
        animate={{
          x: [100, -150, 100],
          y: [50, -80, 50],
          scale: [1.2, 1, 1.2],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-gradient-to-br from-purple-400/15 to-pink-400/15 dark:from-purple-600/8 dark:to-pink-600/8 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen"
        animate={{
          x: [-50, 50, -50],
          y: [-80, 80, -80],
          scale: [1.1, 1.3, 1.1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 w-full h-full opacity-[0.02] dark:opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(99, 102, 241, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99, 102, 241, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />
    </div>
  );
};

export default AnimatedBackground;