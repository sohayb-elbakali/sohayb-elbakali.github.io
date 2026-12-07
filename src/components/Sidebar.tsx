'use client'

import { Mail, Phone, MapPin, Github, Linkedin, ArrowUpRight, type LucideIcon } from 'lucide-react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { tones, type Tone } from './theme'

const contacts: { icon: LucideIcon; label: string; value: string; href: string; tone: Tone }[] = [
    { icon: Mail, label: 'Email', value: 'sohaybelbakali@gmail.com', href: 'mailto:sohaybelbakali@gmail.com', tone: 'brand' },
    { icon: Phone, label: 'Phone', value: '+212 638 742 555', href: 'tel:+212638742555', tone: 'teal' },
]

export default function Sidebar() {
    return (
        <motion.aside
            className="card !rounded-3xl overflow-hidden lg:max-h-full lg:overflow-y-auto"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
        >
            {/* Cover */}
            <div className="h-28 relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600">
                <div className="absolute -top-10 -right-8 w-40 h-40 rounded-full bg-brand-400/40 blur-3xl" />
                <div className="absolute -bottom-12 -left-6 w-36 h-36 rounded-full bg-teal-400/30 blur-3xl" />
                <div
                    className="absolute inset-0 opacity-25"
                    style={{
                        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
                        backgroundSize: '16px 16px',
                        maskImage: 'linear-gradient(to bottom, black, transparent)',
                        WebkitMaskImage: 'linear-gradient(to bottom, black, transparent)',
                    }}
                />
            </div>

            <div className="flex flex-col items-center px-6 lg:px-7 pb-6 lg:pb-7 -mt-16">
                {/* Photo */}
                <motion.div
                    className="relative mb-5"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                >
                    <div className="p-[3px] rounded-[1.85rem] bg-gradient-to-br from-brand-300 via-white to-teal-300 shadow-lg shadow-brand-900/20">
                        <div className="p-1 rounded-[1.7rem] bg-white">
                            <div className="relative w-28 h-28 lg:w-32 lg:h-32 rounded-3xl overflow-hidden bg-slate-100">
                                <Image
                                    src="/profile.webp"
                                    alt="Sohayb El Bakali"
                                    fill
                                    sizes="(max-width: 1024px) 112px, 128px"
                                    priority
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2">
                        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-white ring-1 ring-emerald-200 rounded-full shadow-sm whitespace-nowrap">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                            <span className="text-[10px] text-emerald-700 font-semibold">Open to work</span>
                        </div>
                    </div>
                </motion.div>

                {/* Identity */}
                <motion.div
                    className="text-center mb-5"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.4 }}
                >
                    <h1 className="text-xl lg:text-2xl font-extrabold text-brand-900 tracking-tight">
                        Sohayb El Bakali
                    </h1>
                    <p className="mt-1 text-sm font-semibold bg-gradient-to-r from-brand-600 to-teal-600 bg-clip-text text-transparent">
                        Software Engineer · Full Stack & AI
                    </p>
                    <p className="mt-2 inline-flex items-center gap-1 text-xs text-slate-500">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        Rabat, Morocco
                    </p>
                </motion.div>

                {/* Contact: desktop only. On phones the Contact tab shows it instead, so it never appears twice. */}
                <div className="hidden lg:block w-full">
                    <div className="w-full h-px bg-slate-100 mb-5" />

                    <motion.div
                        className="w-full space-y-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.45, duration: 0.4 }}
                    >
                        {contacts.map((c) => (
                            <a
                                key={c.label}
                                href={c.href}
                                className="flex items-center gap-3 p-2 -mx-2 rounded-xl group hover:bg-slate-50 transition-colors"
                            >
                                <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${tones[c.tone]}`}>
                                    <c.icon className="w-4 h-4" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">{c.label}</p>
                                    <p className="text-[13px] font-medium text-slate-700 truncate group-hover:text-brand-600 transition-colors">
                                        {c.value}
                                    </p>
                                </div>
                                <ArrowUpRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-brand-500 transition-colors" />
                            </a>
                        ))}
                    </motion.div>

                    <motion.div
                        className="w-full grid grid-cols-2 gap-2.5 mt-4"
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
            </div>
        </motion.aside>
    )
}
