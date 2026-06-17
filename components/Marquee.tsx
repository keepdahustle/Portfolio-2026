'use client'

import { motion } from 'framer-motion'

interface MarqueeProps {
  text: string
  speed?: number
  reverse?: boolean
}

export default function Marquee({ text, speed = 50, reverse = false }: MarqueeProps) {
  const duplicatedText = Array(4).fill(text)

  return (
    <div className="w-full overflow-hidden bg-[#121212] py-8 md:py-12 border-y border-[#2a2a2a]">
      <motion.div
        className="flex whitespace-nowrap gap-8 md:gap-12"
        animate={{
          x: reverse ? ['0%', '-100%'] : ['-100%', '0%'],
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {duplicatedText.map((item, index) => (
          <span
            key={index}
            className="text-2xl md:text-4xl lg:text-5xl font-bold text-white whitespace-nowrap flex items-center gap-8 md:gap-12"
          >
            {item}
            <span className="text-[#ff5500] text-3xl md:text-5xl lg:text-6xl">◆</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
