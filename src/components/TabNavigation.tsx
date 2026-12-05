'use client'

import { useId } from 'react'
import { motion } from 'framer-motion'
import { User, FileText, LayoutGrid, Send } from 'lucide-react'

interface TabNavigationProps {
    activeTab: string
    setActiveTab: (tab: string) => void
}

const tabs = [
    { id: 'about', label: 'About', icon: User },
    { id: 'resume', label: 'Resume', icon: FileText },
    { id: 'portfolio', label: 'Portfolio', icon: LayoutGrid },
    { id: 'contact', label: 'Contact', icon: Send },
]

export default function TabNavigation({ activeTab, setActiveTab }: TabNavigationProps) {
    // The page renders this twice (mobile + desktop). A shared layoutId would make
    // Framer Motion show the highlight in only one of them, so each gets its own.
    const highlightId = `activeTab-${useId()}`
    return (
        <nav className="flex items-center justify-center lg:justify-end">
            <div className="flex gap-1 p-1 bg-slate-100/90 border border-slate-200/70 rounded-2xl w-full sm:w-auto">
                {tabs.map((tab) => {
                    const active = activeTab === tab.id
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            aria-current={active ? 'page' : undefined}
                            className={`relative flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 text-sm font-semibold rounded-xl transition-colors duration-300 ${active ? 'text-white' : 'text-slate-500 hover:text-brand-900'
                                }`}
                        >
                            {active && (
                                <motion.span
                                    className="absolute inset-0 rounded-xl bg-brand-800 shadow-sm"
                                    layoutId={highlightId}
                                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                />
                            )}
                            <tab.icon className="relative w-4 h-4 hidden sm:block" />
                            <span className="relative">{tab.label}</span>
                        </button>
                    )
                })}
            </div>
        </nav>
    )
}
