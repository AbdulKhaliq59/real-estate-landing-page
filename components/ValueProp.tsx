'use client'

import { motion } from 'framer-motion'
import { ShieldCheck, Search, MessageCircle } from 'lucide-react'

const features = [
  {
    icon: ShieldCheck,
    title: 'Verified Listings',
    description: 'Browse thousands of verified properties from trusted sellers and agents',
  },
  {
    icon: Search,
    title: 'Easy Search & Filters',
    description: 'Find exactly what you need with powerful search and advanced filtering options',
  },
  {
    icon: MessageCircle,
    title: 'Direct Communication',
    description: 'Connect directly with property owners and agents through in-app messaging',
  },
]

export default function ValueProp() {
  return (
    <section className="relative py-24 px-4 md:px-6 bg-white dark:bg-[#0F172A] overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-yellow-200/10 to-transparent rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-200/5 to-transparent rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-light text-[#111827] dark:text-white mb-4 tracking-tight">
            Why Choose Real Estate Ease?
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Discover the features that make finding your perfect home effortless and enjoyable
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, staggerChildren: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                whileHover={{ y: -12, transition: { duration: 0.3 } }}
                className="group relative p-8 rounded-3xl bg-gradient-to-br from-white/80 to-white/40 dark:from-[#1E293B]/60 dark:to-[#1E293B]/20 backdrop-blur-2xl border border-white/50 dark:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:shadow-[0_16px_48px_rgba(245,158,11,0.15)] dark:hover:shadow-[0_16px_48px_rgba(245,158,11,0.1)] transition-all duration-500"
              >
                {/* Icon Container with glow */}
                <motion.div
                  className="mb-6 w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-400 to-yellow-500 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300"
                  whileHover={{ scale: 1.1 }}
                >
                  <Icon className="w-8 h-8 text-white" />
                </motion.div>

                <h3 className="text-2xl font-semibold text-[#111827] dark:text-white mb-3 group-hover:text-[#F59E0B] transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-base">
                  {feature.description}
                </p>

                {/* Subtle border glow on hover */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-yellow-500/0 via-yellow-500/0 to-yellow-500/0 group-hover:from-yellow-500/20 group-hover:to-yellow-500/0 pointer-events-none transition-all duration-300" />
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
