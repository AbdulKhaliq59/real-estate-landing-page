'use client'

import { motion } from 'framer-motion'
import {
  Search,
  Heart,
  Video,
  TrendingUp,
  Users,
  Lock,
  Globe,
  Moon,
} from 'lucide-react'

const features = [
  {
    icon: Search,
    title: 'Advanced Search',
    description: 'Filter by price, location, type, and amenities',
  },
  {
    icon: Heart,
    title: 'Save Favorites',
    description: 'Bookmark properties and create collections',
  },
  {
    icon: Video,
    title: 'Virtual Tours',
    description: 'View 360° property walkthroughs',
  },
  {
    icon: TrendingUp,
    title: 'Price Tracking',
    description: 'Monitor price changes and market trends',
  },
  {
    icon: Users,
    title: 'Agent Directory',
    description: 'Browse verified real estate agents',
  },
  {
    icon: Lock,
    title: 'Secure Messaging',
    description: 'Safe communication with sellers',
  },
  {
    icon: Globe,
    title: 'Multi-Language',
    description: 'Available in 10+ languages',
  },
  {
    icon: Moon,
    title: 'Dark Mode',
    description: 'Beautiful interface in light or dark theme',
  },
]

export default function FeaturesGrid() {
  return (
    <section id="features" className="relative py-24 px-4 md:px-6 bg-gradient-to-b from-white to-gray-50 dark:from-[#0F172A] dark:to-[#1a2844] overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/2 -right-96 w-96 h-96 bg-gradient-to-bl from-yellow-300/5 to-transparent rounded-full blur-3xl -z-10" />
      
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-light text-[#111827] dark:text-white mb-4 tracking-tight">
            Powerful Features
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Everything you need to find and manage your next property with ease
          </p>
        </motion.div>

        {/* Features Grid with progressive reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.3 } }}
                className="group relative p-6 rounded-2xl bg-gradient-to-br from-white/60 to-white/30 dark:from-[#1E293B]/40 dark:to-[#1E293B]/10 backdrop-blur-2xl border border-white/50 dark:border-white/5 shadow-[0_4px_16px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.2)] hover:shadow-[0_16px_32px_rgba(245,158,11,0.1)] dark:hover:shadow-[0_16px_32px_rgba(245,158,11,0.08)] transition-all duration-500 cursor-pointer"
              >
                {/* Icon with gradient background */}
                <motion.div
                  className="mb-4 inline-flex p-3 rounded-xl bg-gradient-to-br from-yellow-100 to-yellow-50 dark:from-yellow-500/20 dark:to-yellow-600/10 group-hover:from-yellow-200 dark:group-hover:from-yellow-500/30 transition-all duration-300"
                  whileHover={{ scale: 1.1 }}
                >
                  <Icon className="w-6 h-6 text-[#F59E0B]" />
                </motion.div>

                <h3 className="font-semibold text-[#111827] dark:text-white mb-2 group-hover:text-[#F59E0B] transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>

                {/* Subtle corner accent */}
                <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-yellow-400/5 to-transparent rounded-bl-2xl pointer-events-none" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
