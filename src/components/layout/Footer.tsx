'use client'

import Link from 'next/link'
import { Github, Mail } from 'lucide-react'

const socialLinks = [
  { icon: Github, href: 'https://github.com/nomadewebdev-io', label: 'GitHub' },
  { icon: Mail, href: 'mailto:nomadewebdev@gmail.com', label: 'Email' },
]

const footerLinks = [
  { href: '#projects', label: 'Projets' },
  { href: '#vibe-coding', label: 'Vibe Coding' },
  { href: '#skills', label: 'Compétences' },
  { href: '#about', label: 'À propos' },
  { href: '#experience', label: 'Expérience' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="relative border-t-[3px] border-black bg-[#ff78bd]">
      <div className="max-w-7xl mx-auto min-w-0 px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Brand */}
          <div className="min-w-0 space-y-4">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-bold gradient-text font-display">
                Mamadou Diallo
              </span>
              <span className="ml-2 inline-block rounded-md bg-[#ffef2f] px-2 py-1 text-xs font-black border-2 border-black">
                nomade.code
              </span>
            </Link>
            <p className="text-black/75 text-sm leading-relaxed">
              Développeur Web Full-Stack indépendant basé à Dakar. Création d&apos;applications performantes, intuitives et adaptées aux réalités du marché.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-bold mb-4 text-black uppercase tracking-wider">Navigation</h3>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-black hover:underline transition-colors text-sm py-1 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-sm font-bold mb-4 text-black uppercase tracking-wider">Échangeons</h3>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-xl bg-[#ffef2f] border-[3px] border-black flex items-center justify-center text-black shadow-[4px_4px_0_#111] transition-all"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-black/75">
            <p>
              © {new Date().getFullYear()} Mamadou Diallo, alias nomade.code. Tous droits réservés.
            </p>
            <p>
              Conçu et développé à Dakar, Sénégal
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}