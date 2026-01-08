"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

export function Footer() {
  const [time, setTime] = useState("")

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const hours = String(now.getHours()).padStart(2, "0")
      const minutes = String(now.getMinutes()).padStart(2, "0")
      const seconds = String(now.getSeconds()).padStart(2, "0")
      const ms = String(now.getMilliseconds()).padStart(3, "0").slice(0, 2)
      setTime(`${hours}:${minutes}:${seconds}:${ms}`)
    }
    updateTime()
    const interval = setInterval(updateTime, 50)
    return () => clearInterval(interval)
  }, [])

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-10 px-8 py-6 pointer-events-none mix-blend-difference text-white">
      <div className="flex items-center justify-between w-full max-w-[1920px] mx-auto font-mono text-xs uppercase tracking-widest">

        {/* Left: Live Time Widget */}
        <div className="flex items-center gap-2 pointer-events-auto w-48">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span>LOCAL TIME [{time}]</span>
        </div>

        {/* Center: Perfect CSS Marquee (Desktop Only) */}
        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 overflow-hidden w-96 mask-image-linear-to-r pointer-events-auto opacity-50 justify-center">
          <div className="overflow-hidden w-full whitespace-nowrap">
            <div className="animate-marquee inline-block">
              {/* Render content 4 times in a single row */}
              {[1, 2, 3, 4].map((i) => (
                <span key={i} className="mr-8">BUILDING INTELLIGENT SYSTEMS • AVAILABLE FOR WORK •</span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Copyright */}
        <div className="pointer-events-auto opacity-70 hover:opacity-100 transition-opacity w-48 text-right">
          <span>© 2025 Kunal Pahuja. All rights reserved.</span>
        </div>
      </div>
    </footer>
  )
}
