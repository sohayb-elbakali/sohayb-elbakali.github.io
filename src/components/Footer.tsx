'use client'

import { Heart, Coffee, Code, Terminal } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-6 py-12">
        
        {/* Simple centered content */}
        <div className="text-center space-y-6">
          
          {/* Quirky icons */}
          <div className="flex items-center justify-center gap-4 text-gray-400 dark:text-gray-600">
            <Terminal className="w-5 h-5" />
            <Code className="w-5 h-5" />
            <Coffee className="w-5 h-5" />
          </div>

          {/* Copyright */}
          <p className="text-sm text-gray-600 dark:text-gray-400">
            © {currentYear} Sohayb EL Bakali
          </p>

          {/* Made with love */}
          <p className="text-xs text-gray-500 dark:text-gray-500 flex items-center justify-center gap-1.5">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
            <span>and lots of</span>
            <Coffee className="w-3.5 h-3.5" />
          </p>
        </div>
      </div>
    </footer>
  )
}
