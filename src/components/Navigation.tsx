'use client'

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>('home')
  const [isScrolled, setIsScrolled] = useState(false)
  const [ballPosition, setBallPosition] = useState({ left: 0, width: 0 })
  const navRef = useRef<HTMLElement | null>(null)
  const linksRef = useRef<{ [key: string]: HTMLElement | null }>({})

  const menuItems = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#experience', label: 'Experience' },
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

    setTimeout(() => {
      const rect = el.getBoundingClientRect()
      const absoluteY = rect.top + window.scrollY
      const offset = headerHeight + 16

      window.scrollTo({
        top: absoluteY - offset,
        behavior: 'smooth'
      })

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
    const onScroll = () => setIsScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Update ball position when activeId changes
  useEffect(() => {
    const updateBallPosition = () => {
      const activeLink = linksRef.current[activeId]
      if (activeLink) {
        const rect = activeLink.getBoundingClientRect()
        const parentRect = activeLink.parentElement?.getBoundingClientRect()
        if (parentRect) {
          setBallPosition({
            left: rect.left - parentRect.left,
            width: rect.width
          })
        }
      }
    }

    updateBallPosition()
    window.addEventListener('resize', updateBallPosition)
    return () => window.removeEventListener('resize', updateBallPosition)
  }, [activeId])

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
      threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
    })

    sections.forEach(sec => observer.observe(sec))
    return () => observer.disconnect()
  }, [headerHeight, menuItems])

  return (
    <>
      <motion.nav
        ref={navRef}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 w-full z-[90] transition-all duration-300 ${isScrolled
            ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-lg'
            : 'bg-transparent'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollWithOffset('home')}
              className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent"
              aria-label="Go to home"
            >
              SE
            </motion.button>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-1 bg-white/40 dark:bg-gray-800/40 backdrop-blur-sm rounded-full px-2 py-2 border border-gray-200/50 dark:border-gray-700/50 shadow-lg relative">
              {/* Single sliding ball - absolutely positioned, only animates transform */}
              <motion.div
                className="absolute h-[calc(100%-16px)] rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 pointer-events-none"
                style={{
                  top: '8px',
                  left: 0,
                  zIndex: 0,
                  boxShadow: '0 0 15px rgba(59, 130, 246, 0.25), 0 0 30px rgba(99, 102, 241, 0.1)'
                }}
                animate={{
                  x: ballPosition.left,
                  width: ballPosition.width,
                  opacity: ballPosition.width > 0 ? 1 : 0
                }}
                transition={{ 
                  type: "tween",
                  duration: 0.3,
                  ease: "easeOut"
                }}
              />
              
              {menuItems.map((item) => {
                const itemId = item.href.replace('#', '')
                const isActive = activeId === itemId
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={(e) => onLinkClick(e, item.href)}
                    ref={(el) => { linksRef.current[itemId] = el }}
                    className="relative z-10 px-4 py-2 rounded-full transition-transform hover:scale-105 active:scale-95"
                  >
                    <span className={`text-sm font-semibold nav-link ${isActive ? 'active' : ''}`}>
                      {item.label}
                    </span>
                  </Link>
                )
              })}
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg bg-white/60 dark:bg-gray-800/60 backdrop-blur-md border border-gray-200/50 dark:border-gray-700/50"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              <svg
                className="w-6 h-6 text-gray-700 dark:text-gray-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[95] md:hidden"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-64 bg-white dark:bg-gray-900 shadow-2xl z-[100] md:hidden"
            >
              <div className="flex flex-col h-full p-6">
                {/* Close Button */}
                <div className="flex justify-end mb-8">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsOpen(false)}
                    className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800"
                    aria-label="Close menu"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </motion.button>
                </div>

                {/* Menu Items */}
                <nav className="flex-1 flex flex-col gap-2">
                  {menuItems.map((item, idx) => {
                    const isActive = activeId === item.href.replace('#', '')
                    return (
                      <motion.div
                        key={item.href}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                      >
                        <Link
                          href={item.href}
                          onClick={(e) => onLinkClick(e, item.href)}
                          className={`block px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 ${isActive
                              ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg'
                              : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                            }`}
                        >
                          {item.label}
                        </Link>
                      </motion.div>
                    )
                  })}
                </nav>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navigation
