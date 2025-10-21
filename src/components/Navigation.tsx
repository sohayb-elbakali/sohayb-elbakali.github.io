'use client'

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>('home')
  const [isScrolled, setIsScrolled] = useState(false)
  const navRef = useRef<HTMLElement | null>(null)
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null)
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null)

  const menuItems = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#education', label: 'Education' },
    { href: '#certificates', label: 'Certificates' },
    { href: '#contact', label: 'Contact' },
  ]

  const headerHeight = useMemo(() => {
    if (typeof window === 'undefined') return 64
    const h = navRef.current?.offsetHeight ?? 64
    return h
  }, [navRef.current?.offsetHeight])

  const scrollWithOffset = useCallback((targetId: string) => {
    const el = document.getElementById(targetId)
    if (!el) {
      console.warn(`Element with id "${targetId}" not found`)
      return
    }
    
    // Force a small delay to ensure DOM is ready
    setTimeout(() => {
      const rect = el.getBoundingClientRect()
      const absoluteY = rect.top + window.scrollY
      const offset = headerHeight + 16
      
      window.scrollTo({ 
        top: absoluteY - offset, 
        behavior: 'smooth' 
      })
      
      // Update active state immediately for better UX
      setActiveId(targetId)
    }, 50)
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
      setTimeout(() => firstLinkRef.current?.focus(), 0)
    } else {
      root.classList.remove('overflow-hidden')
      setTimeout(() => toggleBtnRef.current?.focus(), 0)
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
    const onScroll = () => setIsScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = menuItems.map(m => m.href.replace('#', ''))
    const sections = ids
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el)
    
    console.log('Sections found:', sections.map(s => s.id))
    
    if (sections.length === 0) return

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter(en => en.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
      if (visible[0]?.target?.id) {
        const newActiveId = visible[0].target.id
        console.log('Active section changed to:', newActiveId)
        setActiveId(newActiveId)
      }
    }, {
      root: null,
      rootMargin: `-${headerHeight + 10}px 0px -55% 0px`,
      threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
    })

    sections.forEach(sec => observer.observe(sec))
    return () => observer.disconnect()
  }, [headerHeight, menuItems])

  return (
    <nav ref={navRef} className="fixed top-0 w-full bg-white/70 backdrop-blur-xl dark:bg-gray-900/70 z-[90] supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-gray-900/60 transition-all duration-200 border-b border-gray-200/50 dark:border-gray-700/50 shadow-sm">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <motion.button
              whileHover={{ scale: 1.08, rotate: -5 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => scrollWithOffset('home')}
              className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-500 to-cyan-500 flex items-center justify-center shadow-xl shadow-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/60 transition-all duration-200 border-2 border-cyan-300/30"
              aria-label="Go to home"
            >
              <svg className="w-6 h-6 text-white drop-shadow-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
            </motion.button>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex md:items-center md:gap-3">
            <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-gradient-to-r from-gray-100/80 via-white/80 to-gray-100/80 dark:from-gray-800/60 dark:via-gray-800/40 dark:to-gray-800/60 backdrop-blur-md border border-gray-200/50 dark:border-gray-700/50 shadow-lg shadow-gray-900/5 dark:shadow-black/20">
              {menuItems.map((item) => {
                const itemId = item.href.replace('#','')
                const isActive = activeId === itemId
                return (
                  <motion.div
                    key={item.href}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(e) => onLinkClick(e, item.href)}
                      className={`relative px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                        isActive 
                          ? 'bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500 text-white shadow-xl shadow-cyan-500/60 scale-105' 
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-cyan-400/15 hover:via-blue-400/15 hover:to-cyan-400/15 hover:text-cyan-600 dark:hover:text-cyan-300 hover:scale-[1.02]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              ref={toggleBtnRef}
              onClick={() => setIsOpen(!isOpen)}
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Close main menu' : 'Open main menu'}
              className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-cyan-400/30 to-blue-500/30 backdrop-blur-md border-2 border-cyan-400/40 dark:border-cyan-500/40 hover:from-cyan-400/40 hover:to-blue-500/40 hover:scale-105 transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 shadow-lg shadow-cyan-500/20"
            >
              <motion.div
                animate={isOpen ? { rotate: 90 } : { rotate: 0 }}
                transition={{ duration: 0.15 }}
              >
                {!isOpen ? (
                  <svg className="w-6 h-6 text-gray-800 dark:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6 text-gray-800 dark:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </motion.div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Full Screen Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            className="fixed inset-0 bg-gradient-to-br from-white via-cyan-50/30 to-blue-50/30 dark:from-gray-900 dark:via-gray-900/95 dark:to-gray-800/95 backdrop-blur-2xl md:hidden z-[100] flex flex-col"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            aria-modal="true"
            role="dialog"
          >
            {/* Close Button */}
            <div className="absolute top-6 right-6 z-10">
              <button
                onClick={() => setIsOpen(false)}
                className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-400/30 to-blue-500/30 backdrop-blur-md border-2 border-cyan-400/40 dark:border-cyan-500/40 flex items-center justify-center hover:from-cyan-400/40 hover:to-blue-500/40 hover:scale-110 transition-all duration-150 shadow-xl shadow-cyan-500/30"
                aria-label="Close menu"
              >
                <svg className="w-7 h-7 text-gray-900 dark:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Centered Menu Content */}
            <nav className="flex-1 flex items-center justify-center px-6 py-20">
              <ul className="w-full max-w-md flex flex-col gap-3">
                {menuItems.map((item, idx) => {
                  const isActive = activeId === item.href.replace('#','')
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04, duration: 0.25 }}
                    >
                      <Link
                        href={item.href}
                        ref={idx === 0 ? firstLinkRef : undefined}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={(e) => onLinkClick(e, item.href)}
                        className={`block px-8 py-5 rounded-2xl text-xl font-bold text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 transition-all duration-150 ${
                          isActive 
                            ? 'bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500 text-white shadow-2xl shadow-cyan-500/70 scale-105 border-2 border-cyan-300/50' 
                            : 'text-gray-800 dark:text-gray-100 bg-white/60 dark:bg-gray-800/60 hover:bg-gradient-to-r hover:from-cyan-400/25 hover:via-blue-400/25 hover:to-cyan-400/25 hover:text-cyan-600 dark:hover:text-cyan-300 hover:scale-[1.03] backdrop-blur-md border-2 border-transparent hover:border-cyan-400/30'
                        }`}
                      >
                        {item.label}
                      </Link>
                    </motion.li>
                  )
                })}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navigation
