'use client'

import { motion } from 'framer-motion'
import { Home, Linkedin, Twitter, Instagram } from 'lucide-react'

const footerSections = {
  product: [
    { name: 'Features', href: '#features' },
    { name: 'Pricing', href: '#' },
    { name: 'FAQ', href: '#' },
    { name: 'Download', href: '#cta' },
  ],
  company: [
    { name: 'About', href: '#' },
    { name: 'Careers', href: '#' },
    { name: 'Press', href: '#' },
    { name: 'Contact', href: '#' },
  ],
  legal: [
    { name: 'Privacy', href: '#' },
    { name: 'Terms', href: '#' },
    { name: 'Cookies', href: '#' },
  ],
}

const socialIcons = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
]

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-gray-50 to-white dark:from-[#0F172A] dark:to-[#1a2844] text-[#111827] dark:text-white py-16 px-4 md:px-6 border-t border-gray-200 dark:border-white/10 overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-yellow-500 flex items-center justify-center">
                <Home className="w-6 h-6 text-white" />
              </div>
              <span className="font-light text-xl text-[#111827] dark:text-white tracking-tight">Real Estate Ease</span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed font-light">
              Discover your perfect home with verified listings and trusted agents.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4 mt-8">
              {socialIcons.map((social, idx) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 rounded-lg bg-gray-200 dark:bg-[#1E293B] text-[#111827] dark:text-gray-400 hover:bg-[#F59E0B] dark:hover:bg-[#F59E0B] hover:text-white dark:hover:text-white transition-all duration-300 flex items-center justify-center"
                    aria-label={social.label}
                    whileHover={{ scale: 1.1 }}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                )
              })}
            </div>
          </motion.div>

          {/* Product Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-light text-lg text-[#111827] dark:text-white mb-6 tracking-tight">Product</h4>
            <ul className="space-y-4">
              {footerSections.product.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-600 dark:text-gray-400 hover:text-[#F59E0B] dark:hover:text-[#F59E0B] transition-colors text-sm font-light"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-light text-lg text-[#111827] dark:text-white mb-6 tracking-tight">Company</h4>
            <ul className="space-y-4">
              {footerSections.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-600 dark:text-gray-400 hover:text-[#F59E0B] dark:hover:text-[#F59E0B] transition-colors text-sm font-light"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Legal Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="font-light text-lg text-[#111827] dark:text-white mb-6 tracking-tight">Legal</h4>
            <ul className="space-y-4">
              {footerSections.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-600 dark:text-gray-400 hover:text-[#F59E0B] dark:hover:text-[#F59E0B] transition-colors text-sm font-light"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-gray-200 dark:border-white/10 pt-8 mt-12"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 dark:text-gray-400 text-sm font-light">
              &copy; 2024 Real Estate Ease. All rights reserved.
            </p>
            <div className="text-gray-600 dark:text-gray-400 text-sm font-light">
              Crafted with precision for the modern property seeker
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
