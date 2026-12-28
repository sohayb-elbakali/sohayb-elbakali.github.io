'use client'

import { useCallback, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ArrowUpRight, Star, Check, Users, Sparkles, Repeat, Bell, Car, ShoppingCart, Workflow, type LucideIcon } from 'lucide-react'
import Image from 'next/image'

const categoryStyles: Record<string, { tag: string; active: string }> = {
    All: { tag: 'bg-slate-100 text-slate-700 ring-slate-200', active: 'bg-brand-800 text-white shadow-sm' },
    AI: { tag: 'bg-teal-50 text-teal-700 ring-teal-200', active: 'bg-teal-600 text-white shadow-sm' },
    'Full Stack': { tag: 'bg-blue-50 text-blue-700 ring-blue-200', active: 'bg-blue-600 text-white shadow-sm' },
    Mobile: { tag: 'bg-cyan-50 text-cyan-700 ring-cyan-200', active: 'bg-cyan-700 text-white shadow-sm' },
    'DevOps/Cloud': { tag: 'bg-sky-50 text-sky-700 ring-sky-200', active: 'bg-sky-600 text-white shadow-sm' },
}

interface Project {
    title: string
    categories: string[]
    type: string
    context: string
    description: string[]
    tech: string[]
    featured: boolean
    icon: LucideIcon
    images?: string[]
}

const filters = ['All', 'AI', 'Full Stack', 'Mobile', 'DevOps/Cloud']

