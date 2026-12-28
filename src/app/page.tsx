'use client'

import { useCallback, useEffect, useState } from 'react'
import Sidebar from '@/components/Sidebar'
import TabNavigation, { tabs, type TabId } from '@/components/TabNavigation'
import AboutSection from '@/components/AboutSection'
import ResumeSection from '@/components/ResumeSection'
import PortfolioSection from '@/components/PortfolioSection'
import ContactSection from '@/components/ContactSection'
import ProjectDialog from '@/components/ProjectDialog'
import type { Project } from '@/data/projects'

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabId>('about')
  const [filter, setFilter] = useState('All')
  const [project, setProject] = useState<Project | null>(null)

  // Each tab has its own link, so /#portfolio can be shared directly.
  useEffect(() => {
    const readHash = () => {
      const tab = tabs.find((t) => t.id === window.location.hash.slice(1))
      if (tab) setActiveTab(tab.id)
    }
    readHash()
    window.addEventListener('hashchange', readHash)
    return () => window.removeEventListener('hashchange', readHash)
  }, [])

  const openTab = useCallback((tab: TabId) => {
    setActiveTab(tab)
    window.history.replaceState(null, '', `#${tab}`)
  }, [])

  const showProjects = (category: string) => {
    setFilter(category)
    openTab('portfolio')
  }

  // Panels stay mounted: their text is in the HTML for search engines, and the
  // entrance animations replay each time a panel is shown again.
  const panels: Record<TabId, React.ReactNode> = {
    about: <AboutSection onShowProjects={showProjects} onContact={() => openTab('contact')} />,
    resume: <ResumeSection onOpenProject={setProject} />,
    portfolio: <PortfolioSection filter={filter} onFilter={setFilter} onOpen={setProject} />,
    contact: <ContactSection />,
  }

  return (
    <div className="lg:pl-[18.75rem]">
      <Sidebar />
      <main className="mx-auto max-w-6xl px-5 pb-6 sm:px-8 lg:px-10">
        <TabNavigation activeTab={activeTab} setActiveTab={openTab} />
        {tabs.map((tab) => (
          <section key={tab.id} aria-label={tab.label} hidden={tab.id !== activeTab} className="pt-5 lg:pt-6">
            {panels[tab.id]}
          </section>
        ))}
      </main>
      {project && <ProjectDialog project={project} onClose={() => setProject(null)} />}
    </div>
  )
}
