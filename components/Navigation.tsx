'use client'

import { useState, useEffect } from 'react'
import { useTheme } from 'next-themes'
import { Menu, X, Sun, Moon, Home } from 'lucide-react'
import { motion } from 'framer-motion'

const navLinks = [
  { name: 'Features', href: '#features' },
  { name: 'How It Works', href: '#screenshots' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Download', href: '#cta' },
]

export default function Navigation() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  if (!mounted) return null

  return (
    <>
      <nav className="sticky top-0 z-50 backdrop-blur-3xl bg-white/80 dark:bg-[#1E293B]/70 border-b border-gray-200/30 dark:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.05)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.2)]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Home className="w-6 h-6 text-[#F59E0B] dark:text-[#F59E0B]" />
            <span className="font-bold text-xl text-[#111827] dark:text-white">
              Real Estate Ease
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className="text-[#111827] dark:text-gray-300 hover:text-[#F59E0B] dark:hover:text-[#F59E0B] transition-colors relative group text-sm font-medium"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#F59E0B] group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </div>

          {/* Right Side: Theme Toggle + Mobile Menu */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-[#0F172A] transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-[#F59E0B]" />
              ) : (
                <Moon className="w-5 h-5 text-[#B45309]" />
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-[#0F172A] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-[#111827] dark:text-white" />
              ) : (
                <Menu className="w-6 h-6 text-[#111827] dark:text-white" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed inset-0 top-16 md:hidden bg-black/50 backdrop-blur-sm z-40"
          onClick={() => setMobileMenuOpen(false)}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-[#1E293B] flex flex-col gap-4 p-6 border-b border-gray-200 dark:border-gray-700/50"
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => handleNavClick(link.href)}
                className="text-left text-[#111827] dark:text-white hover:text-[#F59E0B] dark:hover:text-[#F59E0B] transition-colors font-medium"
              >
                {link.name}
              </motion.button>
            ))}
          </motion.div>
        </motion.div>
      )}
    </>
  )
}
