'use client'

import { useState, useEffect } from 'react'
import { Home, User, Code2, FolderGit2, Mail, ArrowUp, Menu, GraduationCap, Briefcase, Award, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const MobileNavigation = () => {
    const [activeId, setActiveId] = useState('home')
    const [showScrollTop, setShowScrollTop] = useState(false)
    const [isMoreOpen, setIsMoreOpen] = useState(false)

    const mainNavItems = [
        { id: 'home', icon: Home, label: 'Home' },
        { id: 'about', icon: User, label: 'About' },
        { id: 'projects', icon: FolderGit2, label: 'Projects' },
        { id: 'contact', icon: Mail, label: 'Contact' },
    ]

    const moreNavItems = [
        { id: 'skills', icon: Code2, label: 'Skills' },
        { id: 'experience', icon: Briefcase, label: 'Experience' },
        { id: 'education', icon: GraduationCap, label: 'Education' },
        { id: 'certificates', icon: Award, label: 'Certificates' },
    ]

    useEffect(() => {
        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 400)
        }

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

        const allItems = [...mainNavItems, ...moreNavItems]
        allItems.forEach((item) => {
            const element = document.getElementById(item.id)
            if (element) observer.observe(element)
        })

        window.addEventListener('scroll', handleScroll)
        return () => {
            observer.disconnect()
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id)
        if (element) {
            const offset = 80
            const bodyRect = document.body.getBoundingClientRect().top
            const elementRect = element.getBoundingClientRect().top
            const elementPosition = elementRect - bodyRect
            const offsetPosition = elementPosition - offset

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            })
            setIsMoreOpen(false)
        }
    }

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    return (
        <>
            {/* Scroll to Top Button */}
            <AnimatePresence>
                {showScrollTop && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        onClick={scrollToTop}
                        className="fixed bottom-24 right-4 z-50 p-3 bg-blue-600 text-white rounded-full shadow-lg shadow-blue-600/30 hover:bg-blue-700 transition-colors md:bottom-8 md:right-8"
                        aria-label="Scroll to top"
                    >
                        <ArrowUp className="w-5 h-5" />
                    </motion.button>
                )}
            </AnimatePresence>

            {/* More Menu Overlay */}
            <AnimatePresence>
                {isMoreOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMoreOpen(false)}
                            className="fixed inset-0 z-40 bg-black/20 dark:bg-black/40 backdrop-blur-sm md:hidden"
                        />
                        <motion.div
                            initial={{ y: '100%', opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: '100%', opacity: 0 }}
                            className="fixed bottom-[72px] left-4 right-4 z-50 bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800 p-4 md:hidden"
                        >
                            <div className="grid grid-cols-4 gap-4">
                                {moreNavItems.map((item) => {
                                    const isActive = activeId === item.id
                                    return (
                                        <button
                                            key={item.id}
                                            onClick={() => scrollToSection(item.id)}
                                            className={`flex flex-col items-center gap-2 p-2 rounded-xl transition-all duration-300 ${isActive
                                                    ? 'text-blue-600 dark:text-blue-500 bg-blue-50 dark:bg-blue-900/20'
                                                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                                                }`}
                                        >
                                            <div className={`p-2 rounded-full ${isActive ? 'bg-blue-100 dark:bg-blue-900/40' : 'bg-gray-100 dark:bg-gray-800'}`}>
                                                <item.icon className="w-5 h-5" />
                                            </div>
                                            <span className="text-[10px] font-medium text-center leading-tight">{item.label}</span>
                                        </button>
                                    )
                                })}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Bottom Navigation Bar - Mobile Only */}
            <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/90 dark:bg-gray-950/90 backdrop-blur-lg border-t border-gray-200 dark:border-gray-800 md:hidden pb-safe">
                <div className="flex items-center justify-around px-2 py-2">
                    {mainNavItems.map((item) => {
                        const isActive = activeId === item.id
                        return (
                            <button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300 ${isActive
                                        ? 'text-blue-600 dark:text-blue-500'
                                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                                    }`}
                            >
                                <item.icon className={`w-6 h-6 ${isActive ? 'fill-current' : ''}`} />
                                <span className="text-[10px] font-medium">{item.label}</span>
                            </button>
                        )
                    })}

                    <button
                        onClick={() => setIsMoreOpen(!isMoreOpen)}
                        className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300 ${isMoreOpen
                                ? 'text-blue-600 dark:text-blue-500'
                                : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                            }`}
                    >
                        {isMoreOpen ? (
                            <X className="w-6 h-6" />
                        ) : (
                            <Menu className="w-6 h-6" />
                        )}
                        <span className="text-[10px] font-medium">More</span>
                    </button>
                </div>
            </div>
        </>
    )
}

export default MobileNavigation
