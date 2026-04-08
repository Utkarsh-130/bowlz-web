"use client"

import React from "react"
import { motion } from "framer-motion"

interface PageWrapperProps {
  children: React.ReactNode
}

const PageWrapper: React.FC<PageWrapperProps> = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ 
        type: "spring", 
        stiffness: 100, 
        damping: 20,
        duration: 0.5 
      }}
      className="w-full h-full flex flex-col"
    >
      {children}
    </motion.div>
  )
}

export default PageWrapper
