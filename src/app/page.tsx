
'use client'
import React from 'react'
import { ThemeProvider } from '@/components/ThemeProvider'
import Navigation from '@/components/Navigation'
import ScrollProgress from '@/components/ScrollProgress'
import AnimatedBackground from '@/components/AnimatedBackground'
import FloatingIcons from '@/components/FloatingIcons'
import PerformanceOptimizer from '@/components/PerformanceOptimizer'
import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import SkillsSection from '@/components/SkillsSection'
import ProjectsSection from '@/components/ProjectsSection'
import ExperienceSection from '@/components/ExperienceSection'
import EducationSection from '@/components/EducationSection'
import CertificatesSection from '@/components/CertificatesSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

import MobileNavigation from '@/components/MobileNavigation'

export default function Home() {
  return (
    <ThemeProvider>
      <PerformanceOptimizer />
      <main className="min-h-screen relative overflow-x-hidden w-full">
        <ScrollProgress />
        <AnimatedBackground />
        <FloatingIcons />
        <Navigation />
        <MobileNavigation />

        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <CertificatesSection />
        <ContactSection />
        <Footer />
      </main>
    </ThemeProvider>
  )
}