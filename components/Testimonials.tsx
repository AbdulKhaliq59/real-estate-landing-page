'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const testimonials = [
  {
    quote:
      "Found my dream apartment in just 2 weeks! The app made searching so easy and connecting with agents was seamless.",
    name: 'Sarah Johnson',
    role: 'First-time Buyer',
    initials: 'SJ',
  },
  {
    quote:
      "Best real estate app I've used. Clean interface, verified listings, and responsive support team.",
    name: 'Michael Chen',
    role: 'Property Investor',
    initials: 'MC',
  },
  {
    quote:
      "As a first-time buyer, this app guided me through everything. Highly recommend!",
    name: 'Emily Rodriguez',
    role: 'New Homeowner',
    initials: 'ER',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 px-4 md:px-6 bg-white dark:bg-[#0F172A] overflow-hidden">
      {/* Decorative gradient glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-50/20 dark:via-yellow-500/5 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-gradient-to-t from-yellow-200/10 dark:from-yellow-500/5 to-transparent rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-light text-[#111827] dark:text-white mb-4 tracking-tight">
            Loved by Users Worldwide
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Discover what real estate enthusiasts are saying about their experience
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative p-8 rounded-3xl bg-gradient-to-br from-white/80 to-white/40 dark:from-[#1E293B]/50 dark:to-[#1E293B]/20 backdrop-blur-2xl border border-white/50 dark:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:shadow-[0_16px_48px_rgba(245,158,11,0.12)] dark:hover:shadow-[0_16px_48px_rgba(245,158,11,0.1)] transition-all duration-500"
            >
              {/* Stars with animation */}
              <motion.div
                className="flex gap-2 mb-6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                {[...Array(5)].map((_, j) => (
                  <motion.div
                    key={j}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: 0.1 + j * 0.05 }}
                  >
                    <Star className="w-5 h-5 fill-[#F59E0B] text-[#F59E0B]" />
                  </motion.div>
                ))}
              </motion.div>

              {/* Quote */}
              <p className="text-lg text-[#111827] dark:text-white leading-relaxed mb-8 italic font-light">
                {`"${testimonial.quote}"`}
              </p>

              {/* Author with avatar */}
              <div className="flex items-center gap-4 pt-4 border-t border-gray-200 dark:border-white/10">
                <motion.div
                  className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white font-semibold text-base shadow-lg"
                  whileHover={{ scale: 1.1 }}
                >
                  {testimonial.initials}
                </motion.div>
                <div>
                  <p className="font-semibold text-[#111827] dark:text-white text-base">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {testimonial.role}
                  </p>
                </div>
              </div>

              {/* Subtle corner decoration */}
              <div className="absolute top-0 right-0 w-1 h-16 bg-gradient-to-b from-yellow-400/30 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
