import { FaChessKnight } from 'react-icons/fa'

export const tabs = [
    { id: 'about', label: 'About' },
    { id: 'resume', label: 'Resume' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'contact', label: 'Contact' },
] as const

export type TabId = (typeof tabs)[number]['id']

interface TabNavigationProps {
    activeTab: TabId
    setActiveTab: (tab: TabId) => void
}

export default function TabNavigation({ activeTab, setActiveTab }: TabNavigationProps) {
    const index = tabs.findIndex((tab) => tab.id === activeTab)

    return (
        <nav aria-label="Main" className="sticky top-0 z-30 -mx-5 bg-white px-5 pt-4 sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10">
            <div className="relative grid grid-cols-4 rounded-md bg-brand-50">
                {/* The active square slides along the rank while the knight jumps to it. */}
                <div
                    aria-hidden
                    className="absolute inset-y-0 left-0 w-1/4 rounded-md bg-brand-800 transition-transform duration-[450ms] ease-in-out"
                    style={{ transform: `translateX(${index * 100}%)` }}
                >
                    <div className="absolute left-1/2 top-1.5 -ml-2 sm:left-[calc(50%-3.75rem)] sm:top-1/2 sm:-mt-2.5">
                        <FaChessKnight key={activeTab} className="hop h-4 w-4 text-white sm:h-5 sm:w-5" />
                    </div>
                </div>
                {tabs.map((tab) => {
                    const active = tab.id === activeTab
                    return (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            aria-current={active ? 'page' : undefined}
                            className={`relative h-14 pt-5 text-sm font-semibold transition-colors duration-300 sm:h-12 sm:pt-0 sm:text-base ${active ? 'text-white' : 'text-brand-800 hover:text-brand-500'}`}
                        >
                            {tab.label}
                        </button>
                    )
                })}
            </div>
        </nav>
    )
}
