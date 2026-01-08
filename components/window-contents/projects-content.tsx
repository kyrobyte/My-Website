"use client"

import { motion } from "framer-motion"

export function ProjectsContent() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex items-center justify-center min-h-[200px]"
    >
      <p className="text-2xl font-bold pulse-glow">Coming soon...</p>
    </motion.div>
  )
}
