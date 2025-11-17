'use client'

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useTheme } from './ThemeProvider'
import { Sparkles, User, Zap, Boxes, Briefcase, GraduationCap, Award, Send } from 'lucide-react'

const Navigation = () => {
  const { theme, toggleTheme, mounted } = useTheme()
  const [isOpen, setIsOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>('home')
  const navRef = useRef<HTMLElement | null>(null)

  const menuItems = [
    { href: '#home', label: 'Home', icon: Sparkles },
    { href: '#about', label: 'About', icon: User },
    { href: '#skills', label: 'Skills', icon: Zap },
    { href: '#projects', label: 'Projects', icon: Boxes },
    { href: '#experience', label: 'Experience', icon: Briefcase },
    { href: '#education', label: 'Education', icon: GraduationCap },
    { href: '#certificates', label: 'Certificates', icon: Award },
    { href: '#contact', label: 'Contact', icon: Send },
  ]

  const headerHeight = useMemo(() => {
    if (typeof window === 'undefined') return 64
    const h = navRef.current?.offsetHeight ?? 64
    return h
  }, [navRef.current?.offsetHeight])

  const scrollWithOffset = useCallback((targetId: string) => {
    const el = document.getElementById(targetId)
    if (!el) return

    const rect = el.getBoundingClientRect()
    const absoluteY = rect.top + window.scrollY
    const offset = headerHeight + 16

    window.scrollTo({
      top: absoluteY - offset,
      behavior: 'smooth'
    })

    setActiveId(targetId)
  }, [headerHeight])

  const onLinkClick = useCallback((e: React.MouseEvent, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault()
      const id = href.replace('#', '')
      scrollWithOffset(id)
      setIsOpen(false)
    }
  }, [scrollWithOffset])

  useEffect(() => {
    const root = document.documentElement
    if (isOpen) {
      root.classList.add('overflow-hidden')
    } else {
      root.classList.remove('overflow-hidden')
    }
    return () => root.classList.remove('overflow-hidden')
  }, [isOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const ids = menuItems.map(m => m.href.replace('#', ''))
    const sections = ids
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el)

    if (sections.length === 0) return

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio > 0.3) {
          setActiveId(entry.target.id)
        }
      })
    }, {
      root: null,
      rootMargin: `-${headerHeight + 20}px 0px -60% 0px`,
      threshold: [0, 0.3, 0.5, 0.7, 1],
    })

    sections.forEach(sec => observer.observe(sec))
    return () => observer.disconnect()
  }, [headerHeight, menuItems])

  if (!mounted) {
    return null
  }

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 w-full z-[90] bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b border-gray-200/50 dark:border-gray-800/50"
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button
              onClick={() => scrollWithOffset('home')}
              className="group flex items-center gap-2"
              aria-label="Go to home"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-medium text-gray-900 dark:text-white">
                Sohayb <span className="font-light text-gray-600 dark:text-gray-400">EL Bakali</span>
              </span>
            </button>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {menuItems.map((item) => {
                const itemId = item.href.replace('#', '')
                const isActive = activeId === itemId
                const Icon = item.icon
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={(e) => onLinkClick(e, item.href)}
                    className={`group flex items-center gap-2 text-sm transition-colors ${
                      isActive
                        ? 'text-blue-600 dark:text-blue-500 font-medium'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? 'rotate-12' : ''}`} />
                    <span>{item.label}</span>
                  </Link>
                )
              })}
              
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="ml-2 w-10 h-10 rounded-full border border-gray-200 dark:border-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-gray-700 transition-all"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                )}
              </button>
            </div>

            {/* Mobile Menu Button & Theme Toggle */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={toggleTheme}
                className="w-9 h-9 flex items-center justify-center text-gray-600 dark:text-gray-400"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                )}
              </button>
              
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-9 h-9 flex items-center justify-center text-gray-600 dark:text-gray-400"
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <>
          <div
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/50 z-[95] md:hidden"
          />

          <div className="fixed top-0 right-0 bottom-0 w-72 bg-white dark:bg-gray-900 shadow-xl z-[100] md:hidden">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-800">
                <span className="text-lg font-bold text-gray-900 dark:text-white">Menu</span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-9 h-9 flex items-center justify-center text-gray-600 dark:text-gray-400"
                  aria-label="Close menu"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto p-6">
                <div className="space-y-2">
                  {menuItems.map((item) => {
                    const isActive = activeId === item.href.replace('#', '')
                    const Icon = item.icon
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={(e) => onLinkClick(e, item.href)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all ${
                          isActive
                            ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-500 font-medium'
                            : 'border-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/50'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span>{item.label}</span>
                      </Link>
                    )
                  })}
                </div>
              </nav>
            </div>
          </div>
        </>
      )}
    </>
  )
}

export default Navigation
