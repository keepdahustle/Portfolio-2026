'use client'

import { motion } from 'framer-motion'

const stats = [
  { label: '5+ Years', value: 'Creative Industry' },
  { label: '30+ Projects', value: 'Global Reach' },
  { label: '3.89 IPK', value: 'Telkom University' },
  { label: '96% Accuracy', value: 'AI Predictive Models' },
]

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="section-padding bg-[#0b0b0b] relative overflow-hidden">
      <div className="container-max">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-24"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-1 bg-[#ff5500]" />
            <span className="text-sm font-semibold text-[#ff5500] uppercase tracking-widest">
              About Me
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white max-w-3xl text-balance">
            You can&apos;t use up creativity. The more you use, the more you have in your significant mind.
          </h2>
        </motion.div>

        {/* Stats grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-20 md:mb-32"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-dark p-6 md:p-8 rounded-xl hover:border-[#ff5500]/30 border-[#ff5500]/20 hover:border-[#ff5500]/50 transition-all duration-300 ease-out"
            >
              <div className="text-2xl md:text-3xl font-bold text-[#ff5500] mb-2">
                {stat.label}
              </div>
              <p className="text-sm md:text-base text-[#a0a0a0]">{stat.value}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* About description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-3xl"
        >
          <p className="text-lg md:text-xl text-[#a0a0a0] leading-relaxed mb-8">
            With 5+ years of experience in the creative industry, I&apos;ve evolved from a 3D artist into an AI engineer. I specialize in bridging the gap between creative design and advanced technology, delivering solutions that are both visually stunning and technically sophisticated.
          </p>
          <p className="text-lg md:text-xl text-[#a0a0a0] leading-relaxed">
            Currently pursuing my degree at Telkom University while actively contributing to the Center of Excellence in Artificial Intelligence. My passion lies in developing intelligent systems that solve real-world problems and creating immersive visual experiences.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