const projects: Project[] = [
    {
        title: 'Peertoo',
        icon: Users,
        categories: ['Full Stack'],
        type: 'Internship Platform',
        context: 'A community-driven internship platform that enables students to discover internship opportunities, collaborate with peers, and manage their application pipeline through a visual Kanban tracker and real-time social interactions.',
        description: [
            'Built a full-stack MERN platform that lets students discover internships, connect with peers, and manage every application in one place',
            'Drove engagement with a real-time community feed featuring posts, comments, reactions, and live notifications powered by Socket.io',
            'Designed a drag-and-drop Kanban tracker with deadline alerts, private notes, and analytics so no application slips through the cracks',
            'Made opportunities easy to find with full-text search, smart filters, bookmarking, and personalized recommendations',
            'Kept the app fast at scale with MongoDB aggregation pipelines, indexing, pagination, and caching',
            'Secured accounts end-to-end with JWT auth, refresh tokens, email verification, rate limiting, lockout protection, and role-based access control',
            'Shipped a responsive, accessible UI (Next.js, Redux Toolkit, Tailwind) with dark mode and mobile-first design',
        ],
        tech: ['Next.js', 'React', 'Redux Toolkit', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Socket.io', 'JWT', 'Tailwind CSS', 'Cloudinary'],
        featured: true,
        images: ['/images/peertoo/peertoo1.webp', '/images/peertoo/peertoo2.webp', '/images/peertoo/peertoo3.webp'],
    },
    {
        title: 'TalentBrains',
        icon: Sparkles,
        categories: ['AI'],
        type: 'AI-Powered Recruitment',
        context: 'An intelligent talent-matching platform that leverages Artificial Intelligence to automate the alignment of candidates with job descriptions.',
        description: [
            'Replaced manual CV screening with an AI matching engine (Python, FastAPI) that uses vector embeddings in Supabase to semantically rank candidates against job descriptions',
            'Gave recruiters and candidates instant fit insight through real-time, bidirectional match scoring',
            'Shipped a clean React/Tailwind UI with analytics dashboards and multi-role authentication',
        ],
        tech: ['React', 'Tailwind CSS', 'Python', 'FastAPI', 'Supabase', 'Vector Embeddings', 'AI/ML APIs'],
        featured: true,
        images: ['/images/talentbrains/landing.webp', '/images/talentbrains/dashboard.webp'],
    },
    {
        title: 'SkillSwap',
        icon: Repeat,
        categories: ['Full Stack', 'Mobile'],
        type: 'Microservices Learning Platform',
        context: 'A collaborative skills-exchange platform built on a distributed Microservices Architecture connecting users for knowledge sharing via a marketplace model.',
        description: [
            'Built a microservices platform (User, Offer, Reservation) on Spring Boot behind an API Gateway for centralized, scalable routing',
            'Kept the marketplace responsive under load with Kafka async messaging between services and Redis caching',
            'Built the user-facing mobile app in Flutter with Firebase Authentication and real-time chat between members',
            'Delivered an Angular back-office for administration and platform management',
        ],
        tech: ['Spring Boot', 'Angular', 'Flutter', 'MongoDB', 'Kafka', 'Redis', 'Firebase Auth', 'Docker', 'API Gateway'],
        featured: true,
        images: ['/images/skillswap/swap1.webp', '/images/skillswap/swap2.webp'],
    },
    {
        title: 'AI Workflow Automation',
        icon: Workflow,
        categories: ['AI', 'DevOps/Cloud'],
        type: 'AI Business Automation',
        context: 'AI-powered n8n workflows that automate repetitive business operations, connecting company tools with large language models to cut manual work and speed up response times.',
        description: [
            'Designed end-to-end n8n workflows that orchestrate AI agents with business tools (Gmail, Slack, Sheets, CRM) to automate tasks that were fully manual before',
            'Automated lead qualification and support triage: incoming messages are classified, summarized, and routed to the right person by an AI agent',
            'Built document and email processing flows that extract key data, draft replies, and update records with no human in the loop',
            'Saved hours of repetitive work each week and shortened response times, turning manual back-office processes into reliable automated pipelines',
        ],
        tech: ['n8n', 'AI Agents', 'LLM APIs', 'Node.js', 'Webhooks', 'REST APIs', 'Docker'],
        featured: false,
        images: ['/images/n8n/cover.webp'],
    },
    {
        title: 'Fan Notification Platform',
        icon: Bell,
        categories: ['DevOps/Cloud', 'Full Stack'],
        type: 'Multi-Cloud Notification System',
        context: 'The project leverages a containerized, event-driven, multi-cloud architecture using GCP for application hosting, Azure for data persistence, and AWS for serverless event processing to deliver reliable real-time fan notifications.',
        description: [
            'Designed a multi-cloud architecture (GCP Cloud Run for hosting, AWS Lambda for event processing, Azure SQL for data) to maximize reliability',
            'Guaranteed no lost notifications with the Outbox Pattern for atomic transactions and reliable event delivery across clouds',
            'Built a centralized notification engine (Node.js, Next.js) that extends easily to new channels like SMS and WhatsApp',
        ],
        tech: ['GCP Cloud Run', 'Azure SQL', 'AWS Lambda', 'Docker', 'Next.js', 'Node.js', 'Outbox Pattern'],
        featured: false,
        images: ['/images/fan-notification/cover.webp'],
    },
    {
        title: 'PermisConnect',
        icon: Car,
        categories: ['Full Stack', 'Mobile'],
        type: 'EdTech SaaS',
        context: 'A comprehensive Driving School Management SaaS that digitizes the interaction between students, instructors, and school administrators.',
        description: [
            'Digitized driving-school operations, connecting students, instructors, and admins in one SaaS platform',
            'Built a Spring Boot/PostgreSQL backend handling complex scheduling, exam planning, and student progress tracking',
            'Shipped a React Native (Expo) student app with Stripe payments and real-time instructor chat',
        ],
        tech: ['Spring Boot', 'React Native', 'Expo', 'PostgreSQL', 'Stripe', 'Firebase', 'JPA/Hibernate', 'Docker'],
        featured: false,
        images: ['/images/permis/permis.webp'],
    },
    {
        title: 'E-Commerce Store',
        icon: ShoppingCart,
        categories: ['Full Stack', 'DevOps/Cloud'],
        type: 'DevOps Automation',
        context: 'A project focused purely on DevOps excellence and Software Quality Assurance for a Spring Boot application.',
        description: [
            'Automated build, test, and deployment with a Jenkins pipeline shipping Docker containers to AWS EC2',
            'Enforced code quality with SonarQube, holding 85%+ test coverage as a release gate',
            'Achieved zero-downtime releases with a blue-green deployment strategy',
        ],
        tech: ['Spring Boot', 'Jenkins', 'Docker', 'AWS EC2', 'SonarQube', 'Linux', 'Git'],
        featured: false,
        images: ['/images/ecommerce/red.webp'],
    },
]

// Shown in place of a screenshot when a project has none.
function ProjectVisual({ Icon, variant = 'card' }: { Icon: LucideIcon; variant?: 'card' | 'modal' }) {
    const box = variant === 'modal' ? 'w-20 h-20' : 'w-12 h-12'
    const glyph = variant === 'modal' ? 'w-9 h-9' : 'w-5 h-5'
    return (
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-brand-50" />
            <div
                className="absolute inset-0 opacity-60"
                style={{
                    backgroundImage: 'radial-gradient(circle, #A6E1FA 1px, transparent 1px)',
                    backgroundSize: '18px 18px',
                }}
            />
            <div className={`relative ${box} rounded-2xl bg-brand-800 shadow-sm flex items-center justify-center transition-transform duration-500 group-hover:scale-105`}>
                <Icon className={`${glyph} text-white`} />
            </div>
        </div>
    )
}

function FeaturedBadge() {
    return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/95 backdrop-blur-md shadow-sm ring-1 ring-brand-200 text-[10px] font-bold uppercase tracking-wider text-brand-700">
            <Star className="w-2.5 h-2.5 fill-brand-600 text-brand-600" />
            Featured
        </span>
    )
}

