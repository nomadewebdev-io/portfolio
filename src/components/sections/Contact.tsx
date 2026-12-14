'use client'

import { motion } from 'framer-motion'
import { Github, Mail, Wallet, Phone, MessageCircle } from 'lucide-react'
import Badge from '../ui/Badge'
import ContactForm from '../ui/ContactForm'

const socialLinks = [
  { icon: Github, href: 'https://github.com/nomadewebdev-io', label: 'GitHub' },
  { icon: Mail, href: 'mailto:nomadewebdev@gmail.com', label: 'Email' },
]

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-[#f7f1df]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4">Contact</Badge>
          <h2 className="text-3xl md:text-5xl font-black font-display mb-4 tracking-tight">
            Concrétisons Votre Projet
          </h2>
          <p className="text-black/70 text-base sm:text-lg max-w-2xl mx-auto">
            Une idée d&apos;application, une refonte ou un besoin technique ? Échangeons directement sur vos objectifs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto items-center">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-black font-display mb-3 text-black">
                Discutons de vos besoins
              </h3>
              <p className="text-black/75 leading-relaxed">
                Basé à Dakar et disponible pour des missions au Sénégal et à l&apos;international. Je vous réponds avec une estimation claire et des propositions concrètes.
              </p>
            </div>

            {/* Direct contact channels */}
            <div className="space-y-3">
              {/* WhatsApp direct */}
              <a
                href="https://wa.me/221777661326"
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-card flex min-w-0 items-center gap-4 p-4 bg-[#6ee7b7]"
              >
                <div className="p-3 rounded-xl bg-white text-black border-[3px] border-black flex-shrink-0">
                  <MessageCircle size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-black/70 font-bold">WhatsApp direct</p>
                  <p className="min-w-0 font-black text-black text-sm sm:text-base overflow-wrap-anywhere">
                    +221 77 766 13 26
                  </p>
                </div>
              </a>

              {/* Téléphone direct */}
              <a
                href="tel:+221777661326"
                className="brutal-card flex min-w-0 items-center gap-4 p-4 bg-[#ff78bd]"
              >
                <div className="p-3 rounded-xl bg-white text-black border-[3px] border-black flex-shrink-0">
                  <Phone size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-black/70 font-bold">Téléphone direct</p>
                  <p className="min-w-0 font-black text-black text-sm sm:text-base overflow-wrap-anywhere">
                    +221 77 766 13 26
                  </p>
                </div>
              </a>

              {/* Email direct */}
              <a
                href="mailto:nomadewebdev@gmail.com"
                className="brutal-card flex min-w-0 items-center gap-4 p-4 bg-white"
              >
                <div className="p-3 rounded-xl bg-[#ffef2f] text-black border-[3px] border-black flex-shrink-0">
                  <Mail size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-black/70 font-bold">Email professionnel</p>
                  <p className="min-w-0 font-black text-black text-sm sm:text-base overflow-wrap-anywhere">
                    nomadewebdev@gmail.com
                  </p>
                </div>
              </a>
            </div>

            {/* Payment note */}
            <div className="brutal-card p-4 bg-[#8d5cff] text-white flex items-start gap-3">
              <Wallet size={20} className="text-emerald-400 mt-0.5 flex-shrink-0" />
              <div className="text-xs sm:text-sm text-white">
                <span className="font-bold text-white block mb-0.5">Paiement :</span>
                Wave, Orange Money ou virement.
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-black mb-3">
                Réseaux Professionnels
              </h4>
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="p-3 rounded-xl bg-white border-[3px] border-black shadow-[3px_3px_0_#111] transition-all min-w-[44px] min-h-[44px] flex items-center justify-center text-black"
                    aria-label={social.label}
                  >
                    <social.icon size={20} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Action Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="brutal-card p-6 sm:p-8 bg-[#ffef2f]"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  )
}