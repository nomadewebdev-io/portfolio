'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { href: '#projects', label: 'Projets' },
  { href: '#vibe-coding', label: 'Vibe Coding' },
  { href: '#skills', label: 'Compétences' },
  { href: '#about', label: 'À propos' },
  { href: '#experience', label: 'Expérience' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#f7f1df]/95 backdrop-blur-lg border-b-[3px] border-black'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative w-9 h-9 rounded-full overflow-hidden border-[3px] border-black">
              <Image
                src="/profile.jpg"
                alt="Portrait de Mamadou Diallo"
                fill
                sizes="32px"
                className="object-cover object-[50%_20%]"
              />
            </div>
            <span className="min-w-0 leading-tight">
              <span className="block text-base sm:text-lg font-bold font-display text-black">
                Mamadou Diallo
              </span>
              <span className="block text-[10px] sm:text-xs font-black text-[#7c3aed]">
                nomade.code
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-bold text-black hover:text-[#7c3aed] transition-colors duration-200 relative group py-2"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[3px] bg-black transition-all duration-200 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              href="#contact"
              className="sticker px-5 py-2.5 rounded-xl bg-[#ffef2f] text-black text-sm font-bold transition-all"
            >
              Discutons
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-foreground min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#f7f1df] backdrop-blur-lg border-y-[3px] border-black"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-black font-bold hover:text-[#7c3aed] transition-colors py-2.5 text-base"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block w-full text-center px-5 py-3 rounded-xl bg-[#ffef2f] border-[3px] border-black text-black font-black shadow-[4px_4px_0_#111] min-h-[44px] flex items-center justify-center"
              >
                Discutons
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}