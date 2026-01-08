"use client"

import { motion } from "framer-motion"
import { Youtube, Github, Instagram, Linkedin, Mail } from "lucide-react"

const socials = [
  { name: "YouTube", icon: Youtube, href: "https://www.youtube.com/@thekunalpahuja", color: "#FF0000" },
  { name: "GitHub", icon: Github, href: "https://github.com/kyrobyte", color: "currentColor" },
  { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/thekunalpahuja_", color: "#E4405F" },
  { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/in/kunal-pahuja-6aa72b311/", color: "#0A66C2" },
  { name: "Email", icon: Mail, href: "mailto:kunalrpahuja@gmail.com", color: "#EA4335" },
]

export function SocialsContent() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex items-center justify-center gap-8 py-8"
    >
      {socials.map((social, index) => (
        <motion.a
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1, duration: 0.3 }}
          whileHover={{ scale: 1.2, y: -5 }}
          whileTap={{ scale: 0.95 }}
          className="p-4 rounded-2xl transition-all duration-300"
          style={{
            background: "var(--glass-bg)",
            backdropFilter: "blur(12px)",
            border: "1px solid var(--glass-border)",
          }}
          aria-label={`Visit ${social.name}`}
        >
          <social.icon className="w-12 h-12 transition-colors duration-300" style={{ color: social.color }} />
        </motion.a>
      ))}
    </motion.div>
  )
}
