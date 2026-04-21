'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const screenshots = [
  {
    name: 'Home Feed',
    description: 'Property listings grid',
    image: '/home.png',
    imageClassName: 'object-center',
  },
  {
    name: 'Property Details',
    description: 'Full property view with image gallery',
    image: '/placeholder.jpg',
    imageClassName: 'object-top',
  },
  {
    name: 'Search & Filters',
    description: 'Advanced search interface',
    image: '/placeholder.jpg',
    imageClassName: 'object-[50%_30%]',
  },
  {
    name: 'Favorites',
    description: 'Saved properties collection',
    image: '/placeholder.jpg',
    imageClassName: 'object-[50%_65%]',
  },
  {
    name: 'Messages',
    description: 'Chat with agents',
    image: '/placeholder-user.jpg',
    imageClassName: 'object-center',
  },
  {
    name: 'Profile',
    description: 'User dashboard',
    image: '/placeholder-user.jpg',
    imageClassName: 'object-top',
  },
]

export default function Screenshots() {
  return (
    <section id="screenshots" className="relative py-24 px-4 md:px-6 bg-gradient-to-b from-white to-gray-50 dark:from-[#0F172A] dark:to-[#1a2844] overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 -right-96 w-96 h-96 bg-gradient-to-bl from-yellow-200/10 to-transparent rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-light text-[#111827] dark:text-white mb-4 tracking-tight">
            Explore the App
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Beautiful, intuitive interface designed for the perfect property search experience
          </p>
        </motion.div>

        {/* Premium carousel with snap scrolling */}
        <div className="overflow-x-auto scrollbar-hide -mx-4 px-4">
          <div className="flex gap-8 pb-6 snap-x snap-mandatory">
            {screenshots.map((screenshot, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative flex-shrink-0 w-80 h-[620px] group snap-center"
              >
                {/* iPhone Frame with 3D effect */}
                <div className="w-full h-full bg-gradient-to-b from-gray-900 to-black rounded-[3.5rem] border-[14px] border-black flex items-center justify-center shadow-[0_20px_60px_rgba(0,0,0,0.3)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.5)] overflow-hidden group-hover:shadow-[0_30px_80px_rgba(245,158,11,0.15)] transition-all duration-500">
                  {/* Notch */}
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-48 h-8 bg-black rounded-b-3xl z-20" />

                  {/* Screen content */}
                  <div className="w-full h-full relative overflow-hidden">
                    <Image
                      src={screenshot.image}
                      alt={screenshot.name}
                      fill
                      sizes="320px"
                      className={`object-fit ${screenshot.imageClassName}`}
                    />
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/55"
                      animate={{
                        opacity: [0.3, 0.5, 0.3],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                      }}
                    />

                    <div className="absolute bottom-6 left-4 right-4 z-10 rounded-2xl bg-black/45 backdrop-blur-sm border border-white/15 p-4">
                      <motion.p
                        className="text-white text-xl font-medium mb-1 tracking-tight"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                      >
                        {screenshot.name}
                      </motion.p>
                      <motion.p
                        className="text-white/75 text-sm font-light"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                      >
                        {screenshot.description}
                      </motion.p>
                    </div>
                  </div>

                  {/* Subtle glow on hover */}
                  <div className="absolute inset-0 rounded-[3.5rem] bg-gradient-to-br from-yellow-400/0 to-yellow-400/0 group-hover:from-yellow-400/20 group-hover:to-yellow-400/0 transition-all duration-300 pointer-events-none" />
                </div>

                {/* Shadow below */}
                <motion.div
                  className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-64 h-8 bg-black/20 rounded-full blur-xl"
                  animate={{ opacity: [0.5, 0.7, 0.5] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-10"
        >
          <p className="text-sm text-gray-500 dark:text-gray-400">← Scroll for more screenshots →</p>
        </motion.div>
      </div>

      <style jsx>{`
        .scrollbar-hide {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  )
}
