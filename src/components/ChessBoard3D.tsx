'use client'

import { useEffect, useRef, useState } from 'react'
import { FaChessKnight } from 'react-icons/fa'

// A closed knight's tour of four squares [column, row]: every step is a legal L move.
const path = [[0, 1], [1, 3], [3, 2], [2, 0]]
const SIZE = 4

export default function ChessBoard3D() {
    const [move, setMove] = useState(0)
    const board = useRef<HTMLButtonElement>(null)
    const [col, row] = path[move % path.length]

    // One lap when the page opens (under 5 seconds), then it rests until clicked.
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const timers = path.map((_, i) => setTimeout(() => setMove((m) => m + 1), 1100 + i * 950))
        return () => timers.forEach(clearTimeout)
    }, [])

    const lean = (x: number, y: number) => {
        board.current?.style.setProperty('--lean-x', `${x}deg`)
        board.current?.style.setProperty('--lean-y', `${y}deg`)
    }

    return (
        <button
            ref={board}
            type="button"
            onClick={() => setMove((m) => m + 1)}
            onPointerMove={(e) => {
                if (e.pointerType !== 'mouse') return
                const box = e.currentTarget.getBoundingClientRect()
                lean(((e.clientY - box.top) / box.height - 0.5) * -14, ((e.clientX - box.left) / box.width - 0.5) * 18)
            }}
            onPointerLeave={() => lean(0, 0)}
            aria-label="Move the knight"
            className="board-stage block h-[14rem] w-full rounded-md"
        >
            <span className="board">
                {/* Stacked planes give the board its thickness. */}
                {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                    <span key={n} className="absolute inset-0 rounded-sm bg-brand-600" style={{ transform: `translateZ(${n * -2}px)` }} />
                ))}
                <span className="absolute inset-0 grid grid-cols-4 overflow-hidden rounded-sm">
                    {Array.from({ length: SIZE * SIZE }, (_, n) => {
                        const c = n % SIZE
                        const r = Math.floor(n / SIZE)
                        const landed = c === col && r === row
                        return <span key={n} className={`transition-colors duration-500 ${landed ? 'bg-brand-400' : (c + r) % 2 ? 'bg-brand-800' : 'bg-brand-200'}`} />
                    })}
                </span>
                <span className="piece" style={{ transform: `translate3d(${col * 100}%, ${row * 100}%, 0)` }}>
                    <span className="absolute inset-[22%] rounded-full bg-black/40 blur-[3px]" />
                    <span className="piece-upright">
                        <span key={move} className={`absolute inset-0 [transform-style:preserve-3d] ${move ? 'leap' : ''}`}>
                            {[0, 1, 2, 3, 4, 5].map((n) => (
                                <FaChessKnight
                                    key={n}
                                    className={`absolute inset-0 h-full w-full ${n === 5 ? 'text-white [filter:drop-shadow(0_0_1px_rgb(var(--brand-700)))_drop-shadow(0_0_1px_rgb(var(--brand-700)))]' : 'text-brand-500'}`}
                                    style={{ transform: `translate3d(${(5 - n) * 0.9}px, 0, ${n}px)` }}
                                />
                            ))}
                        </span>
                    </span>
                </span>
            </span>
        </button>
    )
}
