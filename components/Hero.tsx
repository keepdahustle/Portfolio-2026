'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <div className="relative w-full min-h-screen bg-[#0b0b0b] flex items-center justify-center overflow-hidden pt-20 md:pt-0">
      {/* Animated background gradient */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 bg-[#ff5500] rounded-full blur-3xl opacity-10"
          animate={{
            y: [0, 30, 0],
            x: [0, 30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <motion.div
        className="relative z-10 container-max w-full px-4 md:px-8"
        variants={containerVariants}
        initial="hidden"
        animate={isLoaded ? 'visible' : 'hidden'}
      >
        <div className="flex flex-col gap-8 md:gap-12">
          {/* Main headline */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight text-balance">
              SATRIO AJI
              <br />
              <span className="text-[#ff5500]">NUGROHO</span>
            </h1>
          </motion.div>

          {/* Sub-headline */}
          <motion.div variants={itemVariants} className="space-y-2">
            <p className="text-xl md:text-2xl lg:text-3xl text-[#a0a0a0] font-light">
              3D Artist & AI Engineer
            </p>
            <p className="text-sm md:text-base text-[#707070] max-w-md">
              Bridging the worlds of creative 3D design and deep learning innovation
            </p>
          </motion.div>

          {/* CTA Button */}
          <motion.div variants={itemVariants} className="pt-4">
            <button className="group relative px-8 py-4 md:px-10 md:py-5 bg-[#ff5500] text-white font-semibold text-sm md:text-base rounded-lg hover:bg-[#ff6a1a] transition-all duration-300 ease-out overflow-hidden">
                <span className="relative z-10 flex items-center gap-2">
                  View My Works
                  <span className="group-hover:translate-x-1 transition-all duration-300 ease-out">→</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#ff5500] to-[#ff8533] opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out" />
            </button>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          animate={{ y: [0, 10, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <p className="text-xs text-[#707070] uppercase tracking-wider">Scroll to explore</p>
          <ChevronDown size={20} className="text-[#ff5500]" />
        </motion.div>
      </motion.div>
    </div>
  )
}
