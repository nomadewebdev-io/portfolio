'use client'

import { Mail, ArrowRight } from 'lucide-react'
import Button from '../ui/Button'

export default function ContactForm() {
  return (
    <div className="text-center py-6 px-2 flex flex-col items-center justify-center space-y-6">
      <div className="w-16 h-16 rounded-xl bg-[#ff78bd] border-[3px] border-black flex items-center justify-center text-black shadow-[4px_4px_0_#111]">
        <Mail size={32} />
      </div>

      <div className="space-y-2 max-w-sm">
        <h3 className="text-2xl font-black font-display text-black">
          Envoyer un message
        </h3>
        <p className="text-black/75 text-sm leading-relaxed">
          Pour toute demande de collaboration ou question, écrivez-moi directement par email.
        </p>
      </div>

      <a
        href="mailto:nomadewebdev@gmail.com?subject=Contact%20-%20Projet%20Web"
        className="w-full sm:w-auto"
      >
        <Button variant="primary" size="lg" className="w-full sm:w-auto min-h-[48px]">
          <span className="flex items-center gap-2">
            <Mail size={18} />
            <span>Me contacter par email</span>
            <ArrowRight size={18} />
          </span>
        </Button>
      </a>

      <p className="text-xs text-black/70 font-mono">
        nomadewebdev@gmail.com
      </p>
    </div>
  )
}