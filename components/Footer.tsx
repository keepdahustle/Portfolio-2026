'use client'

import { motion } from 'framer-motion'
import { Mail, Share2, GitBranch, ExternalLink } from 'lucide-react'

export default function Footer() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  const socialLinks = [
    {
      icon: Mail,
      label: 'Email',
      href: 'mailto:satrioajidsgn@gmail.com',
      value: 'satrioajidsgn@gmail.com',
    },
    {
      icon: Share2,
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/strioaji',
      value: '@strioaji',
    },
    {
      icon: GitBranch,
      label: 'GitHub',
      href: 'https://github.com/keepdahustle',
      value: '@keepdahustle',
    },
  ]

  return (
    <footer className="bg-[#121212] border-t border-[#2a2a2a] relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute bottom-0 left-0 w-96 h-96 bg-[#ff5500] rounded-full blur-3xl opacity-5"
          animate={{
            y: [0, 30, 0],
            x: [0, -30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="relative z-10 section-padding">
        <div className="container-max">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 mb-16 md:mb-24"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Left section - Call to action */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-balance">
                  Let&apos;s Create Something Amazing Together
                </h2>
                <p className="text-lg text-[#a0a0a0]">
                  Ready to discuss your next project or collaborate on something groundbreaking?
                </p>
              </div>

              <button className="group relative px-8 py-4 md:px-10 md:py-5 bg-[#ff5500] text-white font-semibold text-sm md:text-base rounded-lg hover:bg-[#ff6a1a] transition-all duration-300 ease-out overflow-hidden">
                <span className="relative z-10 flex items-center gap-2">
                  Get In Touch
                  <span className="group-hover:translate-x-1 transition-all duration-300 ease-out">→</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#ff5500] to-[#ff8533] opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out" />
              </button>
            </motion.div>

            {/* Right section - Quick info */}
            <motion.div variants={itemVariants} className="flex flex-col justify-between space-y-8">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-semibold text-[#ff5500] uppercase tracking-widest mb-2">
                    Location
                  </h3>
                  <p className="text-[#a0a0a0]">Jakarta Selatan, Indonesia</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#ff5500] uppercase tracking-widest mb-2">
                    Availability
                  </h3>
                  <p className="text-[#a0a0a0]">Open for Collaborations</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-[#2a2a2a] to-transparent mb-12" />

          {/* Contact info */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-16 md:mb-24"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {socialLinks.map((link, index) => {
              const Icon = link.icon
              return (
                <motion.a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={itemVariants}
                  className="group glass-dark p-6 md:p-8 rounded-xl border-accent hover:border-[#ff5500] transition-all duration-300 ease-out"
                >
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 bg-[#ff5500]/10 rounded-lg flex items-center justify-center group-hover:bg-[#ff5500]/20 transition-all duration-300 ease-out">
                      <Icon size={24} className="text-[#ff5500]" />
                    </div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-[#ff5500] transition-all duration-300 ease-out">
                      {link.label}
                    </h3>
                  </div>
                  <p className="text-[#a0a0a0] text-sm break-all hover:text-white transition-all duration-300 ease-out">
                    {link.value}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-[#ff5500] text-sm font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out">
                    Connect <ExternalLink size={14} />
                  </div>
                </motion.a>
              )
            })}
          </motion.div>

          {/* Bottom footer */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center justify-between gap-8 py-8 border-t border-[#2a2a2a]"
          >
            <p className="text-sm text-[#707070] text-center md:text-left">
              © 2026 Satrio Aji Nugroho. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://linkedin.com/in/strioaji"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-[#1a1a1a] flex items-center justify-center hover:bg-[#ff5500] hover:text-white transition-all duration-300 ease-out"
              >
                <Share2 size={18} />
              </a>
              <a
                href="https://github.com/keepdahustle"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-[#1a1a1a] flex items-center justify-center hover:bg-[#ff5500] hover:text-white transition-all duration-300 ease-out"
              >
                <GitBranch size={18} />
              </a>
              <a
                href="mailto:satrioajidsgn@gmail.com"
                className="w-10 h-10 rounded-lg bg-[#1a1a1a] flex items-center justify-center hover:bg-[#ff5500] hover:text-white transition-all duration-300 ease-out"
              >
                <Mail size={18} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}

