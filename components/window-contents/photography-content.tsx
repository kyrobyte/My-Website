"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

export interface Photo {
  id: number
  query: string
  description: string
  height: number
  src?: string
}

const photos: Photo[] = [
  {
    id: 1,
    query: "mountain landscape forest horizon cloudy sky",
    description:
      "A vast horizon of endless pines and lakes under a moody sky, viewed from the mountain peak.",
    height: 400,
    src: "/forest_horizon.jpeg"
  },
  {
    id: 2,
    query: "new york city times square street urban",
    description: "The pulse of Times Square in the afternoon, surrounded by towering screens and the endless rhythm of the city.",
    height: 300,
    src: "/nyc.jpeg"
  },
  {
    id: 3,
    query: "new york stock exchange facade architecture details",
    description: "Sunlight grazing the Corinthian columns of the New York Stock Exchange, capturing the weight of financial history.",
    height: 500,
    src: "/nyse_close.jpeg"
  },
  {
    id: 4,
    query: "acadia national park jordan pond lake mountains",
    description: "Crystal clear waters at the foot of the mountains, capturing the serene stillness of the national park.",
    height: 350,
    src: "/maine_lake.jpeg"
  },
  {
    id: 5,
    query: "gothic church night architecture stone building",
    description: "Nocturnal silence at the campus chapel, where historic stone architecture meets the quiet of the night.",
    height: 450,
    src: "/rpi_quantum_church.jpeg"
  },
  {
    id: 6,
    query: "sunset park pond fountain silhouette bicycle",
    description: "Golden hour reflections by the water, framed by the silhouette of a quiet evening ride.",
    height: 320,
    src: "/pond.jpeg"
  },
]

export function PhotographyContent({ onPhotoSelect }: { onPhotoSelect: (photo: Photo) => void }) {



  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
        {photos.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
            whileHover={{ scale: 1.05, zIndex: 10, filter: "brightness(0.9)" }}
            onClick={() => onPhotoSelect(photo)}
            className="relative w-full mb-4 break-inside-avoid rounded-sm overflow-hidden cursor-pointer"
            style={{
              boxShadow: "0 4px 20px var(--glass-shadow)",
            }}
          >
            <img
              src={photo.src || `/.jpg?height=${photo.height}&width=300&query=${encodeURIComponent(photo.query)}`}
              alt={`Photography ${photo.id}`}
              className="w-full h-auto block transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
          </motion.div>
        ))}
      </div>


    </motion.div>
  )
}
