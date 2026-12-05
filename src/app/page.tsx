'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Sidebar from '@/components/Sidebar'
import TabNavigation from '@/components/TabNavigation'
import AboutSection from '@/components/AboutSection'
import ResumeSection from '@/components/ResumeSection'
import PortfolioSection from '@/components/PortfolioSection'
import ContactSection from '@/components/ContactSection'
import Preloader from '@/components/Preloader'

export default function Home() {
  const [activeTab, setActiveTab] = useState('about')
  const [isLoading, setIsLoading] = useState(true)

  const renderContent = () => {
    switch (activeTab) {
      case 'about':
        return <AboutSection />
      case 'resume':
        return <ResumeSection />
      case 'portfolio':
        return <PortfolioSection />
      case 'contact':
        return <ContactSection />
      default:
        return <AboutSection />
    }
  }

  return (
    <main className="min-h-screen">
      <AnimatePresence mode="wait">
        {isLoading && (
          <Preloader onLoadingComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="lg:hidden">
            <Sidebar />
            <div className="px-4 py-6">
              <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
              <div className="mt-6">
                {renderContent()}
              </div>
            </div>
          </div>

          <div className="hidden lg:flex min-h-screen">
            <div className="w-[320px] flex-shrink-0 fixed left-8 top-8 bottom-8">
              <Sidebar />
            </div>

            <div className="flex-1 ml-[360px] mr-8 my-8">
              <div className="card !rounded-3xl min-h-full p-8 lg:p-12">
                <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
                <div className="mt-8">
                  {renderContent()}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </main>
  )
}