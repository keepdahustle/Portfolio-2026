'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronRight, Code, Box, Zap } from 'lucide-react'

const services = [
  {
    id: 1,
    title: 'AI Engineering & Modeling',
    description:
      'Deep Learning, Large Language Models (LLM), and predictive analytics. I develop intelligent systems that analyze complex data patterns and deliver actionable insights.',
    icon: Code,
    techStack: ['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Data Analytics'],
  },
  {
    id: 2,
    title: '3D Design & Generalist',
    description:
      'Character modeling, industrial visuals, and high-quality asset creation. From concept to final render, I deliver professional 3D assets for commercial clients.',
    icon: Box,
    techStack: ['Blender', '3D Modeling', 'Animation', 'Rendering', 'VFX'],
  },
  {
    id: 3,
    title: 'UI/UX & Interactive Media',
    description:
      'Augmented Reality experiences, interactive dashboards, and immersive web interfaces. Blending cutting-edge technology with intuitive user experiences.',
    icon: Zap,
    techStack: ['React', 'UI/UX Design', 'AR/VR', 'Web Development', 'Visualization'],
  },
]

export default function Services() {
  const [expandedId, setExpandedId] = useState<number | null>(1)

  return (
    <section className="section-padding bg-[#121212] relative overflow-hidden">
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
              Services
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white max-w-3xl text-balance">
            Services I Offer
          </h2>
        </motion.div>

        {/* Services grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            const isExpanded = expandedId === service.id

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                onHoverStart={() => setExpandedId(service.id)}
                className="group relative"
              >
                <div className="glass-dark p-8 md:p-10 rounded-xl h-full flex flex-col cursor-pointer border-[#ff5500]/20 hover:border-[#ff5500]/50 hover:bg-white/8 transition-all duration-300 ease-out">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-[#ff5500]/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#ff5500]/20 transition-all duration-300 ease-out">
                    <Icon size={32} className="text-[#ff5500]" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-start gap-2">
                    {service.title}
                    <ChevronRight
                      size={24}
                      className="text-[#ff5500] flex-shrink-0 group-hover:translate-x-1 transition-all duration-300 ease-out"
                    />
                  </h3>

                  {/* Description */}
                  <p className="text-[#a0a0a0] text-base leading-relaxed mb-6 flex-grow">
                    {service.description}
                  </p>

                  {/* Tech stack */}
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{
                      opacity: isExpanded ? 1 : 0,
                      height: isExpanded ? 'auto' : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                      {service.techStack.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 text-xs bg-[#ff5500]/10 text-[#ff5500] rounded-full border border-[#ff5500]/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
