import Image from 'next/image'
import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react'

const contacts = [
    { icon: Mail, label: 'Email', value: 'sohaybelbakali@gmail.com', href: 'mailto:sohaybelbakali@gmail.com' },
    { icon: Phone, label: 'Phone', value: '+212 638 742 555', href: 'tel:+212638742555' },
]

const profiles = [
    { icon: Github, label: 'GitHub', href: 'https://github.com/sohayb-elbakali' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/sohayb-el-bakali' },
]

export default function Sidebar() {
    return (
        <aside className="flex items-center gap-5 border-brand-100 bg-brand-50 p-5 sm:px-8 lg:fixed lg:inset-y-0 lg:left-0 lg:w-[18.75rem] lg:flex-col lg:items-stretch lg:gap-0 lg:overflow-y-auto lg:border-r lg:p-5">
            <div className="portrait relative h-24 w-24 flex-shrink-0 rounded-full lg:mx-auto lg:mt-3 lg:h-40 lg:w-40">
                <div className="absolute inset-0 overflow-hidden rounded-full">
                    <Image
                        src="/profile.webp"
                        alt="Portrait of Sohayb El Bakali"
                        fill
                        priority
                        sizes="(max-width: 1024px) 96px, 200px"
                        className="object-cover object-[50%_15%]"
                    />
                </div>
                <p className="absolute -bottom-3 left-1/2 hidden -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-white px-3 py-1 text-sm font-semibold shadow-md lg:flex">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Open to work
                </p>
            </div>

            <div className="min-w-0 lg:flex lg:flex-1 lg:flex-col lg:pt-8">
                <div className="lg:text-center">
                    <h1 className="display text-2xl leading-[1.05] sm:text-3xl">Sohayb El&nbsp;Bakali</h1>
                    <p className="mt-2 text-[0.95rem] font-semibold text-brand-700">Software Engineer, Full Stack &amp; AI</p>
                    <p className="mt-1.5 hidden items-center gap-1.5 text-sm text-slate-600 lg:flex lg:justify-center">
                        <MapPin aria-hidden className="h-4 w-4 flex-shrink-0" />
                        Rabat, Morocco
                    </p>
                    <p className="mt-2 flex items-center gap-2 text-sm text-slate-700 lg:hidden">
                        <span className="h-2 w-2 flex-shrink-0 rounded-full bg-emerald-500" />
                        Open to work in Rabat, Morocco
                    </p>
                </div>

                {/* On phones the Contact tab shows these instead. */}
                <div className="mt-auto hidden pt-4 lg:block">
                    <ul className="space-y-1.5">
                        {contacts.map((c) => (
                            <li key={c.label}>
                                <a href={c.href} aria-label={`${c.label}: ${c.value}`} className="group flex items-center gap-3 text-sm font-medium">
                                    <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-md bg-brand-200 transition-colors group-hover:bg-brand-800 group-hover:text-white">
                                        <c.icon className="h-4 w-4" />
                                    </span>
                                    {c.value}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-3 grid grid-cols-2 gap-2 pb-1">
                        {profiles.map((p) => (
                            <a key={p.label} href={p.href} target="_blank" rel="noopener noreferrer" className="key justify-center">
                                <p.icon aria-hidden className="h-4 w-4" />
                                {p.label}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </aside>
    )
}
