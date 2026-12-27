'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ArrowDownRight } from 'lucide-react'

const marqueeItems = ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Vibe Coding']

export default function Hero() {
  return (
    <>
      <section className="min-h-[calc(100vh-80px)] flex items-center relative pt-24 pb-16 overflow-hidden">
        <div className="absolute right-[-80px] top-24 h-52 w-52 rounded-full bg-[#ff78bd] border-[3px] border-black opacity-90" aria-hidden="true" />
        <div className="absolute left-[-60px] bottom-12 h-32 w-32 rotate-12 bg-[#8d5cff] border-[3px] border-black" aria-hidden="true" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid min-w-0 grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.18fr)_minmax(260px,.82fr)] lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55 }}
            >
              <div className="mb-6">
                <span className="sticker inline-flex items-center gap-2 rounded-lg bg-[#8d5cff] px-4 py-2 text-sm font-bold text-white">
                  <span className="h-3 w-3 rounded-full border-2 border-black bg-[#6ee7b7]" />
                  Freelance dispo
                </span>
              </div>

              <p className="mb-4 min-w-0 text-sm sm:text-base font-black uppercase tracking-[clamp(0.08em,0.5vw,0.18em)] text-wrap-balance">
                Mamadou Diallo · Développeur autodidacte, depuis 2023
              </p>
              <p className="mb-4 inline-flex rounded-md bg-[#ffef2f] px-3 py-1.5 text-xs font-black text-black border-2 border-black -rotate-1">
                alias nomade.code
              </p>
              <h1 className="min-w-0 font-display text-[clamp(2.5rem,9vw,7.5rem)] leading-[0.88] tracking-[-0.055em] text-black">
                CODE QUI
                <span className="block text-[#7c3aed]">FONCTIONNE.</span>
                <span className="relative inline-block mt-3 rounded-xl bg-[#ffef2f] px-3 pb-2 border-[3px] border-black shadow-[7px_7px_0_#111] text-[0.58em] rotate-[-1deg]">
                  DESIGN QUI RESTE.
                </span>
              </h1>

              <p className="mt-8 max-w-2xl min-w-0 text-base sm:text-lg md:text-xl leading-relaxed text-black/75 font-medium">
                Basé à Dakar, j&apos;accompagne les entreprises, startups et indépendants dans la création de solutions web modernes, rapides et performantes en TypeScript, React, Next.js et Node.js.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="brutal-button brutal-card inline-flex min-h-[52px] max-w-full items-center justify-center gap-3 bg-[#ffef2f] px-[clamp(0.75rem,4vw,1.5rem)] py-3 font-black"
                >
                  Voir mes projets
                  <ArrowDownRight size={22} strokeWidth={3} />
                </a>
                <a
                  href="#vibe-coding"
                  className="brutal-button inline-flex min-h-[52px] max-w-full items-center justify-center rounded-xl bg-white px-[clamp(0.75rem,4vw,1.5rem)] py-3 font-black"
                >
                  Mon approche IA
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, rotate: 8, scale: 0.95 }}
              animate={{ opacity: 1, rotate: 3, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative mx-auto w-full min-w-0 max-w-[430px]"
            >
              <div className="absolute -inset-3 translate-x-4 translate-y-4 rounded-[22px] bg-[#ff78bd] border-[3px] border-black" aria-hidden="true" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] border-[3px] border-black bg-white">
                <Image
                  src="/profile.jpg"
                  alt="Portrait de Mamadou Diallo, développeur web full-stack"
                  fill
                  sizes="(max-width: 1024px) 90vw, 430px"
                  className="object-cover object-[50%_20%]"
                  priority
                />
              </div>
              <div className="absolute -bottom-7 -left-4 sticker rotate-3 rounded-lg bg-[#ffef2f] px-4 py-3 font-black text-sm">
                Développeur Web Full-Stack
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="marquee bg-[#111] py-3 text-white">
        <div className="marquee-track font-display text-xl sm:text-2xl uppercase">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center">
              <span className="px-5">{item}</span>
              <span className="text-[#ffef2f]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </>
  )
}
