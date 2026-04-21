'use client'

import { motion } from 'framer-motion'

const stats = [
  { number: '50,000+', label: 'Active Users' },
  { number: '10,000+', label: 'Properties Listed' },
  { number: '4.9/5.0', label: 'Average Rating' },
  { number: '95%', label: 'Customer Satisfaction' },
]

export default function Stats() {
  return (
    <section className="relative py-24 px-4 md:px-6 bg-gradient-to-r from-white via-gray-50/50 to-white dark:from-[#0F172A] dark:via-[#1a2844] dark:to-[#0F172A] overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-gradient-to-b from-yellow-300/20 to-transparent rounded-full blur-3xl -z-10" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group text-center space-y-3 p-6 rounded-2xl hover:bg-white/40 dark:hover:bg-[#1E293B]/40 transition-colors duration-300"
            >
              {/* Animated number */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 + 0.2 }}
              >
                <h3 className="text-5xl md:text-6xl font-light bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 dark:from-yellow-300 dark:via-yellow-400 dark:to-yellow-500 bg-clip-text text-transparent group-hover:from-yellow-500 group-hover:to-yellow-700 dark:group-hover:from-yellow-200 dark:group-hover:to-yellow-400 transition-all duration-300">
                  {stat.number}
                </h3>
              </motion.div>

              {/* Label */}
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: i * 0.1 + 0.3 }}
                className="text-base md:text-lg text-gray-600 dark:text-gray-400 font-light tracking-wide group-hover:text-[#111827] dark:group-hover:text-white transition-colors duration-300"
              >
                {stat.label}
              </motion.p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
