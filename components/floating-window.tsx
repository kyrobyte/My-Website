"use client"

import type React from "react"
import { useRef, useState, useEffect, useCallback } from "react"
import { motion, useDragControls } from "framer-motion"

interface FloatingWindowProps {
  title: string
  onClose: () => void
  children: React.ReactNode
}

export function FloatingWindow({ title, onClose, children }: FloatingWindowProps) {
  const constraintsRef = useRef<HTMLDivElement>(null)
  const windowRef = useRef<HTMLDivElement>(null)
  const dragControls = useDragControls()
  const [isMaximized, setIsMaximized] = useState(false)
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 })
  const [dimensions, setDimensions] = useState({ width: 600, height: 500 })
  const [isResizing, setIsResizing] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null)
  const [isMobile, setIsMobile] = useState(false)
  const resizeStart = useRef({ x: 0, y: 0, width: 0, height: 0 })

  useEffect(() => {
    const width = window.innerWidth
    const height = window.innerHeight
    const mobile = width < 768
    setIsMobile(mobile)
    setWindowSize({ width, height })

    const initialWidth = mobile ? width * 0.9 : Math.min(600, width - 40)
    const initialHeight = mobile ? height * 0.8 : Math.min(500, height - 200)
    setDimensions({ width: initialWidth, height: initialHeight })
    setPosition({
      x: (width - initialWidth) / 2,
      y: (height - initialHeight) / 2,
    })

    const handleResize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      const m = w < 768
      setIsMobile(m)
      setWindowSize({ width: w, height: h })

      if (m) {
        const newWidth = w * 0.9
        const newHeight = h * 0.8
        setDimensions({ width: newWidth, height: newHeight })
        setPosition({ x: (w - newWidth) / 2, y: (h - newHeight) / 2 })
      }
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => {
    if (isDragging || isResizing) {
      document.body.classList.add("dragging-active")
    } else {
      document.body.classList.remove("dragging-active")
    }
    return () => {
      document.body.classList.remove("dragging-active")
    }
  }, [isDragging, isResizing])

  const startDrag = (event: React.PointerEvent) => {
    if (!isMaximized && !isResizing && !isMobile) {
      setIsDragging(true)
      dragControls.start(event)
    }
  }

  const handleResizeStart = useCallback(
    (e: React.PointerEvent) => {
      if (isMobile) return
      e.stopPropagation()
      setIsResizing(true)
      resizeStart.current = {
        x: e.clientX,
        y: e.clientY,
        width: dimensions.width,
        height: dimensions.height,
      }
    },
    [dimensions, isMobile],
  )

  useEffect(() => {
    const handleResizeMove = (e: PointerEvent) => {
      if (!isResizing) return
      const deltaX = e.clientX - resizeStart.current.x
      const deltaY = e.clientY - resizeStart.current.y
      setDimensions({
        width: Math.max(300, Math.min(resizeStart.current.width + deltaX, windowSize.width - 40)),
        height: Math.max(200, Math.min(resizeStart.current.height + deltaY, windowSize.height - 100)),
      })
    }

    const handleResizeEnd = () => {
      setIsResizing(false)
    }

    if (isResizing) {
      window.addEventListener("pointermove", handleResizeMove)
      window.addEventListener("pointerup", handleResizeEnd)
    }

    return () => {
      window.removeEventListener("pointermove", handleResizeMove)
      window.removeEventListener("pointerup", handleResizeEnd)
    }
  }, [isResizing, windowSize])

  if (!position) return null

  return (
    <div ref={constraintsRef} className="fixed inset-0 z-50 pointer-events-none">
      <motion.div
        ref={windowRef}
        drag={!isMaximized && !isResizing && !isMobile}
        dragControls={dragControls}
        dragListener={false}
        dragMomentum={false}
        dragElastic={0}
        dragConstraints={constraintsRef}
        onDragStart={() => setIsDragging(true)}
        onDragEnd={() => setIsDragging(false)}
        initial={{
          opacity: 0,
          scale: 0.9,
          x: position.x,
          y: position.y,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          x: isMaximized ? 0 : undefined,
          y: isMaximized ? 0 : undefined,
        }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 30,
        }}
        className={`pointer-events-auto rounded-2xl overflow-hidden ${isMaximized ? "fixed top-4 left-4 right-4 bottom-4" : "absolute top-0 left-0"
          }`}
        style={{
          width: isMaximized ? "auto" : dimensions.width,
          height: isMaximized ? "auto" : dimensions.height,
          background: "var(--glass-bg)",
          backdropFilter: "blur(40px)",
          WebkitBackdropFilter: "blur(40px)",
          border: "1px solid var(--glass-border)",
          boxShadow: `
            0 25px 50px -12px var(--glass-shadow),
            0 0 0 1px rgba(255, 255, 255, 0.1),
            inset 0 1px 0 rgba(255, 255, 255, 0.2)
          `,
        }}
      >
        {/* Window Header */}
        <div
          onPointerDown={startDrag}
          className={`flex items-center justify-between px-4 py-3 border-b border-border/50 select-none ${isMobile ? "cursor-default" : "cursor-grab active:cursor-grabbing"
            }`}
        >
          <div className="flex items-center gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation()
                onClose()
              }}
              className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors"
              aria-label="Close window"
            />
            <button
              onClick={(e) => {
                e.stopPropagation()
                setIsMaximized(!isMaximized)
              }}
              className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 transition-colors"
              aria-label="Maximize window"
            />
          </div>
          <span className="text-sm font-medium text-foreground/70">{title}</span>
          <div className="w-8" />
        </div>

        {/* Window Content */}
        <div
          className="p-6 overflow-y-auto"
          style={{ height: isMaximized ? "calc(100% - 48px)" : dimensions.height - 48 }}
        >
          {children}
        </div>

        {!isMaximized && !isMobile && (
          <div
            onPointerDown={handleResizeStart}
            className="absolute bottom-1 right-1 w-5 h-5 cursor-se-resize flex items-end justify-end p-0.5 opacity-40 hover:opacity-70 transition-opacity"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M10 2L2 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M10 6L6 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M10 10L10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
        )}
      </motion.div>
    </div>
  )
}
