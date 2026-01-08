"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, X } from "lucide-react"

const blogPosts = [
  {
    id: 1,
    title: "Example 1",
    date: "...",
    content:
      "Some text 1...",
  },
  {
    id: 2,
    title: "Example 2",
    date: "...",
    content:
      "Some text 2...",
  },
  {
    id: 3,
    title: "Example 3",
    date: "...",
    content:
      "Some text 3...",
  },
]

export function BlogContent() {
  const [openTabs, setOpenTabs] = useState([blogPosts[0]])
  const [activeTab, setActiveTab] = useState(blogPosts[0].id)

  const allTabsOpen = openTabs.length === blogPosts.length

  const addNextTab = () => {
    if (allTabsOpen) return

    const openIds = new Set(openTabs.map((t) => t.id))
    const nextPost = blogPosts.find((p) => !openIds.has(p.id))

    if (nextPost) {
      setOpenTabs([...openTabs, nextPost])
      setActiveTab(nextPost.id)
    }
  }

  const closeTab = (id: number) => {
    if (openTabs.length === 1) return

    const newTabs = openTabs.filter((t) => t.id !== id)
    setOpenTabs(newTabs)

    if (activeTab === id) {
      setActiveTab(newTabs[newTabs.length - 1].id)
    }
  }

  const activePost = openTabs.find((t) => t.id === activeTab)

  return (
    <div className="space-y-4">
      {/* Tab Bar */}
      <div className="flex items-center gap-1 border-b border-border/50 pb-2 overflow-x-auto">
        {openTabs.map((tab) => (
          <motion.button
            key={tab.id}
            layout
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm whitespace-nowrap transition-colors ${
              activeTab === tab.id ? "bg-primary/20 text-foreground" : "text-muted-foreground hover:bg-muted"
            }`}
          >
            <span className="max-w-[120px] truncate">{tab.title}</span>
            {openTabs.length > 1 && (
              <X
                className="w-3 h-3 opacity-50 hover:opacity-100"
                onClick={(e) => {
                  e.stopPropagation()
                  closeTab(tab.id)
                }}
              />
            )}
          </motion.button>
        ))}

        {/* Add/Disabled Button */}
        <motion.button
          onClick={addNextTab}
          disabled={allTabsOpen}
          className={`p-1.5 rounded-lg transition-all ${
            allTabsOpen
              ? "text-muted-foreground/30 cursor-not-allowed"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
          whileHover={!allTabsOpen ? { scale: 1.1 } : {}}
          whileTap={!allTabsOpen ? { scale: 0.95 } : {}}
          aria-label={allTabsOpen ? "All posts open" : "Open next post"}
        >
          <AnimatePresence mode="wait">
            {allTabsOpen ? (
              <motion.div
                key="x"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className="w-4 h-4" />
              </motion.div>
            ) : (
              <motion.div
                key="plus"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Plus className="w-4 h-4" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activePost && (
          <motion.article
            key={activePost.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-3"
          >
            <div>
              <h3 className="text-xl font-bold text-foreground">{activePost.title}</h3>
              <p className="text-sm text-muted-foreground">{activePost.date}</p>
            </div>
            <p className="text-foreground/80 leading-relaxed">{activePost.content}</p>
          </motion.article>
        )}
      </AnimatePresence>
    </div>
  )
}
