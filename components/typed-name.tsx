"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"

// Sequence: EN -> SA -> SD -> EN -> STOP
const names = [
  { text: "Kunal Pahuja", lang: "en", font: "var(--font-ubuntu)" },   // 0: Start EN
  { text: "कुणाल पाहुजा", lang: "sa", font: "var(--font-display)" },  // 1: Then SA
  { text: "ڪنول پهوجا", lang: "sd", font: "var(--font-display)" },    // 2: Then SD
  { text: "Kunal Pahuja", lang: "en", font: "var(--font-ubuntu)" },   // 3: End EN
]

export function TypedName() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isTyping, setIsTyping] = useState(true)
  const [isStopped, setIsStopped] = useState(false)

  useEffect(() => {
    // If we've finished the sequence, do nothing
    if (isStopped) return

    const targetText = names[currentIndex].text

    // TYPING PHASE
    if (isTyping) {
      if (displayText.length < targetText.length) {
        // Continue typing
        const timeout = setTimeout(() => {
          setDisplayText(targetText.slice(0, displayText.length + 1))
        }, 100 + Math.random() * 50) // Slight random variation for realism
        return () => clearTimeout(timeout)
      } else {
        // Finished typing this word
        if (currentIndex === names.length - 1) {
          // If it's the last one, STOP here.
          setIsStopped(true)
        } else {
          // Otherwise wait, then delete
          const timeout = setTimeout(() => {
            setIsTyping(false)
          }, 2000)
          return () => clearTimeout(timeout)
        }
      }
    }
    // DELETING PHASE
    else {
      if (displayText.length > 0) {
        // Continue deleting
        const timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1))
        }, 50)
        return () => clearTimeout(timeout)
      } else {
        // Finished deleting, move to next word
        setCurrentIndex((prev) => prev + 1)
        setIsTyping(true)
      }
    }
  }, [displayText, isTyping, currentIndex, isStopped])

  const isRTL = names[currentIndex].lang === "sd"

  return (
    <div
      id="name-anchor"
      className="relative h-12 md:h-16 flex items-center justify-center cursor-pointer px-4"
    >
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 120% 100% at 50% 50%, var(--name-glow-color) 0%, transparent 40%)`,
          filter: "blur(30px)",
          opacity: 0.3,
        }}
      />

      {/* 
        We use a simpler structure here to avoid layout shifts.
        The key change helps Framer Motion exit/enter animations if needed,
        but for simple text replacement, we keep the container stable.
      */}
      <h1
        className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-primary select-none flex items-center"
        style={{
          fontFamily: names[currentIndex].font,
          textShadow:
            "0 0 10px var(--name-glow-color), 0 0 20px var(--name-glow-color), 0 0 30px var(--name-glow-color)",
          // Ensure cursor: none so the fluid cursor is visible if needed (via global CSS or direct style)
          cursor: "none",
        }}
        dir={isRTL ? "rtl" : "ltr"}
      >
        <span style={{ unicodeBidi: isRTL ? "bidi-override" : "normal", direction: isRTL ? "rtl" : "ltr" }}>
          {displayText}
        </span>
        <span
          className="cursor-blink inline-flex items-center text-primary"
          style={{
            fontFamily: "monospace",
            marginLeft: "0.25rem",
            marginTop: "-0.1em",
            lineHeight: 1,
            opacity: 1,
          }}
        >
          █
        </span>
      </h1>
    </div>
  )
}
