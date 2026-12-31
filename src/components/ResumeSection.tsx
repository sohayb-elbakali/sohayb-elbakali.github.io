'use client'

import { useEffect, useRef, useState } from 'react'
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
    const [targetJob, setTargetJob] = useState<string | null>(null)

    const showJob = (name: string) => {
        setTargetJob(name)
        setView('Experience')
    }

    return (
        <div>
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                <div className="flex flex-wrap items-baseline gap-x-5">
                    <h2 className="rise heading">{view}</h2>
                    {view === 'Skills' && <p className="text-slate-700">Pick a skill to see where I used it.</p>}
                </div>
                <div role="group" aria-label="Resume sections" className="flex gap-2">
                    {views.map((name) => (
                        <button
                            key={name}
                            type="button"
                            aria-pressed={name === view}
                            onClick={() => {
                                setTargetJob(null)
                                setView(name)
                            }}
                            className="key"
                        >
                            {name}
                        </button>
                    ))}
                </div>
            </div>

            <div key={view} className="rise mt-5">
                {view === 'Experience' && <Experience target={targetJob} />}
                {view === 'Skills' && <Skills onOpenProject={onOpenProject} onShowJob={showJob} />}
                {view === 'Education' && <Education />}
            </div>
        </div>
    )
}

function Experience({ target }: { target: string | null }) {
    const targetRef = useRef<HTMLLIElement>(null)

    // Arriving from a skill: go straight to that job.
    useEffect(() => {
        targetRef.current?.scrollIntoView({ block: 'start' })
    }, [])

    return (
        <ol>
            {experience.map((job) => (
                <li
                    key={job.company}
                    ref={job.company === target ? targetRef : undefined}
                    className="scroll-mt-24 lg:grid lg:grid-cols-12 lg:gap-8"
                >
                    <div className="lg:col-span-3 lg:pt-0.5">
                        <p className="text-lg font-bold leading-snug">{job.period}</p>
                        <p className="text-sm text-slate-600">{job.duration}</p>
                    </div>
                    <article className="relative mt-3 border-l-2 border-brand-300 pb-10 pl-6 lg:col-span-9 lg:mt-0 lg:pl-8">
                        <span aria-hidden className="absolute -left-[0.5rem] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-brand-500" />
                        <h3 className="text-xl font-bold leading-snug">{job.title}</h3>
                        <p className="mt-0.5 font-medium text-brand-600">{job.company}, {job.location}</p>
                        <p className="mt-3 text-lg font-medium leading-snug">{job.summary}</p>
                        <ul className="mt-3 max-w-[62ch] list-disc space-y-1.5 pl-5 leading-relaxed text-slate-700 marker:text-brand-500">
                            {job.highlights.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                        <ul className="mt-4 flex flex-wrap gap-1.5">
                            {job.tech.map((tech) => (
                                <li key={tech} className="rounded bg-brand-50 px-2 py-1 text-sm font-medium text-brand-800">{tech}</li>
                            ))}
                        </ul>
                    </article>
                </li>
            ))}
        </ol>
    )
}

function Skills({ onOpenProject, onShowJob }: { onOpenProject: (project: Project) => void; onShowJob: (company: string) => void }) {
    const [selected, setSelected] = useState<string | null>('Spring Boot')

    return (
        <ul className="grid items-start gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((group) => {
                const open = group.items.find((skill) => skill.name === selected)
                return (
                    <li key={group.category} className="border-t-2 border-brand-300 pt-3">
                        <h3 className="text-lg font-bold">{group.category}</h3>
                        <ul className="mt-2.5 flex flex-wrap gap-1.5">
                            {group.items.map((skill) => {
                                const active = skill.name === selected
                                const used = usage[skill.name].projects.length + usage[skill.name].jobs.length > 0
                                const base = 'flex min-h-[2.5rem] items-center gap-2 whitespace-nowrap rounded-md px-2.5 text-[0.95rem] font-medium lg:min-h-[2.1rem]'
                                const label = (
                                    <>
                                        <skill.icon aria-hidden className="h-5 w-5 flex-shrink-0" style={{ color: active ? '#fff' : skillColors[skill.name] }} />
                                        {skill.name}
                                    </>
                                )
                                return (
                                    <li key={skill.name}>
                                        {used ? (
                                            <button
                                                type="button"
                                                aria-pressed={active}
                                                onClick={() => setSelected(active ? null : skill.name)}
                                                className={`${base} transition-colors ${active ? 'bg-brand-800 text-white' : 'bg-brand-100 hover:bg-brand-200'}`}
                                            >
                                                {label}
                                            </button>
                                        ) : (
                                            <span className={`${base} text-slate-700 ring-1 ring-inset ring-slate-200`}>{label}</span>
                                        )}
                                    </li>
                                )
                            })}
                        </ul>
                        <div aria-live="polite">
                            {open && (
                                <p key={open.name} className="rise mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[0.95rem]">
                                    <span className="text-slate-600">Used in</span>
                                    {usage[open.name].jobs.map((j) => (
                                        <button key={j.company} type="button" onClick={() => onShowJob(j.company)} className="link">{j.company === 'Self-Employed' ? 'Freelance work' : j.company}</button>
                                    ))}
                                    {usage[open.name].projects.map((p) => (
                                        <button key={p.title} type="button" aria-haspopup="dialog" onClick={() => onOpenProject(p)} className="link">{p.title}</button>
                                    ))}
                                </p>
                            )}
                        </div>
                    </li>
                )
            })}
        </ul>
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
