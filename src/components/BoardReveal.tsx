import type { CSSProperties } from 'react'

// Chessboard squares that cover a picture, then lift off in a diagonal wave.
export default function BoardReveal({ cols, rows, step = 45 }: { cols: number; rows: number; step?: number }) {
    return (
        <div
            aria-hidden
            className="pointer-events-none absolute inset-0 grid"
            style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)`, '--step': `${step}ms` } as CSSProperties}
        >
            {Array.from({ length: cols * rows }, (_, n) => {
                const diagonal = (n % cols) + Math.floor(n / cols)
                // Light squares leave after dark ones, so the board pattern shows mid-wave.
                const light = diagonal % 2 === 0
                return (
                    <span
                        key={n}
                        className={`cover-square ${light ? 'bg-white' : 'bg-brand-300'}`}
                        style={{ '--i': diagonal + (light ? 3 : 0) } as CSSProperties}
                    />
                )
            })}
        </div>
    )
}
