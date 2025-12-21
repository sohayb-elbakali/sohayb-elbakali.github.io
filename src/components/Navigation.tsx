'use client'

import { useEffect, useState } from 'react'
import { useTheme } from './ThemeProvider'
import { Moon, Sun, Menu, X } from 'lucide-react'

const Navigation = () => {
    const { theme, toggleTheme, mounted } = useTheme()
    const [activeId, setActiveId] = useState<string>('home')
    const [isOpen, setIsOpen] = useState(false)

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
            const offset = 80
            const bodyRect = document.body.getBoundingClientRect().top
            const elementRect = element.getBoundingClientRect().top
            const elementPosition = elementRect - bodyRect
            const offsetPosition = elementPosition - offset

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            })
        }
        setIsOpen(false)
    }

    if (!mounted) return null

    return (
        <>
            <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-gray-950/95 backdrop-blur-sm border-b border-gray-100 dark:border-gray-900">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="flex items-center justify-between h-16">

                        {/* Logo */}
                        <button
                            onClick={() => scrollToSection('#home')}
                            className="text-lg font-semibold text-gray-900 dark:text-white"
                        >
                            Sohayb <span className="text-blue-600">EL Bakali</span>
                        </button>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex items-center gap-1">
                            {menuItems.map((item) => {
                                const isActive = activeId === item.href.replace('#', '')
                                return (
                                    <button
                                        key={item.href}
                                        onClick={() => scrollToSection(item.href)}
                                        className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${isActive
                                                ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                                                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-900'
                                            }`}
                                    >
                                        {item.label}
                                    </button>
                                )
                            })}

                            {/* Theme Toggle */}
                            <button
                                onClick={toggleTheme}
                                className="ml-2 w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                                aria-label="Toggle theme"
                            >
                                {theme === 'dark' ? (
                                    <Sun className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                                ) : (
                                    <Moon className="w-4 h-4 text-gray-600" />
                                )}
                            </button>
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden flex items-center gap-2">
                            <button
                                onClick={toggleTheme}
                                className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                                aria-label="Toggle theme"
                            >
                                {theme === 'dark' ? (
                                    <Sun className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                                ) : (
                                    <Moon className="w-4 h-4 text-gray-600" />
                                )}
                            </button>

                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                                aria-label="Toggle menu"
                            >
                                {isOpen ? (
                                    <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                                ) : (
                                    <Menu className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden border-t border-gray-100 dark:border-gray-900 bg-white/95 dark:bg-gray-950/95 backdrop-blur-sm">
                        <div className="px-4 py-3 space-y-1">
                            {menuItems.map((item) => {
                                const isActive = activeId === item.href.replace('#', '')
                                return (
                                    <button
                                        key={item.href}
                                        onClick={() => scrollToSection(item.href)}
                                        className={`block w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
                                                ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                                                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-900'
                                            }`}
                                    >
                                        {item.label}
                                    </button>
                                )
                            })}
                        </div>
                    </div>
                )}
            </nav>

            {/* Spacer */}
            <div className="h-16" />
        </>
    )
}

export default Navigation
