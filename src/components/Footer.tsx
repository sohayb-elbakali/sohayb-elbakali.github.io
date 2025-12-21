'use client'

import { Github, Linkedin, Mail, Heart } from 'lucide-react'

export default function Footer() {
    const currentYear = new Date().getFullYear()

    const quickLinks = [
        { label: 'About', href: '#about' },
        { label: 'Projects', href: '#projects' },
        { label: 'Experience', href: '#experience' },
        { label: 'Contact', href: '#contact' },
    ]

    return (
        <footer className="relative bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
            <div className="max-w-5xl mx-auto px-6 py-12 pb-24 md:pb-12">
                <div className="grid md:grid-cols-3 gap-8 items-start">

                    {/* Brand */}
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                            Sohayb EL Bakali
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-500 mb-4">
                            Software Engineer building scalable applications with modern technologies.
                        </p>
                        <div className="flex items-center gap-3">
                            <a
                                href="https://github.com/sohayb-elbakali"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-lg text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
                                aria-label="GitHub"
                            >
                                <Github className="w-5 h-5" />
                            </a>
                            <a
                                href="https://linkedin.com/in/sohayb-el-bakali"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-lg text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
                                aria-label="LinkedIn"
                            >
                                <Linkedin className="w-5 h-5" />
                            </a>
                            <a
                                href="mailto:sohaybelbakali@gmail.com"
                                className="p-2 rounded-lg text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
                                aria-label="Email"
                            >
                                <Mail className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
                            Quick Links
                        </h4>
                        <div className="grid grid-cols-2 gap-2">
                            {quickLinks.map((link, index) => (
                                <a
                                    key={index}
                                    href={link.href}
                                    className="text-sm text-gray-500 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Status */}
                    <div className="md:text-right">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/30 rounded-full mb-4">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                            <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                                Open to work
                            </span>
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-500">
                            Rabat, Morocco
                        </p>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                        © {currentYear} Sohayb EL Bakali. All rights reserved.
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-600 flex items-center gap-1">
                        Built with <Heart className="w-3 h-3 text-red-500 fill-current" /> using Next.js & Tailwind
                    </p>
                </div>
            </div>
        </footer>
    )
}
