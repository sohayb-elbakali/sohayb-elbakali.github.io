'use client'

import { useState } from 'react'
import { certificates, education, experience, skillColors, skills } from '@/data/resume'
import { whereUsed } from '@/data/skillUsage'
import type { Project } from '@/data/projects'

const views = ['Experience', 'Skills', 'Education'] as const
type View = (typeof views)[number]

const usage = Object.fromEntries(
    skills.flatMap((group) => group.items.map((skill) => [skill.name, whereUsed(skill.name)]))
)

export default function ResumeSection({ onOpenProject }: { onOpenProject: (project: Project) => void }) {
    const [view, setView] = useState<View>('Experience')
    const [company, setCompany] = useState(experience[0].company)

    const showJob = (name: string) => {
        setCompany(name)
        setView('Experience')
    }

    return (
        <div>
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                <div className="flex flex-wrap items-baseline gap-x-5">
                    <h2 className="rise heading">{view}</h2>
                    {view === 'Skills' && <p className="text-slate-700">Click an underlined skill to see where I used it.</p>}
                </div>
                <div role="group" aria-label="Resume sections" className="flex gap-2">
                    {views.map((name) => (
                        <button
                            key={name}
                            type="button"
                            aria-pressed={name === view}
                            onClick={() => setView(name)}
                            className="key"
                        >
                            {name}
                        </button>
                    ))}
                </div>
            </div>

            <div key={view} className="rise mt-5">
                {view === 'Experience' && <Experience company={company} onSelect={setCompany} />}
                {view === 'Skills' && <Skills onOpenProject={onOpenProject} onShowJob={showJob} />}
                {view === 'Education' && <Education />}
            </div>
        </div>
    )
}

