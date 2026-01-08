"use client"

import { motion } from "framer-motion"

export function AboutContent() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      <h2 className="text-2xl font-bold text-foreground">Hello, I'm Kunal</h2>
      <p className="text-foreground/80 leading-relaxed">
        I&apos;m a computer science student at Rensselaer Polytechnic Institute (RPI), passionate about cyber security and data science.
      </p>
      <p className="text-foreground/80 leading-relaxed">
        When I&apos;m not coding, I&apos;ll be researching history or exploring the world through my camera lens.                            
      </p>
      
      <div className="pt-4 border-t border-border/50">
        <p className="text-sm text-muted-foreground">Currently based in Troy, NY 📍</p>
      </div>
    </motion.div>
  )
}
