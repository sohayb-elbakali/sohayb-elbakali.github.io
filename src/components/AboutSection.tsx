import type { CSSProperties } from 'react'
import { ArrowRight, Brain, Cloud, Code2, Smartphone } from 'lucide-react'
import ChessBoard3D from './ChessBoard3D'
import { projects } from '@/data/projects'

// Each square opens the matching projects.
const services = [
    { icon: Code2, title: 'Full-stack web', filter: 'Full Stack' },
    { icon: Brain, title: 'AI & automation', filter: 'AI' },
    { icon: Smartphone, title: 'Mobile apps', filter: 'Mobile' },
    { icon: Cloud, title: 'Cloud & DevOps', filter: 'DevOps/Cloud' },
]

const order = (i: number) => ({ '--i': i }) as CSSProperties

interface Props {
    onShowProjects: (category: string) => void
    onContact: () => void
}

export default function AboutSection({ onShowProjects, onContact }: Props) {
    return (
        <div>
            <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                    <h2 className="rise display text-[2rem] leading-[1.08] [text-wrap:balance] sm:text-[2.6rem] lg:text-[2.35rem] xl:text-[2.6rem]">
                        From payroll engines to AI agents, I&nbsp;build software businesses run on.
                    </h2>
                    <p className="rise mt-4 max-w-[60ch] text-lg leading-relaxed text-slate-700 lg:text-[1.05rem]" style={order(1)}>
                        Software engineer, graduated from ESI Rabat, with experience at BlueTalent Consulting, Veolia and Marketing Confort. I also founded the ESI Chess Club.
                    </p>
                    <div className="rise mt-5 flex flex-wrap gap-3" style={order(2)}>
                        <button type="button" onClick={() => onShowProjects('All')} className="btn">See my projects</button>
                        <button type="button" onClick={onContact} className="btn-quiet">Contact me</button>
                    </div>
                </div>

                <div className="rise text-center lg:col-span-5" style={order(3)}>
                    <ChessBoard3D />
                    <p className="display mt-4 text-xl leading-snug sm:text-[1.35rem]">
                        <span className="block text-slate-600">Motivation makes the first move.</span>
                        <span className="block">Discipline wins the game.</span>
                    </p>
                </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 pb-2 lg:mt-6 lg:grid-cols-4">
                {services.map((s, i) => (
                    <button key={s.title} type="button" onClick={() => onShowProjects(s.filter)} className="tile flip-in group flex min-h-[8.5rem] flex-col rounded-md p-4 text-left lg:min-h-[7.25rem]" style={order(i)}>
                        <s.icon aria-hidden className="h-6 w-6" />
                        <span className="mt-auto text-lg font-bold leading-snug">{s.title}</span>
                        <span className="mt-0.5 flex items-center gap-1.5">
                            {projects.filter((p) => p.categories.includes(s.filter)).length} projects
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </span>
                    </button>
                ))}
            </div>
        </div>
    )
}
