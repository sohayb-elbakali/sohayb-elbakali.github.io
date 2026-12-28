'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { filters, projects, type Project } from '@/data/projects'
import BoardReveal from './BoardReveal'

interface Props {
    filter: string
    onFilter: (filter: string) => void
    onOpen: (project: Project) => void
}

export default function PortfolioSection({ filter, onFilter, onOpen }: Props) {
    const [selectedTitle, setSelectedTitle] = useState(projects[0].title)

    const visible = projects.filter((p) => filter === 'All' || p.categories.includes(filter))
    const project = visible.find((p) => p.title === selectedTitle) ?? visible[0]

    return (
        <div className="grid gap-5 lg:grid-cols-12 lg:gap-8">
            <div className="min-w-0 lg:col-span-4">
                <h2 className="rise heading">Portfolio</h2>
                <div role="group" aria-label="Filter projects by category" className="mt-3 flex flex-wrap gap-2">
                    {filters.map((name) => {
                        const count = name === 'All' ? projects.length : projects.filter((p) => p.categories.includes(name)).length
                        return (
                            <button key={name} type="button" aria-pressed={name === filter} onClick={() => onFilter(name)} className="key justify-between lg:flex-auto lg:!px-2.5">
                                {name}
                                <span className={`font-medium tabular-nums ${name === filter ? 'text-brand-300' : 'text-slate-500'}`}>{count}</span>
                            </button>
                        )
                    })}
                </div>

                {/* A swipeable row on phones, a list beside the picture on desktop. */}
                <ul className="-mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:block lg:overflow-visible lg:border-t lg:border-slate-200 lg:p-0">
                    {visible.map((p) => {
                        const active = p.title === project.title
                        return (
                            <li key={p.title} className="flex-shrink-0 lg:border-b lg:border-slate-200">
                                <button
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => setSelectedTitle(p.title)}
                                    className={`w-full rounded-md px-3 py-2 text-left transition-colors lg:rounded-none lg:py-[0.2rem] ${active ? 'bg-brand-200' : 'bg-brand-50 hover:bg-brand-50 lg:bg-transparent'}`}
                                >
                                    <span className="block whitespace-nowrap font-semibold leading-snug lg:whitespace-normal">{p.title}</span>
                                    <span className="hidden text-sm leading-snug text-slate-600 lg:block">{p.type}</span>
                                </button>
                            </li>
                        )
                    })}
                </ul>
            </div>

            <article key={project.title} className="group relative min-w-0 lg:col-span-8">
                <div className="relative aspect-[2.2/1] overflow-hidden rounded-md bg-brand-50 ring-1 ring-slate-300">
                    {project.images?.[0] && (
                        <Image
                            src={project.images[0]}
                            alt={`${project.title} screenshot`}
                            fill
                            sizes="(max-width: 1024px) 100vw, 720px"
                            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                    )}
                    <BoardReveal cols={11} rows={5} step={28} />
                </div>

                <h3 className="display mt-4 text-2xl leading-tight sm:text-[1.75rem]">
                    <button type="button" aria-haspopup="dialog" onClick={() => onOpen(project)} className="text-left after:absolute after:inset-0">
                        {project.headline}
                    </button>
                </h3>
                <ProblemSolution project={project} />
                <p aria-hidden className="link mt-3 inline-flex items-center gap-1">
                    See how it works
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </p>
            </article>
        </div>
    )
}

export function ProblemSolution({ project, stacked = false }: { project: Project; stacked?: boolean }) {
    return (
        <dl className={`mt-3 grid gap-4 leading-snug ${stacked ? '' : 'sm:grid-cols-2 sm:gap-6'}`}>
            <div>
                <dt className="text-sm font-semibold text-[#A8431F]">Problem</dt>
                <dd className="mt-1 text-slate-700">{project.problem}</dd>
            </div>
            <div>
                <dt className="text-sm font-semibold text-brand-700">Solution</dt>
                <dd className="mt-1 text-brand-950">{project.solution}</dd>
            </div>
        </dl>
    )
}
