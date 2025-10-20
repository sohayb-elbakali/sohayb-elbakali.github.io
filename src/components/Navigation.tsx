'use client'

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion'

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>('home')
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

  // Measure header height dynamically for accurate offset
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
    const offset = headerHeight + 8 // small breathing space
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

  // Lock body scroll when menu open
  useEffect(() => {
    const root = document.documentElement
    if (isOpen) {
      root.classList.add('overflow-hidden')
      // Focus first link for accessibility
      setTimeout(() => firstLinkRef.current?.focus(), 0)
    } else {
      root.classList.remove('overflow-hidden')
      // Restore focus to toggle button when closing
      setTimeout(() => toggleBtnRef.current?.focus(), 0)
    }
    return () => root.classList.remove('overflow-hidden')
  }, [isOpen])

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Active section highlighting using IntersectionObserver
  useEffect(() => {
    const ids = menuItems.map(m => m.href.replace('#', ''))
    const sections = ids
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el)
    if (sections.length === 0) return

    const observer = new IntersectionObserver((entries) => {
      // Pick the entry most in view
      const visible = entries
        .filter(en => en.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
      if (visible[0]?.target?.id) {
        setActiveId(visible[0].target.id)
      }
    }, {
      root: null,
      // Top offset equals header height so section counts when below header
      rootMargin: `-${headerHeight + 10}px 0px -55% 0px`,
      threshold: [0.25, 0.5, 0.75, 1],
    })

    sections.forEach(sec => observer.observe(sec))
    return () => observer.disconnect()
  }, [headerHeight])

  return (
    <nav ref={navRef} className="fixed top-0 w-full bg-white/60 backdrop-blur-lg dark:bg-gray-900/50 z-50 supports-[backdrop-filter]:bg-white/40 dark:supports-[backdrop-filter]:bg-gray-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold">
              Sohayb El Bakali
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:block">
            <LayoutGroup>
              <div className="ml-6 flex items-center gap-2 p-1 rounded-xl bg-white/30 dark:bg-gray-800/30 border border-gray-200/40 dark:border-gray-700/40">
                {menuItems.map((item) => {
                  const isActive = activeId === item.href.replace('#','')
                  return (
                    <motion.div
                      key={item.href}
                      initial={false}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      className="relative"
                    >
                      <Link
                        href={item.href}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={(e) => onLinkClick(e, item.href)}
                        className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 ${isActive ? 'text-blue-700 dark:text-blue-300' : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100'}`}
                      >
                        {/* Active pill background */}
                        {isActive && (
                          <motion.span
                            layoutId="nav-pill"
                            className="absolute inset-0 rounded-lg bg-blue-600/10"
                            transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                          />
                        )}
                        <span className="relative z-10">{item.label}</span>
                        {/* Animated underline on hover/active */}
                        <motion.span
                          className="absolute left-3 right-3 -bottom-0.5 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                          initial={{ scaleX: 0, opacity: 0 }}
                          animate={{ scaleX: isActive ? 1 : 0, opacity: isActive ? 1 : 0 }}
                          whileHover={{ scaleX: 1, opacity: 1 }}
                          transition={{ duration: 0.25 }}
                          style={{ transformOrigin: 'left' }}
                        />
                      </Link>
                    </motion.div>
                  )
                })}
              </div>
            </LayoutGroup>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              ref={toggleBtnRef}
              onClick={() => setIsOpen(!isOpen)}
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Close main menu' : 'Open main menu'}
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg hover:bg-gray-100/40 dark:hover:bg-gray-800/40 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
            >
              {!isOpen ? (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile overlay + drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              key="overlay"
              className="fixed inset-0 bg-black/40 backdrop-blur-[1px] md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />
            {/* Drawer */}
            <motion.aside
              key="drawer"
              id="mobile-menu"
              className="fixed right-0 top-0 h-full w-72 bg-white dark:bg-gray-900 shadow-xl md:hidden flex flex-col pt-20 pb-6"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              aria-modal="true"
              role="dialog"
            >
              <nav className="px-4 flex-1 overflow-y-auto">
                <motion.ul
                  className="flex flex-col gap-1"
                  initial="hidden"
                  animate="show"
                  exit="hidden"
                  variants={{
                    hidden: { transition: { staggerChildren: 0.05, staggerDirection: -1 } },
                    show: { transition: { delayChildren: 0.05, staggerChildren: 0.07 } },
                  }}
                >
                  {menuItems.map((item, idx) => (
                    <motion.li
                      key={item.href}
                      variants={{ hidden: { opacity: 0, x: 24 }, show: { opacity: 1, x: 0 } }}
                    >
                      <Link
                        href={item.href}
                        ref={idx === 0 ? firstLinkRef : undefined}
                        aria-current={activeId === item.href.replace('#','') ? 'page' : undefined}
                        onClick={(e) => onLinkClick(e, item.href)}
                        className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 ${activeId === item.href.replace('#','') ? 'bg-blue-600/10 text-blue-700 dark:text-blue-300' : 'hover:bg-gray-100/50 dark:hover:bg-gray-800/60'}`}
                      >
                        <div className="flex items-center gap-3">
                          <span className={`inline-block w-2 h-2 rounded-full ${activeId === item.href.replace('#','') ? 'bg-blue-500' : 'bg-gray-300 dark:bg-gray-600'}`} />
                          <span>{item.label}</span>
                        </div>
                      </Link>
                    </motion.li>
                  ))}
                </motion.ul>
              </nav>
              <div className="px-4 text-xs text-gray-500 dark:text-gray-400">
                Tap outside or press Esc to close
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navigation 
 