'use client'

import { FormEvent, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { CornerDownLeft, Terminal } from 'lucide-react'
import Badge from '../ui/Badge'

type TerminalLine = {
  id: number
  prompt?: boolean
  command?: string
  content: string[]
  accent?: boolean
}

const initialLines: TerminalLine[] = [
  {
    id: 1,
    content: [
      'Bienvenue dans portfolio.sh',
      'Tapez "help" pour découvrir les commandes disponibles.',
    ],
  },
]

export default function InteractiveTerminal() {
  const [lines, setLines] = useState<TerminalLine[]>(initialLines)
  const [command, setCommand] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const nextId = useRef(2)

  const runCommand = (rawCommand: string) => {
    const normalized = rawCommand.trim().toLowerCase()
    const id = nextId.current++

    if (!normalized) return

    if (normalized === 'clear') {
      setLines([])
      return
    }

    let content: string[] = []
    let accent = false

    switch (normalized) {
      case 'help':
      case 'ls':
        content = [
          'Commandes disponibles:',
          '  about       — découvrir mon profil',
          '  skills      — voir mes compétences',
          '  projects    — parcourir mes réalisations',
          '  experience  — consulter mon parcours',
          '  contact     — obtenir mes coordonnées',
          '  hire-me     — démarrer une collaboration',
          '  whoami      — afficher mon identité',
          '  github      — ouvrir mon profil GitHub',
          '  clear       — vider le terminal',
        ]
        break
      case 'about':
      case 'whoami':
        content = [
          'Mamadou Diallo',
          'Développeur Web Full-Stack · Dakar, Sénégal',
          'Next.js · React · TypeScript · Node.js · PostgreSQL',
        ]
        accent = true
        break
      case 'skills':
        content = [
          'Frontend: React, Next.js, TypeScript, Tailwind CSS',
          'Backend: Node.js, Express, APIs REST',
          'Data: PostgreSQL, Supabase, SQL',
          'IA: prompting, revue de code IA, prototypage rapide',
        ]
        break
      case 'projects':
        content = [
          'Xewel — marketplace multi-vendeurs',
          'OULIBIJ BEAUTY — réservation pour salon de coiffure',
          'Analyste BRVM — portefeuille actions & assistant IA',
          'Vertexe Agency — landing page pour agence digitale',
        ]
        break
      case 'experience':
        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })
        content = ['Navigation vers l’expérience…']
        break
      case 'contact':
      case 'hire-me':
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
        content = [
          'Projet en tête ? Discutons-en.',
          'Ouverture aux missions freelance et collaborations.',
        ]
        accent = true
        break
      case 'github':
        content = ['Ouverture du profil GitHub…']
        window.open('https://github.com/nomadewebdev-io', '_blank', 'noopener,noreferrer')
        break
      case 'date':
        content = [new Date().toLocaleString('fr-FR')]
        break
      case 'sudo':
      case 'sudo make me a coffee':
        content = ['Permission refusée. Même les développeurs ont besoin d’un café.']
        break
      default:
        content = [`Commande inconnue: "${rawCommand}". Tapez "help".`]
    }

    setLines((current) => [
      ...current,
      { id, prompt: true, command: rawCommand, content: [] },
      { id: id + 1, content, accent },
    ])
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    runCommand(command)
    setCommand('')
  }

  return (
    <section id="terminal" className="py-16 md:py-24 border-b-[3px] border-black bg-[#f7f1df]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <Badge variant="outline" className="mb-4">Mode interactif</Badge>
          <h2 className="text-3xl md:text-5xl font-black font-display mb-4 tracking-tight">
            Explorez mon portfolio en ligne de commande
          </h2>
          <p className="text-black/70 max-w-2xl mx-auto">
            Plus qu&apos;une page : une petite interface à tester.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto rounded-[18px] border-[3px] border-black bg-[#111] shadow-[8px_8px_0_#ff78bd] overflow-hidden"
          onClick={() => inputRef.current?.focus()}
        >
          <div className="h-12 px-4 flex items-center justify-between border-b border-white/10 bg-slate-950/70">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="w-3 h-3 rounded-full bg-red-400/80" />
              <span className="w-3 h-3 rounded-full bg-amber-400/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
              <Terminal size={14} />
              mamadou@dakar:~
            </div>
          </div>

          <div className="min-h-[330px] max-h-[430px] overflow-y-auto p-5 sm:p-7 font-mono text-sm leading-7">
            {lines.map((line) =>
              line.prompt ? (
                <div key={line.id} className="text-slate-300">
                  <span className="text-emerald-400">mamadou@portfolio</span>
                  <span className="text-slate-500">:</span>
                  <span className="text-sky-400">~</span>
                  <span className="text-slate-500">$ </span>
                  <span>{line.command}</span>
                </div>
              ) : (
                <div key={line.id} className={line.accent ? 'mb-3 text-emerald-300' : 'mb-3 text-slate-300'}>
                  {line.content.map((text, index) => (
                    <div key={`${line.id}-${index}`}>{text}</div>
                  ))}
                </div>
              )
            )}

            <form onSubmit={handleSubmit} className="flex items-center text-slate-300">
              <label htmlFor="terminal-command" className="whitespace-nowrap">
                <span className="text-emerald-400">mamadou@portfolio</span>
                <span className="text-slate-500">:</span>
                <span className="text-sky-400">~</span>
                <span className="text-slate-500">$ </span>
              </label>
              <input
                ref={inputRef}
                id="terminal-command"
                value={command}
                onChange={(event) => setCommand(event.target.value)}
                autoComplete="off"
                spellCheck={false}
                aria-label="Commande du terminal"
                className="min-w-0 flex-1 bg-transparent border-0 outline-none text-slate-100 caret-emerald-400"
              />
              <CornerDownLeft size={16} className="ml-2 text-slate-600" />
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
