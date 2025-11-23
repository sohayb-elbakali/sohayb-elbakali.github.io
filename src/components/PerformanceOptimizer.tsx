'use client'

import { useEffect } from 'react'

export default function PerformanceOptimizer() {
  useEffect(() => {
    // Detect mobile device
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
    
    if (isMobile) {
      // Add mobile-optimized class to body
      document.body.classList.add('mobile-optimized')
      
      // Reduce motion for better performance
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (prefersReducedMotion) {
        document.body.classList.add('reduce-motion')
      }
      
      // Passive event listeners for better scroll performance
      const passiveSupported = (() => {
        let passive = false
        try {
          const options = {
            get passive() {
              passive = true
              return false
            }
          }
          window.addEventListener('test', null as any, options)
          window.removeEventListener('test', null as any, options)
        } catch (err) {
          passive = false
        }
        return passive
      })()
      
      if (passiveSupported) {
        // Optimize scroll events
        let ticking = false
        const handleScroll = () => {
          if (!ticking) {
            window.requestAnimationFrame(() => {
              ticking = false
            })
            ticking = true
          }
        }
        
        window.addEventListener('scroll', handleScroll, { passive: true })
        
        return () => {
          window.removeEventListener('scroll', handleScroll)
        }
      }
    }
  }, [])
  
  return null
}
