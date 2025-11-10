'use client';

import React from 'react';
import { motion } from 'framer-motion';

const AnimatedBackground = () => {
  // Programming icons as simple shapes/symbols
  const programmingIcons = [
    { icon: '</>', x: 10, y: 20, delay: 0, color: 'text-blue-400/40 dark:text-blue-500/30' },
    { icon: '{}', x: 85, y: 15, delay: 2, color: 'text-indigo-400/40 dark:text-indigo-500/30' },
    { icon: '[]', x: 20, y: 75, delay: 4, color: 'text-purple-400/40 dark:text-purple-500/30' },
    { icon: '<>', x: 75, y: 80, delay: 1, color: 'text-cyan-400/40 dark:text-cyan-500/30' },
    { icon: '()', x: 50, y: 40, delay: 3, color: 'text-blue-400/40 dark:text-blue-500/30' },
    { icon: '=>', x: 30, y: 50, delay: 5, color: 'text-indigo-400/40 dark:text-indigo-500/30' },
    { icon: '!=', x: 65, y: 30, delay: 2.5, color: 'text-purple-400/40 dark:text-purple-500/30' },
    { icon: '&&', x: 15, y: 45, delay: 4.5, color: 'text-cyan-400/40 dark:text-cyan-500/30' },
    { icon: '||', x: 80, y: 55, delay: 1.5, color: 'text-blue-400/40 dark:text-blue-500/30' },
    { icon: '++', x: 40, y: 70, delay: 3.5, color: 'text-indigo-400/40 dark:text-indigo-500/30' },
  ];

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden w-full h-full">
      {/* Clean gradient background */}
      <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-950 dark:to-indigo-950"></div>
      
      {/* Subtle animated mesh */}
      <motion.div 
        className="absolute inset-0 w-full h-full opacity-30"
        style={{
          background: `
            radial-gradient(ellipse at 20% 30%, rgba(59, 130, 246, 0.08) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 70%, rgba(139, 92, 246, 0.08) 0%, transparent 50%)
          `,
        }}
        animate={{
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Animated programming icons/symbols */}
      {programmingIcons.map((item, index) => (
        <motion.div
          key={index}
          className={`absolute text-4xl font-mono font-bold ${item.color}`}
          style={{
            left: `${item.x}%`,
            top: `${item.y}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.3, 0.6, 0.3],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: 8 + Math.random() * 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: item.delay,
          }}
        >
          {item.icon}
        </motion.div>
      ))}
      
      {/* Light floating gradient orbs - reduced blur, optimized for mobile */}
      <motion.div 
        className="absolute top-1/4 left-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-gradient-to-br from-blue-200/10 to-indigo-200/10 dark:from-blue-600/5 dark:to-indigo-600/5 rounded-full blur-xl"
        animate={{
          x: [0, 40, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div 
        className="absolute bottom-1/4 right-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-gradient-to-br from-purple-200/10 to-indigo-200/10 dark:from-purple-600/5 dark:to-indigo-600/5 rounded-full blur-xl"
        animate={{
          x: [0, -40, 0],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />
      
      {/* Subtle grid overlay - better mobile coverage */}
      <div 
        className="absolute inset-0 w-full h-full opacity-[0.015] dark:opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(99, 102, 241, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99, 102, 241, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />
    </div>
  );
};

export default AnimatedBackground;