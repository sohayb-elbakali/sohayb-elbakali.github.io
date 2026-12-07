'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Briefcase, Award, Code, Code2, Layout, Server, Smartphone, Database, Cloud, ShieldCheck, Wrench, MapPin, Calendar, type LucideIcon } from 'lucide-react'
import {
    SiAmazonaws, SiUdemy, SiHp, SiIbm,
    SiJavascript, SiTypescript, SiPython, SiPhp,
    SiReact, SiNextdotjs, SiTailwindcss, SiSass, SiRedux, SiFramer, SiWordpress,
    SiSpringboot, SiNodedotjs, SiFastapi, SiExpress, SiGraphql,
    SiFlutter, SiExpo,
    SiPostgresql, SiMongodb, SiMysql, SiRedis, SiSupabase, SiPrisma, SiMongoose,
    SiDocker, SiJenkins, SiGithubactions, SiKubernetes, SiVercel, SiMicrosoftazure, SiGooglecloud,
    SiJsonwebtokens, SiFirebase,
    SiGit, SiJira, SiSonarqube, SiApachekafka, SiSocketdotio, SiPostman, SiFigma
} from 'react-icons/si'
import { FaJava, FaKey } from 'react-icons/fa'
import { tones, type Tone } from './theme'

export default function ResumeSection() {
    const education = [
        {
            degree: 'Engineering Degree',
            field: 'Information Systems and Digital Transformation',
            school: 'School of Information Sciences (ESI)',
            period: '2023 - 2026',
            location: 'Rabat, Morocco',
            current: false,
        },
        {
            degree: 'Preparatory Classes (CPGE)',
            field: 'Mathematics & Physics',
            school: 'Moulay Alhassan Center',
            period: '2021 - 2023',
            location: 'Tangier, Morocco',
            current: false,
        },
    ]

    const experience = [
        {
            title: 'End-of-Studies Intern',
            company: 'BlueTalent Consulting',
            period: 'Feb - Jul 2026',
            location: 'Morocco',
            context: 'Contributed to the development of BluePay, a multi-tenant SaaS Payroll and HRIS platform designed for Moroccan businesses.',
            current: false,
            description: [
                'Built the payroll engine covering salary rules, CNSS/AMO contributions, and Personal Income Tax (IR), fully compliant with Moroccan regulations',
                'Helped design the secure multi-tenant architecture with strict tenant data isolation and role-based access control',
                'Ensured quality through TDD, unit testing, code reviews, and SonarQube analysis',
                'Modeled complex business rules with HR and SAP Payroll consultants in an Agile Scrum team',
            ],
            tech: ['Java', 'Spring Boot', 'PostgreSQL', 'Next.js', 'Docker', 'Flyway', 'GitLab CI/CD', 'JUnit', 'Mockito', 'SonarQube'],
        },
        {
            title: 'Full Stack Engineer Intern',
            company: 'Marketing Confort',
            period: 'July - Aug 2025',
            location: 'Fes, Morocco',
            context: 'Architected a modular Vehicle Rental Microservices Ecosystem designed for high availability and cross-platform accessibility.',
            current: false,
            description: [
                'Built a modular Spring Boot microservices system, secured with Keycloak SSO, RBAC, and JWT/OAuth2',
                'Delivered web (Next.js) and mobile (React Native) clients for real-time vehicle reservations',
                'Containerized services with Docker and deployed on AWS (EC2, S3) via Jenkins CI/CD',
            ],
            tech: ['Spring Boot', 'Next.js', 'React Native', 'Keycloak', 'PostgreSQL', 'Docker', 'AWS', 'Jenkins'],
        },
        {
            title: 'Backend Development Intern',
            company: 'Amendis (Veolia Group)',
            period: 'Aug 2024',
            location: 'Tétouan, Morocco',
            context: 'Re-engineered a legacy Complaint Management System into a fully digital, automated workflow.',
            current: false,
            description: [
                'Replaced a manual legacy workflow with a digital system automating client claims from submission to resolution',
                'Built secure PHP/MySQL backend modules on an MVC structure with normalized schemas and optimized SQL queries',
                'Added admin dashboards for real-time ticket tracking, cutting manual workload',
            ],
            tech: ['PHP', 'MySQL', 'MVC', 'SQL Optimization', 'JavaScript', 'HTML/CSS'],
        },
        {
            title: 'Freelance Developer',
            company: 'Self-Employed',
            period: '2023 - 2025',
            location: 'Remote',
            context: 'Designed and built e-commerce websites for small businesses and independent sellers, from custom Next.js storefronts to WordPress shops.',
            current: false,
            description: [
                'Built custom e-commerce storefronts with Next.js and React: product catalogs, search and filters, cart, and checkout flows',
                'Delivered WordPress/WooCommerce shops that clients manage themselves, with custom themes and product management',
                'Made stores fast, mobile-first, and SEO-friendly to help clients get found and convert visitors into buyers',
                'Handled each project end to end, from gathering requirements to deployment, hosting, and ongoing maintenance',
            ],
            tech: ['Next.js', 'React', 'Tailwind CSS', 'WordPress', 'WooCommerce', 'Vercel'],
        },
    ]

    const skills: { category: string; icon: LucideIcon; tone: Tone; items: { name: string; icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }> }[] }[] = [
        { category: 'Languages', icon: Code2, tone: 'blue', items: [
            {name: 'Java 17', icon: FaJava}, {name: 'JavaScript', icon: SiJavascript}, {name: 'TypeScript', icon: SiTypescript}, {name: 'Python', icon: SiPython}, {name: 'PHP', icon: SiPhp}
        ] },
        { category: 'Frontend', icon: Layout, tone: 'cyan', items: [
            {name: 'React', icon: SiReact}, {name: 'Next.js', icon: SiNextdotjs}, {name: 'Tailwind CSS', icon: SiTailwindcss}, {name: 'SCSS', icon: SiSass}, {name: 'Redux', icon: SiRedux}, {name: 'Framer', icon: SiFramer}, {name: 'WordPress', icon: SiWordpress}
        ] },
        { category: 'Backend', icon: Server, tone: 'teal', items: [
            {name: 'Spring Boot', icon: SiSpringboot}, {name: 'Node.js', icon: SiNodedotjs}, {name: 'FastAPI', icon: SiFastapi}, {name: 'Express', icon: SiExpress}, {name: 'GraphQL', icon: SiGraphql}
        ] },
        { category: 'Mobile', icon: Smartphone, tone: 'sky', items: [
            {name: 'React Native', icon: SiReact}, {name: 'Flutter', icon: SiFlutter}, {name: 'Expo', icon: SiExpo}
        ] },
        { category: 'Databases & ORMs', icon: Database, tone: 'navy', items: [
            {name: 'PostgreSQL', icon: SiPostgresql}, {name: 'MongoDB', icon: SiMongodb}, {name: 'MySQL', icon: SiMysql}, {name: 'Redis', icon: SiRedis}, {name: 'Supabase', icon: SiSupabase}, {name: 'Prisma', icon: SiPrisma}, {name: 'Mongoose', icon: SiMongoose}
        ] },
        { category: 'DevOps & Cloud', icon: Cloud, tone: 'brand', items: [
            {name: 'AWS', icon: SiAmazonaws}, {name: 'Azure', icon: SiMicrosoftazure}, {name: 'GCP', icon: SiGooglecloud}, {name: 'Docker', icon: SiDocker}, {name: 'Jenkins', icon: SiJenkins}, {name: 'GitHub Actions', icon: SiGithubactions}, {name: 'Kubernetes', icon: SiKubernetes}, {name: 'Vercel', icon: SiVercel}
        ] },
        { category: 'Security', icon: ShieldCheck, tone: 'blue', items: [
            {name: 'Keycloak', icon: FaKey}, {name: 'JWT/OAuth2', icon: SiJsonwebtokens}, {name: 'RBAC', icon: ShieldCheck}, {name: 'Firebase Auth', icon: SiFirebase}
        ] },
        { category: 'Tools', icon: Wrench, tone: 'teal', items: [
            {name: 'Git', icon: SiGit}, {name: 'Jira', icon: SiJira}, {name: 'SonarQube', icon: SiSonarqube}, {name: 'Kafka', icon: SiApachekafka}, {name: 'Socket.io', icon: SiSocketdotio}, {name: 'Postman', icon: SiPostman}, {name: 'Figma', icon: SiFigma}
        ] },
    ]

    // Official brand colour for each skill logo; anything missing falls back to the site blue.
    const skillColors: Record<string, string> = {
        'Java 17': '#E76F00', JavaScript: '#E5B700', TypeScript: '#3178C6', Python: '#3776AB', PHP: '#777BB4',
        React: '#149ECA', 'Next.js': '#0F172A', 'Tailwind CSS': '#06B6D4', SCSS: '#CC6699', Redux: '#764ABC', Framer: '#0055FF', WordPress: '#21759B',
        'Spring Boot': '#6DB33F', 'Node.js': '#5FA04E', FastAPI: '#009688', Express: '#0F172A', GraphQL: '#E10098',
        'React Native': '#149ECA', Flutter: '#02569B', Expo: '#0F172A',
        PostgreSQL: '#4169E1', MongoDB: '#47A248', MySQL: '#4479A1', Redis: '#DC382D', Supabase: '#3ECF8E', Prisma: '#2D3748', Mongoose: '#880000',
        AWS: '#FF9900', Azure: '#0078D4', GCP: '#4285F4', Docker: '#2496ED', Jenkins: '#D24939', 'GitHub Actions': '#2088FF', Kubernetes: '#326CE5', Vercel: '#0F172A',
        Keycloak: '#4D4D4D', 'JWT/OAuth2': '#D63AFF', RBAC: '#0E6BA8', 'Firebase Auth': '#FFA000',
        Git: '#F05032', Jira: '#0052CC', SonarQube: '#4E9BCD', Kafka: '#231F20', 'Socket.io': '#0F172A', Postman: '#FF6C37', Figma: '#F24E1E',
    }

    const certificates = [
        {
            title: 'AWS Cloud Technical Essentials',
            issuer: 'Amazon Web Services',
            date: 'Mar 2025',
            Icon: SiAmazonaws,
        },
        {
            title: 'React & Node.js Full-Stack',
            issuer: 'Udemy',
            date: 'Nov 2024',
            Icon: SiUdemy,
        },
        {
            title: 'Agile Project Management',
            issuer: 'HP LIFE',
            date: 'Oct 2024',
            Icon: SiHp,
        },
        {
            title: 'Python for Data Science & AI',
            issuer: 'IBM',
            date: '2024',
            Icon: SiIbm,
        },
    ]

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

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <motion.div variants={itemVariants} className="mb-6">
                <h2 className="text-2xl lg:text-3xl font-extrabold text-brand-900 tracking-tight">Resume</h2>
                <div className="section-underline" />
            </motion.div>

            <motion.div variants={itemVariants} className="mb-10">
                <SectionHeading icon={Briefcase} title="Experience" tone="brand" />

                <div className="space-y-4 ml-4 border-l-2 border-brand-100 pl-6">
                    {experience.map((exp) => (
                        <div key={exp.company} className="relative card p-4 sm:p-5">
                            <TimelineDot active={exp.current} />

                            <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
                                <div className="min-w-0">
                                    <h4 className="text-[15px] font-bold text-brand-900">{exp.title}</h4>
                                    <p className="text-sm font-semibold text-brand-600">{exp.company}</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    {exp.current && <CurrentBadge />}
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-brand-50 text-brand-700 text-xs font-semibold tabular-nums">
                                        <Calendar className="w-3 h-3" />
                                        {exp.period}
                                    </span>
                                </div>
                            </div>
                            <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                {exp.location}
                            </p>

                            <p className="text-sm text-slate-600 leading-relaxed mt-3">{exp.context}</p>

                            <ul className="mt-2 space-y-1.5">
                                {exp.description.map((item, i) => (
                                    <li key={i} className="flex items-start gap-2.5 text-[13px] text-slate-600 leading-relaxed">
                                        <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-brand-500 flex-shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="flex flex-wrap gap-1.5 mt-3">
                                {exp.tech.map((tech) => (
                                    <span key={tech} className="chip">{tech}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>

            <motion.div variants={itemVariants} className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-10">
                <div>
                    <SectionHeading icon={GraduationCap} title="Education" tone="teal" />
                    <div className="space-y-3 ml-4 border-l-2 border-brand-100 pl-6">
                        {education.map((edu) => (
                            <div key={edu.degree} className="relative card p-4">
                                <TimelineDot active={edu.current} color="bg-teal-500" />
                                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                                    <h4 className="text-[15px] font-bold text-brand-900">{edu.degree}</h4>
                                    <div className="flex items-center gap-2">
                                        {edu.current && <CurrentBadge />}
                                        <span className="px-2 py-0.5 rounded-md bg-brand-50 text-brand-700 text-xs font-semibold tabular-nums">{edu.period}</span>
                                    </div>
                                </div>
                                <p className="text-sm font-semibold text-brand-600 mt-1">{edu.school}</p>
                                <p className="text-[13px] text-slate-600">{edu.field}</p>
                                <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                                    <MapPin className="w-3 h-3" />
                                    {edu.location}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <SectionHeading icon={Award} title="Certifications" tone="navy" />
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-2.5">
                        {certificates.map((cert) => (
                            <div
                                key={cert.title}
                                className="card card-interactive flex items-center gap-3 px-3.5 py-3"
                            >
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${tones.brand}`}>
                                    <cert.Icon className="w-5 h-5" />
                                </div>
                                <div className="min-w-0">
                                    <h4 className="text-brand-900 text-[13px] font-semibold truncate">{cert.title}</h4>
                                    <p className="text-slate-500 text-xs">{cert.issuer} · {cert.date}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>

            <motion.div variants={itemVariants}>
                <SectionHeading icon={Code} title="Skills" tone="cyan" />

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                    {skills.map((group) => (
                        <div key={group.category} className="card card-interactive p-4">
                            <h4 className="text-brand-900 text-[13px] font-bold mb-3 flex items-center gap-2.5">
                                <span className={`w-8 h-8 rounded-lg flex items-center justify-center ${tones[group.tone]}`}>
                                    <group.icon className="w-4 h-4" />
                                </span>
                                {group.category}
                            </h4>
                            <div className="flex flex-wrap gap-1.5">
                                {group.items.map((skill) => (
                                    <span
                                        key={skill.name}
                                        className="px-2 py-1 bg-white border border-slate-200 hover:border-slate-300 hover:shadow-sm rounded-lg text-[11px] font-medium text-slate-700 transition-all flex items-center gap-1.5"
                                    >
                                        <skill.icon className="w-3.5 h-3.5 text-brand-600" style={{ color: skillColors[skill.name] }} />
                                        {skill.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </motion.div>
    )
}

function SectionHeading({ icon: Icon, title, tone }: { icon: LucideIcon; title: string; tone: Tone }) {
    return (
        <div className="flex items-center gap-3 mb-4">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${tones[tone]}`}>
                <Icon className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-brand-900">{title}</h3>
        </div>
    )
}

function TimelineDot({ active, color = 'bg-brand-500' }: { active: boolean; color?: string }) {
    return (
        <div className={`absolute -left-[31px] top-6 w-3 h-3 rounded-full ring-4 ring-white shadow ${active ? 'bg-brand-400' : color}`} />
    )
}

function CurrentBadge() {
    return (
        <span className="px-1.5 py-0.5 bg-emerald-50 ring-1 ring-inset ring-emerald-200 rounded-md text-[10px] text-emerald-700 font-bold uppercase tracking-wide">
            Current
        </span>
    )
}
