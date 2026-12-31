import { Users, Sparkles, Repeat, Bell, Car, ShoppingCart, Workflow, type LucideIcon } from 'lucide-react'

export interface Project {
    title: string
    headline: string
    problem: string
    solution: string
    highlights: string[]
    categories: string[]
    type: string
    // Full write-up: not shown on the page, but used to link skills to projects.
    context: string
    description: string[]
    tech: string[]
    featured: boolean
    icon: LucideIcon
    images?: string[]
}

export const filters = ['All', 'AI', 'Full Stack', 'Mobile', 'DevOps/Cloud']

export const projects: Project[] = [
    {
        title: 'Peertoo',
        headline: 'Internship search, all in one place',
        problem: 'Students search for internships alone and lose track of deadlines and applications.',
        solution: 'One platform to discover offers, get help from peers and track every application on a Kanban board.',
        highlights: ['Live feed and notifications with Socket.io', 'Full-text search, smart filters and recommendations', 'Secured with JWT, email verification and role-based access'],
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
        headline: 'AI that matches people to jobs',
        problem: 'Recruiters screen CVs by hand, which is slow and easy to get wrong.',
        solution: 'An AI engine compares the meaning of each CV and job description, then ranks the best candidates.',
        highlights: ['Semantic ranking with vector embeddings', 'Instant match scores for recruiters and candidates', 'Analytics dashboards and multi-role accounts'],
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
        headline: 'A marketplace for trading skills',
        problem: 'People have skills to teach and skills to learn, but no simple way to find each other.',
        solution: 'A mobile app where members publish a skill, reserve a session and chat in real time.',
        highlights: ['Spring Boot microservices behind an API gateway', 'Kafka messaging and Redis caching to stay fast under load', 'Flutter app for members, Angular back office for admins'],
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
        tech: ['Spring Boot', 'Angular', 'Flutter', 'MongoDB', 'Kafka', 'Redis', 'Firebase Auth', 'Docker', 'Kubernetes', 'API Gateway'],
        featured: true,
        images: ['/images/skillswap/swap1.webp', '/images/skillswap/swap2.webp'],
    },
    {
        title: 'AI Workflow Automation',
        headline: 'AI agents that handle the busywork',
        problem: 'Teams lose hours every week sorting messages, copying data and writing replies.',
        solution: 'n8n workflows where an AI agent classifies each message, drafts the reply and updates the right tool.',
        highlights: ['Connected to Gmail, Slack, Sheets and CRM', 'Leads and support requests routed to the right person', 'Key data extracted from documents and emails'],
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
        headline: 'Fan alerts that never get lost',
        problem: 'Real-time alerts can disappear when one service in the chain fails.',
        solution: 'A multi-cloud system that records every alert before sending it, so delivery is reliable.',
        highlights: ['Runs across Google Cloud, AWS and Azure', 'Outbox pattern for guaranteed event delivery', 'Easy to extend to SMS and WhatsApp'],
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
        headline: 'Driving schools, run from one app',
        problem: 'Students, instructors and admins have no shared place to manage lessons and exams.',
        solution: 'One platform for scheduling, exam planning and progress tracking, with a mobile app for students.',
        highlights: ['Stripe payments inside the app', 'Real-time chat with instructors', 'Spring Boot and PostgreSQL backend'],
        icon: Car,
        categories: ['Full Stack', 'Mobile'],
        type: 'EdTech SaaS',
        context: 'A comprehensive Driving School Management SaaS that digitizes the interaction between students, instructors, and school administrators.',
        description: [
            'Digitized driving-school operations, connecting students, instructors, and admins in one SaaS platform',
            'Built a Spring Boot/PostgreSQL backend handling complex scheduling, exam planning, and student progress tracking',
            'Shipped a React Native (Expo) student app with Stripe payments and real-time instructor chat',
        ],
        tech: ['Spring Boot', 'React Native', 'Expo', 'TypeScript', 'PostgreSQL', 'Stripe', 'Firebase', 'JPA/Hibernate', 'Docker'],
        featured: false,
        images: ['/images/permis/permis.webp'],
    },
    {
        title: 'E-Commerce Store',
        headline: 'Store updates with zero downtime',
        problem: 'Releasing a new version by hand is slow and can take a store offline.',
        solution: 'An automated pipeline that builds, tests and deploys each version without interrupting shoppers.',
        highlights: ['Jenkins pipeline shipping Docker to AWS EC2', '85%+ test coverage required before release', 'Blue-green deployment'],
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
