"use client"

import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

export function FluidCursor() {
    const [isHovered, setIsHovered] = useState(false)
    const [isMobile, setIsMobile] = useState(false)
    const [isDark, setIsDark] = useState(false)

    // Mouse position state
    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)

    // Smooth spring animation for cursor movement
    const springConfig = { damping: 25, stiffness: 400, mass: 0.5 }
    const cursorX = useSpring(mouseX, springConfig)
    const cursorY = useSpring(mouseY, springConfig)

    useEffect(() => {
        const checkState = () => {
            setIsMobile(window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768)
            setIsDark(document.documentElement.classList.contains("dark"))
        }

        checkState()
        window.addEventListener("resize", checkState)

        const observer = new MutationObserver(checkState)
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })

        const moveCursor = (e: MouseEvent) => {
            mouseX.set(e.clientX)
            mouseY.set(e.clientY)
        }

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement
            // Trigger hover scale for any clickable element
            // performance optimization: no getComputedStyle here
            if (
                target.tagName === "BUTTON" ||
                target.tagName === "A" ||
                target.closest("button") ||
                target.closest("a") ||
                target.role === "button" ||
                target.classList.contains("clickable")
            ) {
                setIsHovered(true)
            } else {
                setIsHovered(false)
            }
        }

        window.addEventListener("mousemove", moveCursor)
        window.addEventListener("mouseover", handleMouseOver)

        return () => {
            window.removeEventListener("resize", checkState)
            observer.disconnect()
            window.removeEventListener("mousemove", moveCursor)
            window.removeEventListener("mouseover", handleMouseOver)
        }
    }, [mouseX, mouseY])

    const [isVisible, setIsVisible] = useState(true)

    useEffect(() => {
        const handleVisibilityChange = () => {
            if (document.hidden) {
                setIsVisible(false)
            } else {
                setIsVisible(true)
            }
        }

        document.addEventListener("visibilitychange", handleVisibilityChange)

        return () => {
            document.removeEventListener("visibilitychange", handleVisibilityChange)
        }
    }, [])

    if (isMobile) return null

    return (
        <motion.div
            className="custom-cursor fixed top-0 left-0 pointer-events-none z-[99999] rounded-full backdrop-blur-[4px]"
            style={{
                x: cursorX,
                y: cursorY,
                translateX: "-50%",
                translateY: "-50%",
                backgroundColor: isDark
                    ? "rgba(255, 255, 255, 0.2)"
                    : "rgba(75, 83, 32, 0.3)",
                border: isDark
                    ? "1px solid rgba(255, 255, 255, 0.8)"
                    : "1px solid rgba(75, 83, 32, 0.5)",
                boxShadow: isDark
                    ? "0 0 20px rgba(128, 0, 0, 0.6)"
                    : "0 0 20px rgba(75, 83, 32, 0.4)"
            }}
            animate={{
                width: isHovered ? 40 : 24,
                height: isHovered ? 40 : 24,
                opacity: isVisible ? 1 : 0,
            }}
            transition={{
                type: "spring",
                stiffness: 400,
                damping: 25,
            }}
        />
    )
}
