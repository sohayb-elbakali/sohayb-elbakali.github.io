import { Bot, Brain, ShieldCheck, Workflow } from 'lucide-react'
import {
    SiAmazonaws, SiUdemy, SiHp, SiIbm,
    SiJavascript, SiTypescript, SiPython, SiPhp,
    SiReact, SiNextdotjs, SiTailwindcss, SiSass, SiRedux, SiFramer, SiWordpress,
    SiSpringboot, SiNodedotjs, SiFastapi, SiExpress, SiGraphql,
    SiFlutter, SiExpo,
    SiPostgresql, SiMongodb, SiMysql, SiRedis, SiSupabase, SiPrisma, SiMongoose,
    SiDocker, SiJenkins, SiGithubactions, SiGitlab, SiKubernetes, SiVercel, SiMicrosoftazure, SiGooglecloud,
    SiJsonwebtokens, SiFirebase,
    SiGit, SiJira, SiJunit5, SiSonarqube, SiApachekafka, SiSocketdotio, SiPostman, SiFigma
} from 'react-icons/si'
import { FaJava, FaKey } from 'react-icons/fa'

export const education = [
    {
        degree: 'Engineering Degree',
        field: 'Information Systems and Digital Transformation',
        school: 'School of Information Sciences (ESI)',
        period: '2023 - 2026',
        location: 'Rabat, Morocco',
    },
    {
        degree: 'Preparatory Classes (CPGE)',
        field: 'Mathematics & Physics',
        school: 'Moulay Alhassan Center',
        period: '2021 - 2023',
        location: 'Tangier, Morocco',
    },
]

// `context` and `description` are the full write-up: not shown on the page,
// but used to link skills to jobs.
export const experience = [
    {
        title: 'End-of-Studies Intern',
        company: 'BlueTalent Consulting',
        summary: 'BluePay, a payroll and HR platform for Moroccan businesses.',
        highlights: [
            'Built the payroll engine: salary rules, CNSS/AMO contributions and income tax, compliant with Moroccan regulations',
            'Helped design secure multi-tenant data isolation and role-based access',
            'Worked test-first, with code reviews and SonarQube',
        ],
        period: 'Feb 2026 – Jul 2026',
        duration: '6 months',
        location: 'Morocco',
        context: 'Contributed to the development of BluePay, a multi-tenant SaaS Payroll and HRIS platform designed for Moroccan businesses.',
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
        summary: 'A vehicle rental platform for web and mobile.',
        highlights: [
            'Built the Spring Boot microservices, secured with Keycloak single sign-on',
            'Delivered Next.js and React Native apps for real-time reservations',
            'Cut API response times by about 30% with faster SQL queries and pagination',
            'Deployed on AWS with Docker and Jenkins',
        ],
        period: 'Jul 2025 – Aug 2025',
        duration: '2 months',
        location: 'Fes, Morocco',
        context: 'Architected a modular Vehicle Rental Microservices Ecosystem designed for high availability and cross-platform accessibility.',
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
        summary: 'A digital replacement for a legacy complaint system.',
        highlights: [
            'Automated client claims from submission to resolution',
            'Built secure PHP/MySQL modules with optimized queries',
            'Added dashboards to track tickets in real time',
        ],
        period: 'Aug 2024',
        duration: '1 month',
        location: 'Tétouan, Morocco',
        context: 'Re-engineered a legacy Complaint Management System into a fully digital, automated workflow.',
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
        summary: 'E-commerce sites for small businesses and independent sellers.',
        highlights: [
            'Built custom Next.js storefronts with catalog, search, cart and checkout',
            'Delivered WooCommerce shops that clients manage themselves',
            'Handled every step, from requirements to hosting and maintenance',
        ],
        period: '2023 – 2025',
        duration: 'Alongside my studies',
        location: 'Remote',
        context: 'Designed and built e-commerce websites for small businesses and independent sellers, from custom Next.js storefronts to WordPress shops.',
        description: [
            'Built custom e-commerce storefronts with Next.js and React: product catalogs, search and filters, cart, and checkout flows',
            'Delivered WordPress/WooCommerce shops that clients manage themselves, with custom themes and product management',
            'Made stores fast, mobile-first, and SEO-friendly to help clients get found and convert visitors into buyers',
            'Handled each project end to end, from gathering requirements to deployment, hosting, and ongoing maintenance',
        ],
        tech: ['Next.js', 'React', 'Tailwind CSS', 'WordPress', 'WooCommerce', 'Vercel'],
    },
]

