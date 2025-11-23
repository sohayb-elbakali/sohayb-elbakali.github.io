'use client'

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useTheme } from './ThemeProvider'
import { Sparkles, User, Zap, Boxes, Briefcase, GraduationCap, Award, Send, Command, Terminal } from 'lucide-react'

const Navigation = () => {
  const { theme, toggleTheme, mounted } = useTheme()
  const [activeId, setActiveId] = useState<string>('home')
  const [isScrolled, setIsScrolled] = useState(false)

  const menuItems = [
    { href: '#home', label: 'Home', icon: Terminal, key: 'H' },
    { href: '#about', label: 'About', icon: User, key: 'A' },
    { href: '#skills', label: 'Skills', icon: Zap, key: 'S' },
    { href: '#projects', label: 'Work', icon: Boxes, key: 'P' },
    { href: '#contact', label: 'Contact', icon: Send, key: 'C' },
  ]

  // Handle scroll for glass effect intensity
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Intersection Observer for active section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '-50% 0px -50% 0px' }
    )

    menuItems.forEach((item) => {
      const element = document.getElementById(item.href.replace('#', ''))
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (href: string) => {
    const element = document.getElementById(href.replace('#', ''))
    if (element) {
      const offset = 100
      const bodyRect = document.body.getBoundingClientRect().top
      const elementRect = element.getBoundingClientRect().top
      const elementPosition = elementRect - bodyRect
      const offsetPosition = elementPosition - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  if (!mounted) return null

  return (
    <>
      {/* Floating Dock Container */}
      <div className={`fixed md:top-6 bottom-6 left-1/2 -translate-x-1/2 z-[90] transition-all duration-300 ${isScrolled ? 'scale-90' : 'scale-100'
        }`}>
        <div className="flex items-center gap-2 p-2 rounded-2xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border border-gray-200/50 dark:border-gray-800/50 shadow-2xl shadow-blue-500/5 ring-1 ring-black/5">

          {/* Logo / Command Key */}
          <div className="hidden md:flex items-center justify-center w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 border-b-2 border-gray-300 dark:border-gray-700 text-gray-500 dark:text-gray-400 mr-2">
            <Command className="w-5 h-5" />
          </div>

          {/* Navigation Items */}
          <nav className="flex items-center gap-1">
            {menuItems.map((item) => {
              const isActive = activeId === item.href.replace('#', '')
              const Icon = item.icon

              return (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className={`
                    group relative flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all duration-200
                    ${isActive
                      ? 'bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 shadow-lg shadow-blue-500/10 translate-y-[1px] border-b-0'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-800/50 text-gray-600 dark:text-gray-400 hover:-translate-y-0.5 border-b-2 border-transparent hover:border-gray-200 dark:hover:border-gray-700'
                    }
                  `}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'animate-pulse' : ''}`} />
                  <span className="hidden md:block text-sm font-medium">{item.label}</span>

                  {/* Keyboard Shortcut Hint */}
                  <span className={`
                    hidden lg:block text-[10px] font-mono opacity-50 ml-1 px-1.5 py-0.5 rounded border border-current
                    ${isActive ? 'border-blue-200 dark:border-blue-800' : 'border-gray-200 dark:border-gray-700'}
                  `}>
                    {item.key}
                  </span>

                  {/* Active Indicator Dot */}
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-blue-500" />
                  )}
                </button>
              )
            })}
          </nav>

          {/* Divider */}
          <div className="w-px h-6 bg-gray-200 dark:bg-gray-800 mx-2" />

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="flex items-center justify-center w-10 h-10 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <div className="relative">
                <div className="absolute inset-0 bg-yellow-400/20 blur-lg rounded-full" />
                <svg className="w-5 h-5 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </>
  )
}

export default Navigation
