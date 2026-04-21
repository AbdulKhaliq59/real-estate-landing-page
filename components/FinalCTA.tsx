'use client'

import { motion } from 'framer-motion'

export default function FinalCTA() {
  return (
    <section id="cta" className="relative py-32 px-4 md:px-6 overflow-hidden">
      {/* Premium cinematic background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50/50 to-white dark:from-[#0F172A] dark:via-[#1a2844]/80 dark:to-[#0F172A] -z-20" />
      
      {/* Animated gradient orbs */}
      <motion.div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-yellow-300/20 to-orange-300/10 rounded-full blur-3xl -z-10"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
      />

      <div className="max-w-4xl mx-auto text-center space-y-10 relative z-10">
        {/* Headline with shimmer effect */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-5xl md:text-7xl font-light text-[#111827] dark:text-white leading-tight tracking-tight">
            Ready to Find Your{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent animate-shimmer bg-[length:1000px_100%]">
                Perfect Home?
              </span>
            </span>
          </h2>
        </motion.div>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto font-light"
        >
          Join thousands discovering their dream homes. Download now and explore thousands of verified properties.
        </motion.p>

        {/* CTA Buttons - Store Badges with premium styling */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8"
        >
          {/* App Store Badge */}
          <motion.a
            href="#"
            className="inline-block"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="bg-black dark:bg-black text-white rounded-2xl px-8 py-4 md:px-10 md:py-5 flex items-center gap-3 hover:shadow-[0_16px_32px_rgba(245,158,11,0.2)] dark:hover:shadow-[0_16px_32px_rgba(245,158,11,0.1)] transition-all duration-300">
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 13.5c-.91 0-1.82-.45-2.36-1.36.64-.83 1.73-2.33 1.73-4.64 0-1.9-.73-3.64-2.04-4.91.27-.59.73-1.5 1.36-2.66h2.5a.5.5 0 0 0 .3-.9l-3.02-2.16a.5.5 0 0 0-.3-.1h-2.66c-.84 1.41-1.55 2.5-2.39 3.91-.83-1.41-1.55-2.5-2.39-3.91H6.71a.5.5 0 0 0-.3.1L3.39 2.03a.5.5 0 0 0 .3.9h2.5c.63 1.16 1.09 2.07 1.36 2.66-1.31 1.27-2.04 3.01-2.04 4.91 0 2.31 1.09 3.81 1.73 4.64-.54.91-1.45 1.36-2.36 1.36-.91 0-1.73-.41-2.36-1.27a.5.5 0 0 0-.84.48C1.82 17.8 3.27 19 5 19c1.73 0 3.18-1.2 3.91-2.87.73 1.67 2.18 2.87 3.91 2.87s3.18-1.2 3.91-2.87c.73 1.67 2.18 2.87 3.91 2.87 1.73 0 3.18-1.2 3.91-2.87.54.86 1.45 1.27 2.36 1.27.91 0 1.73-.41 2.36-1.27a.5.5 0 0 0-.84-.48c-.63.86-1.45 1.27-2.36 1.27z" />
              </svg>
              <div>
                <div className="text-xs font-light leading-tight">Download on the</div>
                <div className="text-base font-semibold leading-tight">App Store</div>
              </div>
            </div>
          </motion.a>

          {/* Google Play Badge */}
          <motion.a
            href="#"
            className="inline-block"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="bg-black dark:bg-black text-white rounded-2xl px-8 py-4 md:px-10 md:py-5 flex items-center gap-3 hover:shadow-[0_16px_32px_rgba(245,158,11,0.2)] dark:hover:shadow-[0_16px_32px_rgba(245,158,11,0.1)] transition-all duration-300">
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 8v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
                <path d="M3 8l9 6 9-6" />
              </svg>
              <div>
                <div className="text-xs font-light leading-tight">Get it on</div>
                <div className="text-base font-semibold leading-tight">Google Play</div>
              </div>
            </div>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
