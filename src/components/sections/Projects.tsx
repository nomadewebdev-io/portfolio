'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Github, ExternalLink, ShoppingBag, BarChart3, CloudSun, CheckSquare, Building2, Sparkles } from 'lucide-react'
import Badge from '../ui/Badge'

type ProjectStatus = 'Déployé' | 'Pré-lancement' | 'En production' | 'Open source'

interface Project {
  title: string
  status: ProjectStatus
  description: string
  tags: string[]
  icon: typeof ShoppingBag
  github?: string
  demo?: string
  aiAssisted?: boolean
  aiNote?: string
  image?: string
}

const primaryProjects: Project[] = [
  {
    title: 'Xewel',
    status: 'Pré-lancement',
    description: 'Marketplace d\'achat et de vente de vêtements et accessoires pour le Sénégal et l\'Afrique de l\'Ouest.',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    icon: ShoppingBag,
    demo: 'https://xewel.netlify.app',
    aiAssisted: true,
    aiNote: 'L’IA a accéléré la structuration du projet et les premières implémentations. J’ai décidé moi-même l’architecture, vérifié les fonctionnalités et corrigé les détails avant publication.',
    image: '/projects/xewel-mockup.svg',
  },
  {
    title: 'OULIBIJ BEAUTY',
    status: 'En production',
    description: 'Application web pour salon de coiffure pour femme et soins de beauté : réservation en ligne multi-étapes, catalogue de prestations et gestion des créneaux.',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    icon: Sparkles,
    image: '/projects/oulbij-beauty-mockup.svg',
  },
  {
    title: 'Analyste BRVM',
    status: 'Open source',
    description: 'Application web de suivi de portefeuille d\'actions de la BRVM en FCFA : valorisation, dividendes, versements mensuels et échange avec un analyste IA.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'Anthropic API'],
    icon: BarChart3,
    github: 'https://github.com/nomadewebdev-io/analiste-brvm',
    aiAssisted: true,
    aiNote: 'L’IA a accéléré le prototypage et les itérations de l’application. J’ai décidé moi-même les choix fonctionnels, vérifié les échanges avec l’API et contrôlé les résultats avant publication.',
    image: '/projects/analyste-brvm-mockup.svg',
  },
]

const secondaryProjects: Project[] = [
  {
    title: 'Vertexe Agency',
    status: 'En production',
    description: 'Landing page responsive pour l\'agence digitale Vertex Agency, présentant l\'ensemble des services, réalisations et un formulaire de contact.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Vite'],
    icon: Building2,
    github: 'https://github.com/nomadewebdev-io/vertexangency',
  },
  {
    title: 'Application Météo',
    status: 'Déployé',
    description: 'Application météo permettant de consulter le climat en temps réel de toutes les villes du monde via l\'API OpenWeatherMap, avec interface responsive.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'OpenWeatherMap API'],
    icon: CloudSun,
    github: 'https://github.com/nomadewebdev-io/meteo-app',
    demo: 'https://frolicking-griffin-79bb29.netlify.app/',
  },
  {
    title: 'Ma Liste de Tâches',
    status: 'Déployé',
    description: 'Application web simple et élégante pour gérer vos tâches quotidiennes avec persistance des données dans localStorage, compteur de progression et design responsive.',
    tags: ['HTML5', 'CSS3', 'JavaScript Vanilla', 'LocalStorage'],
    icon: CheckSquare,
    github: 'https://github.com/nomadewebdev-io/application-Todo-list',
    demo: 'https://application-list-de-tache.netlify.app/',
  },
]

