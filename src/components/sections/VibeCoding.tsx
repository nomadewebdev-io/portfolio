'use client'

import { motion } from 'framer-motion'
import { Bot, Workflow, Rocket, SearchCheck, MessageSquareCode, BrainCircuit } from 'lucide-react'
import Badge from '../ui/Badge'

const cards = [
  {
    title: 'Prompt engineering',
    description: 'Écrire des prompts précis et autonomes pour piloter des agents de code.',
    icon: MessageSquareCode,
    color: 'bg-[#ffef2f]',
  },
  {
    title: 'Outils IA de développement',
    description: 'Claude, Antigravity et les agents dans VS Code, notamment GitHub Copilot.',
    icon: Bot,
    color: 'bg-[#ff78bd]',
  },
  {
    title: 'Agents et workflows',
    description: 'Utilisation de workflows personnalisés comme perf-seo, security-audit, code-review et design-review.',
    icon: Workflow,
    color: 'bg-[#8d5cff]',
    lightText: true,
  },
  {
    title: 'Livraison rapide',
    description: 'Passer de l’idée à la mise en ligne avec Git, GitHub, Vercel et Netlify.',
    icon: Rocket,
    color: 'bg-[#6ee7b7]',
  },
  {
    title: 'Revue du code généré',
    description: 'Je relis, teste, corrige et valide chaque résultat généré par l’IA avant publication.',
    icon: SearchCheck,
    color: 'bg-white',
  },
  {
    title: 'LLM intégré à une application',
    description: 'Intégration d’un assistant IA, comme dans l’Analyste BRVM avec l’API Anthropic.',
    icon: BrainCircuit,
    color: 'bg-[#f97316]',
  },
]

export default function VibeCoding() {
  return (
    <section id="vibe-coding" className="py-20 md:py-32 border-y-[3px] border-black bg-[#8d5cff]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="mb-12 sm:mb-16"
        >
          <Badge variant="primary" className="mb-5 bg-[#ffef2f]">IA + développement</Badge>
          <h2 className="max-w-4xl min-w-0 text-[clamp(2rem,7vw,4rem)] font-black font-display leading-[0.95] text-white">
            Vibe Coding : développement augmenté par l&apos;IA
          </h2>
          <p className="mt-5 text-lg sm:text-xl font-bold text-white">
            Je construis vite avec l&apos;IA, et je relis tout.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, index) => {
            const Icon = card.icon
            return (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                className={`brutal-card min-h-[250px] p-6 sm:p-7 ${card.color}`}
              >
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-xl border-[3px] border-black bg-white text-black shadow-[4px_4px_0_#111]">
                  <Icon size={26} strokeWidth={2.5} />
                </div>
                <h3 className={`font-display text-xl sm:text-2xl leading-tight ${card.lightText ? 'text-white' : 'text-black'}`}>
                  {card.title}
                </h3>
                <p className={`mt-3 leading-relaxed ${card.lightText ? 'text-white/90' : 'text-black/75'}`}>
                  {card.description}
                </p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
