"use client"

import { motion } from "framer-motion"

const skillCategories = [
  {
    name: "Languages",
    skills: ["Python", "Java", "C++", "SQL", "Bash"],
  },
  {
    name: "Frameworks & Libraries",
    skills: ["HTML", "CSS"],
  },
  {
    name: "Security & DevOps",
    skills: ["Wireshark", "Burp Suite", "Nmap", "Docker", "Linux"],
  }
]

export function SkillsContent() {
  return (
    <div className="space-y-6">
      <p className="text-foreground/80 leading-relaxed">
        Technical skills spanning cybersecurity, data science, and full-stack development.
      </p>

      <div className="grid gap-6">
        {skillCategories.map((category, catIndex) => (
          <motion.div
            key={category.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: catIndex * 0.1 }}
          >
            <h3 className="text-sm font-semibold text-foreground/60 uppercase tracking-wider mb-3">{category.name}</h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, skillIndex) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: catIndex * 0.1 + skillIndex * 0.05 }}
                  className="px-3 py-1.5 text-sm rounded-full bg-primary/10 text-foreground border border-border/50 hover:bg-primary/20 hover:border-primary/30 transition-colors cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