const statusClass: Record<ProjectStatus, string> = {
  'Déployé': 'bg-[#6ee7b7]',
  'En production': 'bg-[#ffef2f]',
  'Pré-lancement': 'bg-[#ff78bd]',
  'Open source': 'bg-[#8d5cff] text-white',
}

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-32 border-b-[3px] border-black bg-[#f7f1df]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="mb-12 md:mb-16 min-w-0 text-center"
        >
          <Badge variant="outline" className="mb-5">Projets</Badge>
          <h2 className="text-[clamp(2.25rem,8vw,4.5rem)] font-black font-display leading-[0.95] tracking-[-0.04em]">
            DU CONCEPT AU PRODUIT
          </h2>
          <p className="mt-5 text-black/70 text-base sm:text-lg max-w-2xl mx-auto">
            Trois projets sélectionnés, puis les autres réalisations.
          </p>
        </motion.div>

        <div className="grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-2">
          {primaryProjects.map((project, index) => {
            const ProjectIcon = project.icon
            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className={`brutal-card min-w-0 overflow-hidden bg-white ${index === 0 ? 'lg:col-span-2' : ''}`}
              >
                {project.image && (
                  <div className={`relative border-b-[3px] border-black bg-[#f7f1df] ${index === 0 ? 'aspect-[16/7] min-h-0 sm:min-h-[260px]' : 'aspect-[16/10] min-h-0'}`}>
                    <Image
                      src={project.image}
                      alt={`Aperçu visuel du projet ${project.title}`}
                      fill
                      sizes={index === 0 ? '(max-width: 1024px) 100vw, 1180px' : '(max-width: 1024px) 100vw, 560px'}
                      priority={index < 2}
                      loading={index < 2 ? undefined : 'lazy'}
                      className="object-cover"
                    />
                  </div>
                )}

                <div className="p-6 sm:p-8">
                  <div className="mb-5 flex min-w-0 items-start justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border-[3px] border-black bg-[#ffef2f] shadow-[3px_3px_0_#111]">
                      <ProjectIcon size={22} strokeWidth={2.5} />
                    </div>
                    <div className="flex min-w-0 max-w-[70%] flex-wrap justify-end gap-2">
                      {project.aiAssisted && (
                        <span className="max-w-full rounded-lg border-[3px] border-black bg-[#ff78bd] px-[clamp(0.5rem,2vw,0.625rem)] py-1 text-center text-xs font-bold">
                          Conçu avec l&apos;IA
                        </span>
                      )}
                      <span className={`max-w-full rounded-lg border-[3px] border-black px-[clamp(0.5rem,2vw,0.625rem)] py-1 text-center text-xs font-bold ${statusClass[project.status]}`}>
                        {project.status}
                      </span>
                    </div>
                  </div>

                  <h3 className="mb-3 min-w-0 text-[clamp(1.5rem,6vw,2rem)] font-black font-display">{project.title}</h3>
                  <p className="mb-6 max-w-3xl text-sm sm:text-base leading-relaxed text-black/70">{project.description}</p>

                  {project.aiAssisted && project.aiNote && (
                    <div className="mb-6 rounded-xl border-[3px] border-black bg-[#ff78bd] p-4 shadow-[4px_4px_0_#111]">
                      <p className="mb-1 text-xs font-black uppercase">Construit avec l&apos;IA</p>
                      <p className="text-sm leading-relaxed">{project.aiNote}</p>
                    </div>
                  )}

                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-lg border-[2px] border-black bg-[#f7f1df] px-2.5 py-1 text-xs font-bold">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {(project.demo || project.github) && (
                    <div className="flex min-w-0 flex-wrap gap-3 border-t-[3px] border-black pt-5">
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="brutal-button inline-flex min-h-[48px] max-w-full items-center justify-center gap-2 px-[clamp(0.75rem,4vw,1.25rem)] py-3 text-sm font-black bg-[#ffef2f]"
                        >
                          <ExternalLink size={18} />
                          Voir la démo
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="brutal-button inline-flex min-h-[48px] max-w-full items-center justify-center gap-2 px-[clamp(0.75rem,4vw,1.25rem)] py-3 text-sm font-black bg-white"
                        >
                          <Github size={18} />
                          Code source
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            )
          })}
        </div>

        <div className="mt-16">
          <h3 className="mb-7 text-2xl sm:text-3xl font-black font-display">AUTRES RÉALISATIONS</h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {secondaryProjects.map((project, index) => {
              const ProjectIcon = project.icon
              return (
                <motion.article
                  key={project.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="brutal-card flex min-h-[390px] flex-col justify-between bg-white p-6"
                >
                  <div>
                    <div className="mb-5 flex min-w-0 items-start justify-between gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border-[3px] border-black bg-[#6ee7b7]">
                        <ProjectIcon size={20} strokeWidth={2.5} />
                      </div>
                      <span className={`max-w-[65%] rounded-lg border-[3px] border-black px-[clamp(0.4rem,2vw,0.5rem)] py-1 text-center text-[11px] font-bold ${statusClass[project.status]}`}>
                        {project.status}
                      </span>
                    </div>
                    <h3 className="mb-3 text-xl font-black font-display">{project.title}</h3>
                    <p className="mb-5 text-sm leading-relaxed text-black/70">{project.description}</p>
                    <div className="mb-5 flex min-w-0 flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="rounded-lg border-[2px] border-black bg-[#f7f1df] px-2 py-1 text-[11px] font-bold">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {(project.demo || project.github) && (
                    <div className="flex flex-wrap gap-2 border-t-[3px] border-black pt-4">
                      {project.demo && (
                        <a href={project.demo} target="_blank" rel="noopener noreferrer" className="brutal-button inline-flex min-h-[44px] items-center gap-2 bg-[#ffef2f] px-4 py-2 text-xs font-black">
                          <ExternalLink size={15} /> Voir la démo
                        </a>
                      )}
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="brutal-button inline-flex min-h-[44px] items-center gap-2 bg-white px-4 py-2 text-xs font-black">
                          <Github size={15} /> Code source
                        </a>
                      )}
                    </div>
                  )}
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