export const skills: { category: string; items: { name: string; icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }> }[] }[] = [
    { category: 'Backend', items: [
        { name: 'Java 17', icon: FaJava }, { name: 'Spring Boot', icon: SiSpringboot }, { name: 'Node.js', icon: SiNodedotjs }, { name: 'Express', icon: SiExpress }, { name: 'FastAPI', icon: SiFastapi }, { name: 'GraphQL', icon: SiGraphql }, { name: 'Kafka', icon: SiApachekafka }, { name: 'Socket.io', icon: SiSocketdotio }
    ] },
    { category: 'Frontend', items: [
        { name: 'React', icon: SiReact }, { name: 'Next.js', icon: SiNextdotjs }, { name: 'Tailwind CSS', icon: SiTailwindcss }, { name: 'Redux', icon: SiRedux }, { name: 'SCSS', icon: SiSass }, { name: 'Framer', icon: SiFramer }, { name: 'WordPress', icon: SiWordpress }
    ] },
    { category: 'AI & Automation', items: [
        { name: 'AI Agents', icon: Bot }, { name: 'LLM APIs', icon: Brain }, { name: 'n8n', icon: Workflow }
    ] },
    { category: 'Cloud & DevOps', items: [
        { name: 'Docker', icon: SiDocker }, { name: 'AWS', icon: SiAmazonaws }, { name: 'Jenkins', icon: SiJenkins }, { name: 'GitLab CI', icon: SiGitlab }, { name: 'GCP', icon: SiGooglecloud }, { name: 'Azure', icon: SiMicrosoftazure }, { name: 'Kubernetes', icon: SiKubernetes }, { name: 'GitHub Actions', icon: SiGithubactions }, { name: 'Vercel', icon: SiVercel }
    ] },
    { category: 'Databases', items: [
        { name: 'PostgreSQL', icon: SiPostgresql }, { name: 'MongoDB', icon: SiMongodb }, { name: 'MySQL', icon: SiMysql }, { name: 'Redis', icon: SiRedis }, { name: 'Supabase', icon: SiSupabase }, { name: 'Prisma', icon: SiPrisma }, { name: 'Mongoose', icon: SiMongoose }
    ] },
    { category: 'Mobile', items: [
        { name: 'React Native', icon: SiReact }, { name: 'Flutter', icon: SiFlutter }, { name: 'Expo', icon: SiExpo }
    ] },
    { category: 'Languages', items: [
        { name: 'TypeScript', icon: SiTypescript }, { name: 'JavaScript', icon: SiJavascript }, { name: 'Python', icon: SiPython }, { name: 'PHP', icon: SiPhp }
    ] },
    { category: 'Security', items: [
        { name: 'Keycloak', icon: FaKey }, { name: 'JWT/OAuth2', icon: SiJsonwebtokens }, { name: 'RBAC', icon: ShieldCheck }, { name: 'Firebase Auth', icon: SiFirebase }
    ] },
    { category: 'Quality & Tools', items: [
        { name: 'SonarQube', icon: SiSonarqube }, { name: 'JUnit', icon: SiJunit5 }, { name: 'Git', icon: SiGit }, { name: 'Jira', icon: SiJira }, { name: 'Postman', icon: SiPostman }, { name: 'Figma', icon: SiFigma }
    ] },
]

// Official brand colour for each skill logo; anything missing falls back to the site blue.
export const skillColors: Record<string, string> = {
    'Java 17': '#E76F00', JavaScript: '#E5B700', TypeScript: '#3178C6', Python: '#3776AB', PHP: '#777BB4',
    React: '#149ECA', 'Next.js': '#0F172A', 'Tailwind CSS': '#06B6D4', SCSS: '#CC6699', Redux: '#764ABC', Framer: '#0055FF', WordPress: '#21759B',
    'Spring Boot': '#6DB33F', 'Node.js': '#5FA04E', FastAPI: '#009688', Express: '#0F172A', GraphQL: '#E10098',
    'React Native': '#149ECA', Flutter: '#02569B', Expo: '#0F172A',
    PostgreSQL: '#4169E1', MongoDB: '#47A248', MySQL: '#4479A1', Redis: '#DC382D', Supabase: '#3ECF8E', Prisma: '#2D3748', Mongoose: '#880000',
    AWS: '#FF9900', Azure: '#0078D4', GCP: '#4285F4', Docker: '#2496ED', Jenkins: '#D24939', 'GitHub Actions': '#2088FF', Kubernetes: '#326CE5', Vercel: '#0F172A',
    'AI Agents': '#7C3AED', 'LLM APIs': '#D9468F', n8n: '#EA4B71', 'GitLab CI': '#FC6D26', JUnit: '#25A162',
    Keycloak: '#4D4D4D', 'JWT/OAuth2': '#D63AFF', RBAC: '#0E6BA8', 'Firebase Auth': '#FFA000',
    Git: '#F05032', Jira: '#0052CC', SonarQube: '#4E9BCD', Kafka: '#231F20', 'Socket.io': '#0F172A', Postman: '#FF6C37', Figma: '#F24E1E',
}

export const certificates = [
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
