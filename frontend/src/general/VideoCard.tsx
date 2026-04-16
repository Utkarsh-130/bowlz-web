"use client"

import { useRef, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTracker } from '@/context/TrackerContext'
import { IconCheck, IconPlus } from '@tabler/icons-react'

interface VideoCardProps {
  videoUrl: string
  name: string
  description: string
  instructions?: string
  calories?: number
}

export default function VideoCard({ videoUrl, name, description, instructions, calories }: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isTracked, setIsTracked] = useState(false)
  const { addCalories } = useTracker()

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.8
    }

    const callback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (!isSidebarOpen) {
            videoRef.current?.play().catch(() => { })
            setIsPlaying(true)
          }
        } else {
          videoRef.current?.pause()
          setIsPlaying(false)
        }
      })
    }

    const observer = new IntersectionObserver(callback, options)
    if (videoRef.current) {
      observer.observe(videoRef.current)
    }

    return () => {
      if (videoRef.current) {
        observer.unobserve(videoRef.current)
      }
    }
  }, [isSidebarOpen])

  const togglePlay = () => {
    if (isSidebarOpen) return
    if (isPlaying) {
      videoRef.current?.pause()
      setIsPlaying(false)
    } else {
      videoRef.current?.play().catch(() => { })
      setIsPlaying(true)
    }
  }

  const toggleSidebar = (e: React.MouseEvent) => {
    e.stopPropagation()
    const nextState = !isSidebarOpen
    setIsSidebarOpen(nextState)
    if (nextState) {
      videoRef.current?.pause()
      setIsPlaying(false)
    } else {
      videoRef.current?.play().catch(() => { })
      setIsPlaying(true)
    }
  }

  const handleTrack = () => {
    if (calories && !isTracked) {
      addCalories(calories)
      setIsTracked(true)
      setTimeout(() => setIsTracked(false), 2000)
    }
  }

  return (
    <motion.div 
      className={`video-card ${isSidebarOpen ? 'side-open' : ''}`} 
      onClick={togglePlay}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <video
        ref={videoRef}
        className="video-element"
        src={videoUrl}
        loop
        playsInline
        muted
      />
      
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            className="floating-sidebar open bg-neutral-950/80 backdrop-blur-xl border-l border-white/10" 
            onClick={(e) => e.stopPropagation()}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            <button className="close-btn text-white/50 hover:text-white" onClick={toggleSidebar}>&times;</button>
            <div className="sidebar-header mt-8 px-6">
              <h2 className="text-2xl font-bold text-white">{name}</h2>
              <div className="flex items-center justify-between mt-4">
                {calories && <div className="calories-badge bg-white/10 px-3 py-1 rounded-full text-sm font-medium text-white">{calories} kcal</div>}
                {calories && (
                  <motion.button
                    onClick={handleTrack}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold text-sm transition-all shadow-lg ${
                      isTracked 
                      ? 'bg-green-500 text-white' 
                      : 'bg-white text-black hover:bg-neutral-200'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {isTracked ? <IconCheck size={16} /> : <IconPlus size={16} />}
                    {isTracked ? 'Tracked' : 'Track current dish'}
                  </motion.button>
                )}
              </div>
            </div>
            <div className="sidebar-body px-6 mt-8 overflow-y-auto max-h-[60vh] scrollbar-hide">
              <h3 className="text-white/60 text-xs font-bold uppercase tracking-wider mb-4">Preparation</h3>
              <div className="instructions-content text-white/80 leading-relaxed">
                {instructions || "No instructions provided for this item."}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="video-overlay pointer-events-none p-8 flex flex-col justify-end h-full bg-gradient-to-t from-black/80 via-transparent to-transparent">
        <div className="video-info max-w-[80%]">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="text-3xl font-bold text-white mb-2"
          >
            {name}
          </motion.h2>
          <motion.p 
            className="video-description text-white/70 line-clamp-2 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            {description}
          </motion.p>
        </div>
        <div className="pointer-events-auto mt-6">
          <motion.button 
            className="how-to-make-btn bg-white/10 backdrop-blur-md border border-white/20 text-white px-6 py-2 rounded-full font-bold hover:bg-white/20 transition-all" 
            onClick={toggleSidebar}
            whileHover={{ scale: 1.05, background: "rgba(255,255,255,0.2)" }}
            whileTap={{ scale: 0.95 }}
          >
            Learn how to cook
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}
