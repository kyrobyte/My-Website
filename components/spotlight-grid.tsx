"use client"

import { useEffect, useState, useRef } from "react"

export function SpotlightGrid() {
  const [isDark, setIsDark] = useState(false)
  const isDarkRef = useRef(false)
  const [isMobile, setIsMobile] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Shockwave state
  const shockwavesRef = useRef<{ x: number, y: number, time: number }[]>([])
  const animationFrameRef = useRef<number>(0)

  useEffect(() => {
    const checkState = () => {
      const dark = document.documentElement.classList.contains("dark")
      setIsDark(dark)
      isDarkRef.current = dark
      setIsMobile(window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768)
    }

    checkState()
    const observer = new MutationObserver(checkState)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    window.addEventListener("resize", checkState)

    return () => {
      observer.disconnect()
      window.removeEventListener("resize", checkState)
      cancelAnimationFrame(animationFrameRef.current)
    }
  }, [])

  useEffect(() => {
    if (isMobile || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener("resize", resize)

    // Handle Click for Shockwave
    const handleClick = (e: MouseEvent) => {
      shockwavesRef.current.push({
        x: e.clientX,
        y: e.clientY,
        time: 0
      })
    }
    // Global listener on window is better to catch all background clicks?
    // User said "global onClick handler on the wrapper".
    // But since this is the background component, a listener on window works well for "anywhere".
    // Or we attach to the wrapper div.
    window.addEventListener("click", handleClick)

    // Grid parameters
    const gridSize = 40

    // Physics Constants
    const DURATION = 240 // Frames. 60fps * 4.0s = 240 frames.
    const MAX_RADIUS = window.innerWidth * 0.8 // 80vw spread

    const animate = () => {
      if (!ctx) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const gridColor = isDarkRef.current
        ? "rgba(255, 255, 255, 0.05)"
        : "rgba(0, 0, 0, 0.05)"

      ctx.strokeStyle = gridColor
      ctx.lineWidth = 1

      // Update shockwaves
      shockwavesRef.current = shockwavesRef.current.filter(wave => wave.time < DURATION)
      shockwavesRef.current.forEach(wave => wave.time += 1)

      // Draw Lines
      ctx.beginPath()

      // Vertical lines
      for (let x = 0; x <= canvas.width; x += gridSize) {
        for (let y = 0; y <= canvas.height; y += 10) {
          let finalX = x

          shockwavesRef.current.forEach(wave => {
            const progress = wave.time / DURATION
            const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)
            const currentRadius = easeOutCubic(progress) * MAX_RADIUS

            const dist = Math.hypot(x - wave.x, y - wave.y)
            const waveWidth = 150 // Wide ripple

            // If within the ripple band
            if (Math.abs(dist - currentRadius) < waveWidth) {
              // 0 to 1 at peak
              const diff = (dist - currentRadius) / waveWidth
              const fade = 1 - progress // Fade out over time 0.4 -> 0 logic handled in displacement

              // Cosine wave shape
              // Amplitude fades from high to 0
              const amplitude = 20 * fade
              const displacement = Math.cos(diff * Math.PI) * amplitude

              const angle = Math.atan2(y - wave.y, x - wave.x)
              finalX += Math.cos(angle) * displacement
            }
          })

          if (y === 0) ctx.moveTo(finalX, y)
          else ctx.lineTo(finalX, y)
        }
      }

      // Horizontal lines
      for (let y = 0; y <= canvas.height; y += gridSize) {
        for (let x = 0; x <= canvas.width; x += 10) {
          let finalY = y

          shockwavesRef.current.forEach(wave => {
            const progress = wave.time / DURATION
            const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)
            const currentRadius = easeOutCubic(progress) * MAX_RADIUS

            const dist = Math.hypot(x - wave.x, y - wave.y)
            const waveWidth = 150

            if (Math.abs(dist - currentRadius) < waveWidth) {
              const diff = (dist - currentRadius) / waveWidth
              const fade = 1 - progress

              const amplitude = 20 * fade
              const displacement = Math.cos(diff * Math.PI) * amplitude

              const angle = Math.atan2(y - wave.y, x - wave.x)
              finalY += Math.sin(angle) * displacement
            }
          })

          if (x === 0) ctx.moveTo(x, finalY)
          else ctx.lineTo(x, finalY)
        }
      }

      ctx.stroke()

      animationFrameRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resize)
      window.removeEventListener("click", handleClick)
      cancelAnimationFrame(animationFrameRef.current)
    }
  }, [isMobile])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden select-none">

      {!isMobile && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0"
          style={{
            maskImage: "radial-gradient(circle at 50% 0%, black 0%, black 40%, transparent 90%)",
            WebkitMaskImage: "radial-gradient(circle at 50% 0%, black 0%, black 40%, transparent 90%)"
          }}
        />
      )}

      {isMobile && (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(var(--grid-color) 1px, transparent 1px),
              linear-gradient(90deg, var(--grid-color) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
            opacity: 0.2,
          }}
        />
      )}

      {/* God Ray - Fixed Top -10% */}
      <div
        className="absolute inset-x-0 h-[50vh] -z-10 transition-colors duration-1000 ease-in-out"
        style={{
          top: "-10%",
          background: isDark
            ? `radial-gradient(ellipse at 50% 0%, rgba(128, 0, 0, 0.9) 0%, rgba(128, 0, 0, 0) 70%)`
            : `radial-gradient(ellipse at 50% 0%, rgba(75, 83, 32, 0.8) 0%, rgba(75, 83, 32, 0) 70%)`,
          filter: "blur(50px)",
        }}
      />
    </div>
  )
}
