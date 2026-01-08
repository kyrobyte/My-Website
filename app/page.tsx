"use client"

import { useState, useEffect } from "react"
import { AnimatePresence } from "framer-motion"
import { TypedName } from "@/components/typed-name"
import { DiagonalNav } from "@/components/diagonal-nav"
import { ThemeToggle } from "@/components/theme-toggle"
import { FloatingWindow } from "@/components/floating-window"
import { SpotlightGrid } from "@/components/spotlight-grid"
import { WireframeGlobe } from "@/components/wireframe-globe"
import { Footer } from "@/components/footer"
import { AboutContent } from "@/components/window-contents/about-content"
import { ProjectsContent } from "@/components/window-contents/projects-content"
import { BlogContent } from "@/components/window-contents/blog-content"
import { PhotographyContent } from "@/components/window-contents/photography-content"
import { SocialsContent } from "@/components/window-contents/socials-content"
import { SkillsContent } from "@/components/window-contents/skills-content"
import { Lightbox, type Photo } from "@/components/lightbox"

type WindowType = "about" | "projects" | "blog" | "photography" | "socials" | "skills" | null

export default function Home() {
  const [activeWindow, setActiveWindow] = useState<WindowType>(null)
  const [expandedPhoto, setExpandedPhoto] = useState<Photo | null>(null)
  const [isDark, setIsDark] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme")
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    const shouldBeDark = savedTheme === "dark" || (!savedTheme && prefersDark)
    setIsDark(shouldBeDark)
    document.documentElement.classList.toggle("dark", shouldBeDark)

    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  // Universal Escape Key Logic
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (expandedPhoto) {
          setExpandedPhoto(null)
          return
        }
        if (activeWindow) {
          setActiveWindow(null)
        }
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [expandedPhoto, activeWindow])

  const toggleTheme = () => {
    const newTheme = !isDark
    setIsDark(newTheme)
    document.documentElement.classList.toggle("dark", newTheme)
    localStorage.setItem("theme", newTheme ? "dark" : "light")
  }

  const handleNavClick = (item: string) => {
    setActiveWindow(item.toLowerCase() as WindowType)
  }

  const closeWindow = () => {
    setActiveWindow(null)
  }

  const getWindowContent = () => {
    switch (activeWindow) {
      case "about":
        return <AboutContent />
      case "projects":
        return <ProjectsContent />
      case "blog":
        return <BlogContent />
      case "photography":
        return <PhotographyContent onPhotoSelect={setExpandedPhoto} />
      case "socials":
        return <SocialsContent />
      case "skills":
        return <SkillsContent />
      default:
        return null
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <SpotlightGrid />
      <WireframeGlobe />

      {/* Theme Toggle - z-50 to stay above windows */}
      <ThemeToggle isDark={isDark} onToggle={toggleTheme} />

      {/* Header with Typed Name */}
      <header className="pt-8 md:pt-12 pb-4 md:pb-8 text-center">
        <TypedName />
      </header>

      {/* Diagonal Navigation */}
      <DiagonalNav onItemClick={handleNavClick} activeWindow={activeWindow} />

      {!isMobile && (
        <div className="fixed bottom-20 right-8 max-w-xs text-right">
          <p className="leading-relaxed text-foreground font-thin text-lg italic opacity-50 shadow-none">
            Where there is curiosity, there is an opportunity.
          </p>
        </div>
      )}

      <Footer />

      {/* Floating Windows */}
      <AnimatePresence>
        {activeWindow && (
          <FloatingWindow title={activeWindow.charAt(0).toUpperCase() + activeWindow.slice(1)} onClose={closeWindow}>
            {getWindowContent()}
          </FloatingWindow>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {expandedPhoto && <Lightbox photo={expandedPhoto} onClose={() => setExpandedPhoto(null)} />}
      </AnimatePresence>
    </main>
  )
}
