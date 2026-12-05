'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function Preloader({ onLoadingComplete }: { onLoadingComplete: () => void }) {
    const [count, setCount] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setCount((prev) => {
                if (prev === 100) {
                    clearInterval(interval)
                    setTimeout(() => {
                        onLoadingComplete()
                    }, 500)
                    return 100
                }
                return prev + 1
            })
        }, 20) // 20ms * 100 = 2000ms = 2 seconds total

        return () => clearInterval(interval)
    }, [onLoadingComplete])

    return (
        <motion.div
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#f4fafd]"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
        >
            <div className="relative flex items-center justify-center mb-8">
                <motion.div
                    className="absolute w-24 h-24 border-2 border-brand-500/20 rounded-full"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />

                <motion.div
                    className="w-24 h-24 border-2 border-transparent border-t-brand-600 border-r-brand-300 rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                />

                <motion.div
                    className="absolute text-2xl font-extrabold tracking-wider text-brand-600"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    SE
                </motion.div>
            </div>

            <div className="w-64 h-1.5 bg-slate-200 rounded-full overflow-hidden relative">
                <motion.div
                    className="h-full bg-brand-800"
                    initial={{ width: 0 }}
                    animate={{ width: `${count}%` }}
                />
            </div>
            <motion.p
                className="mt-4 text-brand-600/80 font-mono text-sm"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
            >
                Loading... {count}%
            </motion.p>
        </motion.div>
    )
}
