
'use client'
import React from 'react'
import dynamic from 'next/dynamic'
import { ThemeProvider } from '@/components/ThemeProvider'
import Navigation from '@/components/Navigation'
import ScrollProgress from '@/components/ScrollProgress'
import AnimatedBackground from '@/components/AnimatedBackground'
import FloatingIcons from '@/components/FloatingIcons'
import PerformanceOptimizer from '@/components/PerformanceOptimizer'
import HeroSection from '@/components/HeroSection'
import Footer from '@/components/Footer'

// Lazy load heavy components
const AboutSection = dynamic(() => import('@/components/AboutSection'))
const SkillsSection = dynamic(() => import('@/components/SkillsSection'))
const ProjectsSection = dynamic(() => import('@/components/ProjectsSection'))
const ExperienceSection = dynamic(() => import('@/components/ExperienceSection'))
const EducationSection = dynamic(() => import('@/components/EducationSection'))
const CertificatesSection = dynamic(() => import('@/components/CertificatesSection'))
const ContactSection = dynamic(() => import('@/components/ContactSection'))
const MobileNavigation = dynamic(() => import('@/components/MobileNavigation'), { ssr: false })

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