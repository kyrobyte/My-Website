"use client"

import { motion } from "framer-motion"
import { X } from "lucide-react"
import { useEffect } from "react"

export interface Photo {
    id: number
    query: string
    description: string
    height: number
    src?: string
}

interface LightboxProps {
    photo: Photo
    onClose: () => void
}

export function Lightbox({ photo, onClose }: LightboxProps) {
    // Prevent scrolling when lightbox is open
    useEffect(() => {
        document.body.style.overflow = "hidden"
        return () => {
            document.body.style.overflow = "unset"
        }
    }, [])

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-xl"
            onClick={onClose}
        >
            {/* Stable Close Button - Fixed relative to viewport */}
            <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="fixed top-6 right-6 z-[1000] p-2 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md transition-all duration-300"
                aria-label="Close"
            >
                <X className="w-8 h-8" />
            </motion.button>

            {/* Image Container */}
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="relative flex flex-col items-center justify-center max-w-[90vw] max-h-[85vh]"
                onClick={(e) => e.stopPropagation()}
            >
                <img
                    src={photo.src || `/.jpg?height=${photo.height}&width=800&query=${encodeURIComponent(photo.query)}`}
                    alt={photo.description}
                    className="w-auto h-auto max-w-full max-h-[80vh] object-contain rounded shadow-[0_0_50px_rgba(0,0,0,0.5)]"
                />

                {/* Caption */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mt-4 px-6 py-3 bg-black/50 backdrop-blur-md rounded-full border border-white/10 text-white/90 text-sm md:text-base max-w-2xl text-center"
                >
                    {photo.description}
                </motion.div>
            </motion.div>
        </motion.div>
    )
}
