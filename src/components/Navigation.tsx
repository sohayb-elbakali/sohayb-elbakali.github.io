'use client'

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>('home')
  const [isScrolled, setIsScrolled] = useState(false)
  const [theme, setTheme] = useState<'light'|'dark'>(() => {
    if (typeof window === 'undefined') return 'dark'
    try {
      const v = localStorage.getItem('theme')
      if (v === 'dark' || v === 'light') return v
    } catch {}
    return 'dark' // Default to dark mode
  })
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
    if (!el) return
    const rect = el.getBoundingClientRect()
    const absoluteY = rect.top + window.scrollY
    const offset = headerHeight + 8
    window.scrollTo({ top: absoluteY - offset, behavior: 'smooth' })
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
    const root = document.documentElement
    if (theme === 'dark') root.classList.add('dark')
    else root.classList.remove('dark')
    try { localStorage.setItem('theme', theme) } catch {}
  }, [theme])

  useEffect(() => {
    const ids = menuItems.map(m => m.href.replace('#', ''))
    const sections = ids
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el)
    if (sections.length === 0) return

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter(en => en.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
      if (visible[0]?.target?.id) {
        setActiveId(visible[0].target.id)
      }
    }, {
      root: null,
      rootMargin: `-${headerHeight + 10}px 0px -55% 0px`,
      threshold: [0.25, 0.5, 0.75, 1],
    })

    sections.forEach(sec => observer.observe(sec))
    return () => observer.disconnect()
  }, [headerHeight])

  return (
    <nav ref={navRef} className="fixed top-0 w-full bg-white/60 backdrop-blur-lg dark:bg-gray-900/50 z-[90] supports-[backdrop-filter]:bg-white/40 dark:supports-[backdrop-filter]:bg-gray-900/40 transition-all duration-300">
      <div className="w-full px-3 sm:px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <motion.button
              whileHover={{ scale: 1.05, rotate: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollWithOffset('home')}
              className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-400 via-cyan-500 to-blue-500 flex items-center justify-center shadow-lg hover:shadow-cyan-500/40 transition-shadow"
              aria-label="Go to home"
            >
              <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
            </motion.button>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex md:items-center md:gap-3">
            <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white/10 dark:bg-gray-800/20 backdrop-blur-sm border border-white/10 dark:border-gray-700/20">
              {menuItems.map((item) => {
                const isActive = activeId === item.href.replace('#','')
                return (
                  <motion.div
                    key={item.href}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(e) => onLinkClick(e, item.href)}
                      className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 ${
                        isActive 
                          ? 'bg-gradient-to-r from-cyan-400 via-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/40' 
                          : 'text-gray-700 dark:text-gray-300 hover:bg-cyan-400/10 dark:hover:bg-cyan-400/10 hover:text-cyan-600 dark:hover:text-cyan-400'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                )
              })}
            </div>
            
            {/* Theme toggle */}
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
              className="w-11 h-11 rounded-xl flex items-center justify-center bg-gradient-to-br from-cyan-400/20 to-blue-500/20 backdrop-blur-sm border border-cyan-400/30 dark:border-cyan-500/30 hover:from-cyan-400/30 hover:to-blue-500/30 transition-all shadow-lg shadow-cyan-500/20 overflow-hidden relative"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <motion.div
                initial={false}
                animate={{
                  scale: theme === 'dark' ? 1 : 0,
                  opacity: theme === 'dark' ? 1 : 0,
                  rotate: theme === 'dark' ? 0 : 180,
                }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <svg className="w-5 h-5 text-yellow-300 drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="5"/>
                  <path d="M12 1v6m0 6v6m9.2-9.2l-4.3 4.3m-5.7 0L6.8 9.8M23 12h-6m-6 0H1m20.2 9.2l-4.3-4.3m-5.7 0l-4.3 4.3"/>
                </svg>
              </motion.div>
              <motion.div
                initial={false}
                animate={{
                  scale: theme === 'light' ? 1 : 0,
                  opacity: theme === 'light' ? 1 : 0,
                  rotate: theme === 'light' ? 0 : -180,
                }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <svg className="w-5 h-5 text-indigo-600 drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                </svg>
              </motion.div>
            </motion.button>
          </div>

          {/* Mobile Menu Button & Theme Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
              className="w-11 h-11 rounded-xl flex items-center justify-center bg-gradient-to-br from-cyan-400/20 to-blue-500/20 backdrop-blur-sm border border-cyan-400/30 dark:border-cyan-500/30 overflow-hidden relative"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <motion.div
                initial={false}
                animate={{
                  scale: theme === 'dark' ? 1 : 0,
                  opacity: theme === 'dark' ? 1 : 0,
                  rotate: theme === 'dark' ? 0 : 180,
                }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <svg className="w-5 h-5 text-yellow-300 drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="5"/>
                  <path d="M12 1v6m0 6v6m9.2-9.2l-4.3 4.3m-5.7 0L6.8 9.8M23 12h-6m-6 0H1m20.2 9.2l-4.3-4.3m-5.7 0l-4.3 4.3"/>
                </svg>
              </motion.div>
              <motion.div
                initial={false}
                animate={{
                  scale: theme === 'light' ? 1 : 0,
                  opacity: theme === 'light' ? 1 : 0,
                  rotate: theme === 'light' ? 0 : -180,
                }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <svg className="w-5 h-5 text-indigo-600 drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                </svg>
              </motion.div>
            </motion.button>
            
            <button
              ref={toggleBtnRef}
              onClick={() => setIsOpen(!isOpen)}
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Close main menu' : 'Open main menu'}
              className="w-11 h-11 rounded-xl flex items-center justify-center bg-gradient-to-br from-cyan-400/20 to-blue-500/20 backdrop-blur-sm border border-cyan-400/30 dark:border-cyan-500/30 hover:from-cyan-400/30 hover:to-blue-500/30 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
            >
              <motion.div
                animate={isOpen ? { rotate: 90 } : { rotate: 0 }}
                transition={{ duration: 0.2 }}
              >
                {!isOpen ? (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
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
                className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400/20 to-blue-500/20 backdrop-blur-sm border border-cyan-400/30 dark:border-cyan-500/30 flex items-center justify-center hover:from-cyan-400/30 hover:to-blue-500/30 transition-all"
                aria-label="Close menu"
              >
                <svg className="w-6 h-6 text-gray-900 dark:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Centered Menu Content */}
            <nav className="flex-1 flex items-center justify-center px-6 py-20">
              <ul className="w-full max-w-sm flex flex-col gap-3">
                {menuItems.map((item, idx) => {
                  const isActive = activeId === item.href.replace('#','')
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <Link
                        href={item.href}
                        ref={idx === 0 ? firstLinkRef : undefined}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={(e) => onLinkClick(e, item.href)}
                        className={`block px-6 py-4 rounded-2xl text-lg font-bold text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 transition-all duration-200 ${
                          isActive 
                            ? 'bg-gradient-to-r from-cyan-400 via-cyan-500 to-blue-500 text-white shadow-2xl shadow-cyan-500/50 scale-105' 
                            : 'text-gray-800 dark:text-gray-200 bg-white/40 dark:bg-gray-800/40 hover:bg-cyan-400/20 dark:hover:bg-cyan-400/20 hover:text-cyan-600 dark:hover:text-cyan-400 hover:scale-105 backdrop-blur-sm'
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
