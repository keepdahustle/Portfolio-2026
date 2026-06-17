'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, GitBranch, X } from 'lucide-react'

interface Project {
  id: number
  title: string
  description: string
  longDescription: string
  image: string
  technologies: string[]
  features: string[]
  links: {
    github?: string
    live?: string
    publication?: string
  }
}

const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Analytics Dashboard & Forecasting',
    description: 'End-to-end analytics platform with predictive modeling',
    longDescription:
      'Developed a comprehensive e-commerce analytics dashboard using Python, Dash, and Plotly. Analyzed 8,000+ customer records across 20 countries with advanced segmentation, RFM analysis, and churn prediction. Implemented SARIMA and Prophet forecasting models achieving 96% accuracy on 12-month revenue projections.',
    image: '/Satrio Aji - Portfolio 2026.png?height=400&width=600',
    technologies: ['Python', 'Dash', 'Plotly', 'SARIMA', 'Prophet', 'SQL'],
    features: ['RFM Segmentation', 'Real-time Cross-filtering', 'Predictive Forecasting', 'Geographic Analysis'],
    links: {
      github: 'https://github.com/keepdahustle/E-Commerce-Analytic-and-Forecasting-Dasboard.git',
    },
  },
  {
    id: 2,
    title: 'Tesla Stock Price Predictive Analytics',
    description: 'Time-series analysis dashboard with advanced forecasting',
    longDescription:
      'Built an interactive stock price prediction system analyzing 10,000+ historical data points. Implemented SARIMA and Prophet models with comprehensive evaluation metrics (MAE, RMSE, MAPE). Features real-time trend analysis, model comparison, and historical visualization for data-driven investment decisions.',
    image: '/Satrio Aji - Portfolio 2026 (1).png?height=400&width=600',
    technologies: ['Python', 'Plotly', 'Pandas', 'SARIMA', 'Prophet', 'EDA'],
    features: ['Time-series Analysis', 'Model Evaluation', 'Interactive Visualization', 'Trend Forecasting'],
    links: {
      github: 'https://github.com/keepdahustle/TSLA-Analytics.git',
    },
  },
  {
    id: 3,
    title: 'ARPY: Augmented Reality for Python Education',
    description: 'IEEE-published AR learning platform for programming',
    longDescription:
      'Pioneering AR application designed to enhance Python programming comprehension through immersive visualization. Published at International Conference on Software Engineering and Information Technology 2025. Combines Unity, Vuforia, and interactive design to make complex programming concepts intuitive and engaging.',
    image: '/Satrio Aji - Portfolio 2026 (2).png?height=400&width=600',
    technologies: ['Unity', 'Vuforia', 'C#', 'AR Development', 'Educational Design'],
    features: ['Immersive Visualization', 'Interactive Learning', 'Real-time Feedback', 'Cross-platform'],
    links: {
      publication: 'https://ieeexplore.ieee.org/document/11290904',
    },
  },
  {
    id: 4,
    title: '3D Generalist Commercial Works',
    description: 'Professional 3D assets for industrial & corporate clients',
    longDescription:
      'Delivered 30+ commercial 3D projects for clients across 16+ countries including Pertamina, Bohai Drilling Service, and PT. technical visualization companies. Specialized in character modeling, industrial asset creation, technical rendering, and architectural visualization for corporate presentations and technical documentation.',
    image: '/3dddd.png?height=400&width=600',
    technologies: ['Blender', '3D Modeling', 'Rendering', 'Animation', 'VFX', 'Substance Designer'],
    features: ['High-poly Modeling', 'Photorealistic Rendering', 'Technical Animation', 'Client Collaboration'],
    links: {
      live: 'https://fiverr.com/users/keepdahustle',
    },
  },
]

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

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
              Portfolio
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white max-w-3xl text-balance">
            Featured Projects
          </h2>
        </motion.div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div className="glass-dark overflow-hidden rounded-xl border-[#ff5500]/20 hover:border-[#ff5500] transition-all duration-300 ease-out">
                {/* Image */}
                <div className="relative h-64 md:h-72 overflow-hidden bg-[#1a1a1a]">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-all duration-300 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out" />
                </div>

                {/* Content */}
                <div className="p-6 md:p-8">
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-[#ff5500] smooth-transition">
                    {project.title}
                  </h3>
                  <p className="text-sm md:text-base text-[#a0a0a0] mb-6">{project.description}</p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.slice(0, 3).map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs bg-[#ff5500]/10 text-[#ff5500] rounded-full border border-[#ff5500]/20"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-3 py-1 text-xs text-[#a0a0a0]">+{project.technologies.length - 3}</span>
                    )}
                  </div>

                  {/* View more button */}
                  <button className="inline-flex items-center gap-2 text-[#ff5500] font-semibold hover:gap-3 transition-all duration-300 ease-out">
                    View Project <ExternalLink size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 bg-black/80 z-40 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-dark max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-xl p-8"
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 text-[#a0a0a0] hover:text-white transition-all duration-300 ease-out"
              >
                <X size={24} />
              </button>

              {/* Modal content */}
              <div className="space-y-6">
                {/* Title */}
                <h2 className="text-3xl md:text-4xl font-bold text-white">{selectedProject.title}</h2>

                {/* Description */}
                <p className="text-base md:text-lg text-[#a0a0a0] leading-relaxed">
                  {selectedProject.longDescription}
                </p>

                {/* Technologies */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Technologies</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-4 py-2 text-sm bg-[#ff5500]/10 text-[#ff5500] rounded-lg border border-[#ff5500]/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Key Features</h3>
                  <ul className="space-y-2">
                    {selectedProject.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-[#a0a0a0]">
                        <span className="w-2 h-2 bg-[#ff5500] rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Links */}
                <div className="flex gap-4 pt-6 border-t border-white/10">
                  {selectedProject.links.github && (
                    <a
                      href={selectedProject.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-6 py-3 bg-[#1a1a1a] hover:bg-[#2a2a2a] text-white rounded-lg transition-all duration-300 ease-out"
                    >
                      <GitBranch size={18} /> GitHub
                    </a>
                  )}
                  {selectedProject.links.live && (
                    <a
                      href={selectedProject.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-6 py-3 bg-[#ff5500] hover:bg-[#ff6a1a] text-white rounded-lg transition-all duration-300 ease-out font-semibold"
                    >
                      <ExternalLink size={18} /> View Live
                    </a>
                  )}
                  {selectedProject.links.publication && (
                    <a
                      href={selectedProject.links.publication}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-6 py-3 bg-[#ff5500] hover:bg-[#ff6a1a] text-white rounded-lg transition-all duration-300 ease-out font-semibold"
                    >
                      <ExternalLink size={18} /> Read Publication
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
