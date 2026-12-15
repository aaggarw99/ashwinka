"use client"

import { Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"

export function Navigation() {
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      // Show navbar when scrolling up or at the top
      if (currentScrollY < lastScrollY || currentScrollY < 10) {
        setIsVisible(true)
      } 
      // Hide navbar when scrolling down (but not at the very top)
      else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false)
      }
      
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const offset = 84 // Account for fixed navbar
      const elementPosition = element.offsetTop - offset
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 px-3 pt-4 sm:pt-8 md:pt-10 pointer-events-none transition-transform duration-300 ease-in-out ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <nav className="pointer-events-auto bg-primary/95 backdrop-blur-sm border border-border rounded-full px-1.5 sm:px-4 py-1.5 sm:py-2 shadow-lg w-fit max-w-full mx-auto">
        <div className="flex items-center justify-center gap-0.5 sm:gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => scrollToSection('hero')}
            aria-label="Home"
            className="text-primary-foreground hover:text-accent hover:bg-accent/10 transition-all duration-300 ease-in-out rounded-full h-7 sm:h-8 px-2 sm:px-3 has-[>svg]:px-2 sm:has-[>svg]:px-3 cursor-pointer"
          >
            <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => scrollToSection('work')}
            className="text-primary-foreground hover:text-accent hover:bg-accent/10 transition-all duration-300 ease-in-out rounded-full h-7 sm:h-8 px-2 sm:px-3 cursor-pointer text-[11px] sm:text-sm"
          >
            Work
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => scrollToSection('research')}
            className="text-primary-foreground hover:text-accent hover:bg-accent/10 transition-all duration-300 ease-in-out rounded-full h-7 sm:h-8 px-2 sm:px-3 cursor-pointer text-[11px] sm:text-sm"
          >
            Research
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => scrollToSection('projects')}
            className="text-primary-foreground hover:text-accent hover:bg-accent/10 transition-all duration-300 ease-in-out rounded-full h-7 sm:h-8 px-2 sm:px-3 cursor-pointer text-[11px] sm:text-sm"
          >
            Projects
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => scrollToSection('contact')}
            className="text-primary-foreground hover:text-accent hover:bg-accent/10 transition-all duration-300 ease-in-out rounded-full h-7 sm:h-8 px-2 sm:px-3 cursor-pointer text-[11px] sm:text-sm"
          >
            Contact
          </Button>
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="text-primary-foreground hover:text-accent hover:bg-accent/10 transition-all duration-300 ease-in-out rounded-full h-7 sm:h-8 px-2 sm:px-3 cursor-pointer text-[11px] sm:text-sm"
          >
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              Resume
            </a>
          </Button>
        </div>
      </nav>
    </div>
  )
}