export default function PortfolioSection() {
    const [activeFilter, setActiveFilter] = useState('All')
    const [selectedProject, setSelectedProject] = useState<Project | null>(null)
    const [currentImageIndex, setCurrentImageIndex] = useState(0)

    const countFor = (filter: string) =>
        filter === 'All' ? projects.length : projects.filter(p => p.categories.includes(filter)).length

    const filteredProjects = activeFilter === 'All'
        ? projects
        : projects.filter(project => project.categories.includes(activeFilter))

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 },
        },
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
    }

    const openProject = (project: Project) => {
        setSelectedProject(project)
        setCurrentImageIndex(0)
    }

    const closeProject = useCallback(() => {
        setSelectedProject(null)
        setCurrentImageIndex(0)
    }, [])

    const imageCount = selectedProject?.images?.length ?? 0

    const nextImage = useCallback(() => {
        if (imageCount > 0) setCurrentImageIndex((prev) => (prev + 1) % imageCount)
    }, [imageCount])

    const prevImage = useCallback(() => {
        if (imageCount > 0) setCurrentImageIndex((prev) => (prev === 0 ? imageCount - 1 : prev - 1))
    }, [imageCount])

    // Keyboard support and background scroll lock while the modal is open
    useEffect(() => {
        if (!selectedProject) return
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') closeProject()
            if (e.key === 'ArrowRight') nextImage()
            if (e.key === 'ArrowLeft') prevImage()
        }
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        window.addEventListener('keydown', onKey)
        return () => {
            document.body.style.overflow = previousOverflow
            window.removeEventListener('keydown', onKey)
        }
    }, [selectedProject, closeProject, nextImage, prevImage])

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <motion.div variants={itemVariants} className="mb-6">
                <h2 className="text-2xl lg:text-3xl font-extrabold text-brand-900 tracking-tight">Portfolio</h2>
                <div className="section-underline" />
                <p className="text-sm text-slate-500 leading-relaxed mt-4 max-w-2xl">
                    Selected projects across AI, full-stack, mobile and cloud. Click a project for details.
                </p>
            </motion.div>

            <motion.div
                variants={itemVariants}
                role="tablist"
                aria-label="Filter projects by category"
                className="flex flex-wrap gap-1.5 mb-6"
            >
                {filters.map((filter) => {
                    const active = activeFilter === filter
                    return (
                        <button
                            key={filter}
                            role="tab"
                            aria-selected={active}
                            onClick={() => setActiveFilter(filter)}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 ${active
                                ? categoryStyles[filter].active
                                : 'bg-white ring-1 ring-slate-200 text-slate-600 hover:text-brand-900 hover:ring-slate-300 hover:shadow-sm'
                                }`}
                        >
                            {filter}
                            <span className={`tabular-nums px-1.5 rounded-full text-[10px] ${active ? 'bg-white/25 text-white' : 'bg-slate-100 text-slate-500'}`}>
                                {countFor(filter)}
                            </span>
                        </button>
                    )
                })}
            </motion.div>

            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                <AnimatePresence mode="popLayout">
                    {filteredProjects.map((project, index) => (
                        <motion.article
                            layout
                            key={project.title}
                            initial={{ opacity: 0, y: 24, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
                            whileHover={{ y: -4 }}
                            transition={{
                                layout: { type: 'spring', stiffness: 350, damping: 30 },
                                type: 'spring',
                                stiffness: 300,
                                damping: 24,
                                delay: index * 0.05,
                            }}
                            onClick={() => openProject(project)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault()
                                    openProject(project)
                                }
                            }}
                            role="button"
                            tabIndex={0}
                            aria-label={`View details for ${project.title}`}
                            className="group relative flex flex-col overflow-hidden card hover:border-brand-200 hover:shadow-[0_20px_40px_-18px_rgba(14, 107, 168, 0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60 transition-[border-color,box-shadow] duration-300 cursor-pointer"
                        >
                            <div className="card-shine" />

                            <div className="aspect-[16/9] bg-slate-100 relative overflow-hidden border-b border-slate-100">
                                {project.images && project.images.length > 0 ? (
                                    <Image
                                        src={project.images[0]}
                                        alt={`${project.title} screenshot`}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                                        loading="lazy"
                                    />
                                ) : (
                                    <ProjectVisual Icon={project.icon} variant="card" />
                                )}

                                {project.featured && (
                                    <div className="absolute top-2.5 left-2.5 z-10">
                                        <FeaturedBadge />
                                    </div>
                                )}
                            </div>

                            <div className="flex flex-col flex-1 p-4">
                                <div className="flex items-center gap-2 mb-1.5">
                                    <span className="w-6 h-6 rounded-md bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100 flex items-center justify-center flex-shrink-0">
                                        <project.icon className="w-3.5 h-3.5" />
                                    </span>
                                    <p className="text-[10px] font-bold uppercase tracking-wider text-brand-600 truncate">
                                        {project.type}
                                    </p>
                                </div>
                                <h3 className="text-base font-bold text-brand-900 mb-1.5 tracking-tight">
                                    {project.title}
                                </h3>
                                <p className="text-slate-500 text-xs leading-relaxed line-clamp-2 mb-3">
                                    {project.context}
                                </p>

                                <div className="flex flex-wrap gap-1 mb-3">
                                    {project.tech.slice(0, 3).map((tech) => (
                                        <span key={tech} className="chip !text-[10px]">
                                            {tech}
                                        </span>
                                    ))}
                                    {project.tech.length > 3 && (
                                        <span className="chip !text-[10px] !text-slate-500">
                                            +{project.tech.length - 3}
                                        </span>
                                    )}
                                </div>

                                <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-end">
                                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 group-hover:text-brand-600 transition-colors">
                                        View details
                                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                    </span>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </AnimatePresence>
            </motion.div>

            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                        onClick={closeProject}
                    >
                        <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" />

                        <motion.div
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="project-modal-title"
                            initial={{ scale: 0.95, y: 24, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.97, y: 12, opacity: 0, transition: { duration: 0.18 } }}
                            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl shadow-2xl shadow-slate-900/20"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={closeProject}
                                aria-label="Close project details"
                                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/95 backdrop-blur-md shadow-md ring-1 ring-slate-200 flex items-center justify-center text-slate-600 hover:text-brand-700 hover:ring-brand-200 transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>

                            <div className="relative aspect-video bg-slate-100 flex items-center justify-center border-b border-slate-200">
                                {selectedProject.images && selectedProject.images.length > 0 ? (
                                    <>
                                        <Image
                                            key={selectedProject.images[currentImageIndex]}
                                            src={selectedProject.images[currentImageIndex]}
                                            alt={`${selectedProject.title} screenshot ${currentImageIndex + 1}`}
                                            fill
                                            sizes="(max-width: 1024px) 100vw, 768px"
                                            className="object-contain"
                                            quality={85}
                                        />

                                        {selectedProject.images.length > 1 && (
                                            <>
                                                <button
                                                    onClick={prevImage}
                                                    aria-label="Previous screenshot"
                                                    className="absolute left-4 w-10 h-10 rounded-full bg-white/95 backdrop-blur-md shadow-md ring-1 ring-slate-200 flex items-center justify-center text-slate-700 hover:text-brand-600 transition-colors"
                                                >
                                                    <ChevronLeft className="w-5 h-5" />
                                                </button>
                                                <button
                                                    onClick={nextImage}
                                                    aria-label="Next screenshot"
                                                    className="absolute right-4 w-10 h-10 rounded-full bg-white/95 backdrop-blur-md shadow-md ring-1 ring-slate-200 flex items-center justify-center text-slate-700 hover:text-brand-600 transition-colors"
                                                >
                                                    <ChevronRight className="w-5 h-5" />
                                                </button>
                                                <span className="absolute bottom-4 right-4 px-2 py-1 rounded-full bg-white/95 shadow-sm ring-1 ring-slate-200 text-[11px] font-semibold text-slate-700 tabular-nums">
                                                    {currentImageIndex + 1} / {selectedProject.images.length}
                                                </span>
                                            </>
                                        )}
                                    </>
                                ) : (
                                    <ProjectVisual Icon={selectedProject.icon} variant="modal" />
                                )}

                                {selectedProject.featured && (
                                    <div className="absolute top-4 left-4 z-10">
                                        <FeaturedBadge />
                                    </div>
                                )}
                            </div>

                            {selectedProject.images && selectedProject.images.length > 1 && (
                                <div className="flex gap-2 px-5 sm:px-6 pt-4">
                                    {selectedProject.images.map((src, idx) => (
                                        <button
                                            key={src}
                                            onClick={() => setCurrentImageIndex(idx)}
                                            aria-label={`Show screenshot ${idx + 1}`}
                                            className={`relative w-16 aspect-video rounded overflow-hidden border transition-all ${idx === currentImageIndex
                                                ? 'border-brand-500 ring-2 ring-brand-200 opacity-100'
                                                : 'border-slate-200 opacity-60 hover:opacity-100'
                                                }`}
                                        >
                                            <Image src={src} alt="" fill sizes="80px" className="object-cover object-top" />
                                        </button>
                                    ))}
                                </div>
                            )}

                            <div className="p-5 sm:p-6">
                                <p className="text-[11px] font-bold uppercase tracking-wider text-brand-600 mb-2">
                                    {selectedProject.type}
                                </p>
                                <h2 id="project-modal-title" className="text-xl sm:text-2xl font-extrabold text-brand-900 tracking-tight mb-2.5">
                                    {selectedProject.title}
                                </h2>
                                <div className="flex flex-wrap gap-1.5 mb-5">
                                    {selectedProject.categories.map((cat) => (
                                        <span key={cat} className={`px-2.5 py-0.5 rounded-full ring-1 ring-inset text-[11px] font-semibold ${categoryStyles[cat]?.tag ?? categoryStyles.All.tag}`}>
                                            {cat}
                                        </span>
                                    ))}
                                </div>

                                <section className="mb-6">
                                    <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">Overview</h3>
                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        {selectedProject.context}
                                    </p>
                                </section>

                                <section className="mb-6">
                                    <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">Key Contributions</h3>
                                    <ul className="space-y-2">
                                        {selectedProject.description.map((item, i) => (
                                            <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed">
                                                <span className="mt-0.5 w-5 h-5 rounded-full bg-brand-50 ring-1 ring-inset ring-brand-200 flex items-center justify-center flex-shrink-0">
                                                    <Check className="w-3 h-3 text-brand-600" strokeWidth={3} />
                                                </span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </section>

                                <section>
                                    <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">Tech Stack</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedProject.tech.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-2.5 py-1 bg-brand-50 ring-1 ring-inset ring-brand-100 rounded-lg text-xs font-medium text-brand-700"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </section>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    )
}
