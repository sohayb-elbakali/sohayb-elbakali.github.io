'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Check, ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { Project } from '@/data/projects'
import { ProblemSolution } from './PortfolioSection'

export default function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
    const ref = useRef<HTMLDialogElement>(null)
    const [index, setIndex] = useState(0)
    const images = project.images ?? []
    const step = (by: number) => setIndex((i) => (i + by + images.length) % images.length)

    // showModal() gives us the focus trap, Escape handling and focus return for free.
    useEffect(() => {
        const dialog = ref.current
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        if (dialog && !dialog.open) dialog.showModal()
        return () => {
            document.body.style.overflow = previousOverflow
            dialog?.close()
        }
    }, [])

    const arrow = 'flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-md bg-brand-800 text-white transition-colors hover:bg-brand-600'

    return (
        <dialog
            ref={ref}
            aria-labelledby="project-title"
            onCancel={(e) => {
                e.preventDefault()
                onClose()
            }}
            onClick={(e) => e.target === e.currentTarget && onClose()}
            onKeyDown={(e) => {
                if (images.length < 2) return
                if (e.key === 'ArrowRight') step(1)
                if (e.key === 'ArrowLeft') step(-1)
            }}
            className="m-auto max-h-[94dvh] w-[calc(100%-1.5rem)] max-w-6xl overflow-y-auto overscroll-contain rounded-lg bg-white p-0 text-brand-950"
        >
            <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-md bg-brand-800 text-white transition-colors hover:bg-brand-600"
            >
                <X className="h-5 w-5" />
            </button>

            <div className="grid lg:grid-cols-12">
                <div className="flex flex-col justify-center gap-3 bg-brand-100 p-3 pt-16 sm:p-6 sm:pt-16 lg:col-span-7 lg:pt-6">
                    {images.length > 0 && (
                        <div className="relative aspect-[2/1]">
                            <Image
                                key={images[index]}
                                src={images[index]}
                                alt={`${project.title} screenshot ${index + 1} of ${images.length}`}
                                fill
                                sizes="(max-width: 1024px) 100vw, 672px"
                                quality={85}
                                className="rounded object-contain"
                            />
                        </div>
                    )}
                    {images.length > 1 && (
                        <div className="flex items-center justify-between gap-3">
                            <button type="button" onClick={() => step(-1)} aria-label="Previous screenshot" className={arrow}>
                                <ChevronLeft className="h-5 w-5" />
                            </button>
                            <div className="flex min-w-0 gap-2">
                                {images.map((src, i) => (
                                    <button
                                        key={src}
                                        type="button"
                                        onClick={() => setIndex(i)}
                                        aria-label={`Show screenshot ${i + 1}`}
                                        aria-current={i === index}
                                        className={`relative aspect-[2/1] w-[4.5rem] overflow-hidden rounded transition-opacity sm:w-24 ${i === index ? 'ring-2 ring-brand-800' : 'opacity-60 hover:opacity-100'}`}
                                    >
                                        <Image src={src} alt="" fill sizes="96px" className="object-cover object-top" />
                                    </button>
                                ))}
                            </div>
                            <button type="button" onClick={() => step(1)} aria-label="Next screenshot" className={arrow}>
                                <ChevronRight className="h-5 w-5" />
                            </button>
                        </div>
                    )}
                </div>

                <div className="p-5 sm:p-7 lg:col-span-5">
                    <p className="font-medium text-brand-600 lg:pr-12">{project.title}</p>
                    <h2 id="project-title" className="display mt-1 text-2xl leading-tight sm:text-3xl lg:pr-8">{project.headline}</h2>
                    <ProblemSolution project={project} stacked />
                    <ul className="mt-5 space-y-2 border-t border-slate-200 pt-5">
                        {project.highlights.map((item) => (
                            <li key={item} className="flex gap-2.5 leading-snug">
                                <Check aria-hidden className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-500" />
                                {item}
                            </li>
                        ))}
                    </ul>
                    <p className="mt-5 border-t border-slate-200 pt-5 text-sm leading-relaxed text-slate-600">
                        Built with {project.tech.join(', ')}
                    </p>
                </div>
            </div>
        </dialog>
    )
}
