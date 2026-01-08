"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"

const navItems = [
  { name: "About", indent: 0 },
  { name: "Projects", indent: 80 },
  { name: "Skills", indent: 160 },
  { name: "Photography", indent: 240 },
  { name: "Blog", indent: 320 },
  { name: "Socials", indent: 400 },
]

interface DiagonalNavProps {
  onItemClick: (item: string) => void
  activeWindow: string | null
}

export function DiagonalNav({ onItemClick, activeWindow }: DiagonalNavProps) {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)
  const [isMobile, setIsMobile] = useState(false)
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const checkState = () => {
      setIsMobile(window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768)
      setIsDark(document.documentElement.classList.contains("dark"))
    }

    checkState()
    window.addEventListener("resize", checkState)

    const observer = new MutationObserver(checkState)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })

    return () => {
      window.removeEventListener("resize", checkState)
      observer.disconnect()
    }
  }, [])

  return (
    <nav className={`relative mt-8 md:mt-16 ${isMobile ? "flex justify-center" : "ml-24"}`}>
      {/* Relative container for the whole menu system */}
      <div className="relative">
        <ul className={`relative flex flex-col ${isMobile ? "items-center gap-4" : "items-start gap-8"} z-20`}>
          {navItems.map((item, index) => (
            <motion.li
              key={item.name}
              style={{ marginLeft: isMobile ? 0 : `${item.indent}px` }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="flex items-center gap-4 relative"
            >
              {/* Node Dot (Neural Anchor) - Desktop Only */}
              {!isMobile && (
                <div
                  className="rounded-full transition-all duration-300 relative z-10 shrink-0"
                  style={{
                    width: "6px", // r=3px
                    height: "6px",
                    backgroundColor: isDark ? "rgb(128,0,0)" : "rgb(75,83,32)",
                    opacity: hoveredItem === item.name ? 1 : 0.6,
                    boxShadow: hoveredItem === item.name
                      ? (isDark ? "0 0 15px rgb(255,128,128)" : "0 0 15px rgb(75,83,32)")
                      : "none",
                    transform: hoveredItem === item.name ? "scale(1.8)" : "scale(1)"
                  }}
                />
              )}

              <motion.button
                onClick={() => onItemClick(item.name)}
                onMouseEnter={() => setHoveredItem(item.name)}
                onMouseLeave={() => setHoveredItem(null)}
                className={`relative group ${isMobile ? "px-6 py-2 text-base" : "px-8 py-3 text-xl"} font-medium transition-all duration-300 rounded-full`}
                whileTap={{ scale: 0.95 }}
              >
                {/* Text Layer */}
                <div className="relative z-10 flex items-center justify-center">
                  <span className={`${hoveredItem === item.name ? "text-foreground" : "text-muted-foreground"} transition-colors duration-300`}>
                    {item.name}
                  </span>
                </div>

                {/* Liquid Glass Pill - ONLY ON HOVER */}
                <AnimatePresence>
                  {hoveredItem === item.name && (
                    <motion.div
                      className="absolute inset-0 rounded-full z-0 overflow-hidden"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.2 }}
                      style={{
                        background: "rgba(255, 255, 255, 0.1)",
                        backdropFilter: "blur(12px)",
                        WebkitBackdropFilter: "blur(12px)",
                        border: isDark ? "1px solid rgba(128, 0, 0, 0.3)" : "1px solid rgba(75, 83, 32, 0.3)",
                        boxShadow: isDark ? "0 4px 20px rgba(128, 0, 0, 0.2)" : "0 4px 20px rgba(75, 83, 32, 0.2)"
                      }}
                    />
                  )}
                </AnimatePresence>
              </motion.button>
            </motion.li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
