'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 md:px-6 py-20">
      {/* Premium Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-50 to-white dark:from-[#0F172A] dark:via-[#1a2844] dark:to-[#0F172A] -z-10" />

      {/* Animated Glow Element */}
      <motion.div
        className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-yellow-300/20 to-transparent rounded-full blur-3xl -z-5"
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
      />

      <motion.div
        className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-blue-300/10 to-transparent rounded-full blur-3xl -z-5"
        animate={{
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
      />

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-[#111827] dark:text-white leading-tight"
          >
            Find Your{' '}
            <span className="bg-gradient-to-r from-[#F59E0B] via-[#D97706] to-[#B45309] bg-clip-text text-transparent">
              Perfect Home
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed max-w-lg"
          >
            Browse thousands of verified properties. Connect with trusted agents. Make your dream home a reality.
          </motion.p>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 pt-4"
          >
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                ))}
              </div>
              <span className="text-sm font-semibold text-[#111827] dark:text-white">4.9★ Rating</span>
            </div>
            <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">50K+ Downloads</span>
            <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">Trusted by Thousands</span>
          </motion.div>

          {/* CTA Buttons - Store Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 pt-6"
          >
            {/* App Store Badge */}
            <a
              href="#"
              className="inline-block transform hover:scale-105 transition-transform duration-300"
            >
              <div className="bg-black dark:bg-black text-white rounded-lg px-6 py-3 flex items-center gap-3 w-fit hover:opacity-80 transition-opacity">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.05 13.5c-.91 0-1.82-.45-2.36-1.36.64-.83 1.73-2.33 1.73-4.64 0-1.9-.73-3.64-2.04-4.91.27-.59.73-1.5 1.36-2.66h2.5a.5.5 0 0 0 .3-.9l-3.02-2.16a.5.5 0 0 0-.3-.1h-2.66c-.84 1.41-1.55 2.5-2.39 3.91-.83-1.41-1.55-2.5-2.39-3.91H6.71a.5.5 0 0 0-.3.1L3.39 2.03a.5.5 0 0 0 .3.9h2.5c.63 1.16 1.09 2.07 1.36 2.66-1.31 1.27-2.04 3.01-2.04 4.91 0 2.31 1.09 3.81 1.73 4.64-.54.91-1.45 1.36-2.36 1.36-.91 0-1.73-.41-2.36-1.27a.5.5 0 0 0-.84.48C1.82 17.8 3.27 19 5 19c1.73 0 3.18-1.2 3.91-2.87.73 1.67 2.18 2.87 3.91 2.87s3.18-1.2 3.91-2.87c.73 1.67 2.18 2.87 3.91 2.87 1.73 0 3.18-1.2 3.91-2.87.54.86 1.45 1.27 2.36 1.27.91 0 1.73-.41 2.36-1.27a.5.5 0 0 0-.84-.48c-.63.86-1.45 1.27-2.36 1.27z" />
                </svg>
                <div>
                  <div className="text-xs leading-none">Download on the</div>
                  <div className="text-lg font-semibold leading-none">App Store</div>
                </div>
              </div>
            </a>

            {/* Google Play Badge */}
            <a
              href="#"
              className="inline-block transform hover:scale-105 transition-transform duration-300"
            >
              <div className="bg-black dark:bg-black text-white rounded-lg px-6 py-3 flex items-center gap-3 w-fit hover:opacity-80 transition-opacity">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 8v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
                  <path d="M3 8l9 6 9-6" />
                </svg>
                <div>
                  <div className="text-xs leading-none">Get it on</div>
                  <div className="text-lg font-semibold leading-none">Google Play</div>
                </div>
              </div>
            </a>
          </motion.div>
        </motion.div>

        {/* Right - iPhone Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative hidden md:flex items-center justify-center"
          style={{
            perspective: '1000px',
          }}
        >
          <div className="relative">
            {/* iPhone Frame */}
            <div className="w-64 h-[580px] bg-gradient-to-br from-gray-800 to-gray-900 rounded-[3rem] border-[12px] border-black shadow-2xl flex items-center justify-center overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,.1)_0%,rgba(255,255,255,.05)_100%)]" />
                <div className="text-center text-white">
                  <p className="text-sm font-semibold mb-2">App Preview</p>
                  <p className="text-xs opacity-75">Your Screenshot Here</p>
                </div>
              </div>
            </div>

            {/* Floating Shadow */}
            <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-48 h-8 bg-black/20 rounded-full blur-2xl" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