function Experience({ company, onSelect }: { company: string; onSelect: (company: string) => void }) {
    const job = experience.find((j) => j.company === company) ?? experience[0]
    return (
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
            <ul className="grid grid-cols-2 gap-1.5 lg:col-span-4 lg:flex lg:flex-col lg:gap-1">
                {experience.map((j) => {
                    const active = j.company === job.company
                    return (
                        <li key={j.company}>
                            <button
                                type="button"
                                aria-pressed={active}
                                onClick={() => onSelect(j.company)}
                                className={`h-full w-full rounded-md px-3.5 py-3 text-left transition-colors ${active ? 'bg-brand-200' : 'bg-brand-50 lg:bg-transparent hover:bg-brand-50'}`}
                            >
                                <span className="block font-bold leading-snug">{j.company === 'Self-Employed' ? 'Freelance' : j.company}</span>
                                <span className={`mt-0.5 block text-sm text-slate-600`}>{j.period}</span>
                            </button>
                        </li>
                    )
                })}
            </ul>
            <article key={job.company} className="rise lg:col-span-8">
                <h3 className="text-xl font-bold">{job.title}</h3>
                <p className="mt-0.5 font-medium text-brand-600">{job.company}, {job.location}</p>
                <p className="mt-4 text-xl font-medium leading-snug">{job.summary}</p>
                <ul className="mt-4 max-w-[62ch] list-disc space-y-2.5 pl-5 leading-relaxed text-slate-700 marker:text-brand-500">
                    {job.highlights.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <ul className="mt-6 flex flex-wrap gap-1.5">
                    {job.tech.map((tech) => (
                        <li key={tech} className="rounded bg-brand-50 px-2 py-1 text-sm font-medium text-brand-800">{tech}</li>
                    ))}
                </ul>
            </article>
        </div>
    )
}

const uses = (name: string) => usage[name].projects.length + usage[name].jobs.length
const mostUsed = skills
    .flatMap((group) => group.items)
    .sort((a, b) => uses(b.name) - uses(a.name))
    .slice(0, 6)

function Skills({ onOpenProject, onShowJob }: { onOpenProject: (project: Project) => void; onShowJob: (company: string) => void }) {
    const [selected, setSelected] = useState(mostUsed[0].name)
    const { projects, jobs } = usage[selected]

    return (
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
                <h3 className="font-bold">Most used</h3>
                <ul className="mt-2 grid grid-cols-3 gap-2">
                    {mostUsed.map((skill, i) => {
                        const active = skill.name === selected
                        return (
                            <li key={skill.name} className="flip-in" style={{ '--i': i } as React.CSSProperties}>
                                <button
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => setSelected(skill.name)}
                                    className={`flex w-full flex-col items-center gap-1 rounded-md px-0.5 py-3 lg:py-2 transition-colors ${active ? 'bg-brand-200 ring-2 ring-brand-800' : 'bg-brand-50 hover:bg-brand-100'}`}
                                >
                                    <skill.icon className="h-9 w-9 lg:h-8 lg:w-8" style={{ color: skillColors[skill.name] }} />
                                    <span className="mt-1 whitespace-nowrap text-[0.95rem] font-bold leading-tight lg:text-[0.88rem]">{skill.name}</span>
                                    <span className="text-[0.8rem] leading-tight text-slate-600">Used {uses(skill.name)} times</span>
                                </button>
                            </li>
                        )
                    })}
                </ul>

                <div key={selected} aria-live="polite" className="rise mt-3 rounded-md bg-brand-100 px-4 py-3 lg:min-h-[8rem]">
                    <p><strong className="text-lg">{selected}</strong> used in</p>
                    <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 lg:text-[0.92rem] lg:leading-snug">
                        {projects.map((p) => (
                            <button key={p.title} type="button" aria-haspopup="dialog" onClick={() => onOpenProject(p)} className="link">{p.title}</button>
                        ))}
                        {jobs.map((j) => (
                            <button key={j.company} type="button" onClick={() => onShowJob(j.company)} className="link">{j.company === 'Self-Employed' ? 'Freelance work' : j.company}</button>
                        ))}
                    </p>
                </div>
            </div>

            <dl className="lg:col-span-8">
                {skills.map((group) => (
                    <div key={group.category} className="border-t border-slate-200 py-2.5 first:border-t-0 first:pt-0 sm:flex sm:gap-4 lg:py-[0.3rem]">
                        <dt className="font-bold leading-snug sm:w-24 sm:flex-shrink-0 sm:pt-1 lg:text-[0.92rem]">{group.category}</dt>
                        <dd className="mt-1 flex flex-wrap gap-x-1 sm:mt-0">
                            {group.items.map((skill) => {
                                const used = uses(skill.name) > 0
                                const active = skill.name === selected
                                const base = 'flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded px-1.5 text-[0.95rem] font-medium lg:min-h-[1.75rem] lg:text-sm'
                                const label = (
                                    <>
                                        <skill.icon className="h-[1.15rem] w-[1.15rem] flex-shrink-0" style={{ color: active ? '#fff' : skillColors[skill.name] }} />
                                        <span className={used && !active ? 'underline decoration-slate-400 decoration-dotted underline-offset-4' : ''}>{skill.name}</span>
                                    </>
                                )
                                return used ? (
                                    <button key={skill.name} type="button" aria-pressed={active} onClick={() => setSelected(skill.name)} className={`${base} transition-colors ${active ? 'bg-brand-800 text-white' : 'hover:bg-brand-100'}`}>
                                        {label}
                                    </button>
                                ) : (
                                    <span key={skill.name} className={base}>{label}</span>
                                )
                            })}
                        </dd>
                    </div>
                ))}
            </dl>
        </div>
    )
}

function Education() {
    return (
        <div className="grid gap-10 lg:grid-cols-2">
            <ul className="space-y-7">
                {education.map((item) => (
                    <li key={item.degree}>
                        <h3 className="text-xl font-bold">{item.degree}</h3>
                        <p className="mt-1 text-slate-700">{item.field}</p>
                        <p className="mt-1 font-medium text-brand-600">{item.school}</p>
                        <p className="mt-1 text-sm text-slate-600">{item.period}, {item.location}</p>
                    </li>
                ))}
            </ul>
            <div>
                <h3 className="text-xl font-bold">Certifications</h3>
                <ul className="mt-4 space-y-4">
                    {certificates.map((cert) => (
                        <li key={cert.title} className="flex items-center gap-4">
                            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded bg-brand-100 text-brand-800">
                                <cert.Icon className="h-6 w-6" />
                            </span>
                            <div>
                                <h4 className="font-bold leading-snug">{cert.title}</h4>
                                <p className="text-sm text-slate-600">{cert.issuer}, {cert.date}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
