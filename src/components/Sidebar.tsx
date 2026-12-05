'use client'

import { Mail, Phone, MapPin, Github, Linkedin, type LucideIcon } from 'lucide-react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { tones, type Tone } from './theme'

const contacts: { icon: LucideIcon; label: string; value: string; href?: string; tone: Tone }[] = [
    { icon: Mail, label: 'Email', value: 'sohaybelbakali@gmail.com', href: 'mailto:sohaybelbakali@gmail.com', tone: 'brand' },
    { icon: Phone, label: 'Phone', value: '+212 638 742 555', href: 'tel:+212638742555', tone: 'teal' },
    { icon: MapPin, label: 'Location', value: 'Rabat, Morocco', tone: 'sky' },
]

export default function Sidebar() {
    return (
        <motion.aside
            className="card !rounded-3xl overflow-hidden"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="h-24 bg-brand-900 relative">
                <div
                    className="absolute inset-0 opacity-30"
                    style={{
                        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.7) 1px, transparent 1px)',
                        backgroundSize: '14px 14px',
                    }}
                />
            </div>

            <div className="flex flex-col items-center px-6 lg:px-8 pb-6 lg:pb-8 -mt-16">
                <motion.div
                    className="relative mb-6"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                >
                    <div className="p-1 rounded-[1.75rem] bg-white shadow-sm">
                        <div className="relative w-32 h-32 lg:w-36 lg:h-36 rounded-3xl overflow-hidden bg-slate-100">
                            <Image
                                src="/profile.webp"
                                alt="Sohayb El Bakali"
                                fill
                                sizes="(max-width: 1024px) 128px, 144px"
                                priority
                                className="object-cover"
                            />
                        </div>
                    </div>
                    <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2">
                        <div className="flex items-center gap-1.5 px-3 py-1 bg-white border border-emerald-200 rounded-full shadow-sm whitespace-nowrap">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                            <span className="text-[10px] text-emerald-700 font-semibold">Available</span>
                        </div>
                    </div>
                </motion.div>

                <motion.h1
                    className="text-xl lg:text-2xl font-extrabold text-brand-900 text-center tracking-tight mb-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.4 }}
                >
                    Sohayb El Bakali
                </motion.h1>

                <motion.div
                    className="mb-6"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35, duration: 0.4 }}
                >
                    <span className="inline-block px-4 py-1.5 bg-brand-50 ring-1 ring-inset ring-brand-100 rounded-full text-xs font-semibold text-brand-700">
                        Software Engineer
                    </span>
                </motion.div>

                <div className="w-full h-px bg-slate-100 mb-5" />

                <motion.div
                    className="w-full space-y-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.4 }}
                >
                    {contacts.map((c) => {
                        const Wrapper = c.href ? 'a' : 'div'
                        return (
                            <Wrapper key={c.label} href={c.href} className="flex items-center gap-3 group">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${tones[c.tone]}`}>
                                    <c.icon className="w-[18px] h-[18px]" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">{c.label}</p>
                                    <p className={`text-sm font-medium text-slate-700 truncate ${c.href ? 'group-hover:text-brand-600 transition-colors' : ''}`}>
                                        {c.value}
                                    </p>
                                </div>
                            </Wrapper>
                        )
                    })}
                </motion.div>

                <div className="w-full h-px bg-slate-100 my-5" />

                <motion.div
                    className="w-full grid grid-cols-2 gap-2.5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.4 }}
                >
                    <a
                        href="https://github.com/sohayb-elbakali"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub profile"
                        className="h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center gap-2 text-sm font-semibold hover:bg-slate-700 hover:-translate-y-0.5 transition-all shadow-sm"
                    >
                        <Github className="w-4 h-4" />
                        GitHub
                    </a>
                    <a
                        href="https://linkedin.com/in/sohayb-el-bakali"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn profile"
                        className="h-10 rounded-xl bg-[#0A66C2] text-white flex items-center justify-center gap-2 text-sm font-semibold hover:bg-[#004182] hover:-translate-y-0.5 transition-all shadow-sm"
                    >
                        <Linkedin className="w-4 h-4" />
                        LinkedIn
                    </a>
                </motion.div>
            </div>
        </motion.aside>
    )
}
