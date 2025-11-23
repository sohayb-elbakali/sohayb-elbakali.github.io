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
      
      // Check for passive event listener support
      let passiveSupported = false
      try {
        const options = Object.defineProperty({}, 'passive', {
          get: function() {
            passiveSupported = true
            return false
          }
        })
        const noop = () => {}
        window.addEventListener('testPassive', noop, options)
        window.removeEventListener('testPassive', noop)
      } catch (err) {
        passiveSupported = false
      }
      
      // Optimize scroll events with passive listeners
      let ticking = false
      const handleScroll = () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            ticking = false
          })
          ticking = true
        }
      }
      
      window.addEventListener('scroll', handleScroll, passiveSupported ? { passive: true } : false)
      
      return () => {
        window.removeEventListener('scroll', handleScroll)
      }
    }
  }, [])
  
  return null
}
