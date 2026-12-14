'use client'

import { motion } from 'framer-motion'
import { Github, ExternalLink, ShoppingBag, BarChart3, CloudSun, CheckSquare, Building2, Sparkles } from 'lucide-react'
import Badge from '../ui/Badge'

type ProjectStatus = 'Déployé' | 'Pré-lancement' | 'En production' | 'Open source'

interface Project {
  title: string
  status: ProjectStatus
  description: string
  tags: string[]
  icon: any
  github?: string
  demo?: string
  aiAssisted?: boolean
  aiNote?: string
}

const statusBadgeStyles: Record<ProjectStatus, string> = {
  'Déployé': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25',
  'En production': 'bg-teal-500/10 text-teal-300 border-teal-500/25',
  'Pré-lancement': 'bg-amber-500/10 text-amber-400 border-amber-500/25',
  'Open source': 'bg-indigo-500/10 text-indigo-300 border-indigo-500/25',
}

const projects: Project[] = [
  {
    title: 'Xewel',
    status: 'Pré-lancement',
    description: 'Marketplace d\'achat et de vente de vêtements et accessoires pour le Sénégal et l\'Afrique de l\'Ouest.',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    icon: ShoppingBag,
    demo: 'https://xewel.netlify.app',
    aiAssisted: true,
    aiNote: 'L’IA a accéléré la structuration du projet et les premières implémentations. J’ai décidé moi-même l’architecture, vérifié les fonctionnalités et corrigé les détails avant publication.',
  },
  {
    title: 'OULIBIJ BEAUTY',
    status: 'En production',
    description: 'Application web pour salon de coiffure pour femme et soins de beauté : réservation en ligne multi-étapes, catalogue de prestations et gestion des créneaux.',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    icon: Sparkles,
  },
  {
    title: 'Vertexe Agency',
    status: 'En production',
    description: 'Landing page responsive pour l\'agence digitale Vertex Agency, présentant l\'ensemble des services, réalisations et un formulaire de contact.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Vite'],
    icon: Building2,
    github: 'https://github.com/nomadewebdev-io/vertexangency',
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
  },
  {
    title: 'Application Météo',
    status: 'Déployé',
    description: 'Application météo permettant de consulter le climat en temps réel de toutes les villes du monde via l\'API OpenWeatherMap, avec interface responsive et animations fluides.',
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

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4">Projets</Badge>
          <h2 className="text-3xl md:text-5xl font-black font-display mb-4 tracking-tight">
            Réalisations & Projets
          </h2>
          <p className="text-black/70 text-base sm:text-lg max-w-2xl mx-auto">
            Aperçu des applications en production, en pré-lancement, open source et déployées.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const ProjectIcon = project.icon

            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex"
              >
                <div className="brutal-card w-full flex flex-col justify-between p-6 sm:p-7 bg-white">
                  <div>
                    {/* Project Header */}
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div className="w-12 h-12 rounded-xl bg-[#ffef2f] border-[3px] border-black flex items-center justify-center text-black flex-shrink-0 shadow-[3px_3px_0_#111]">
                        <ProjectIcon size={22} />
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        {project.aiAssisted && (
                          <span className="px-2.5 py-1 rounded-lg text-xs font-bold border-[3px] border-black bg-[#ff78bd] text-black">
                            Conçu avec l&apos;IA
                          </span>
                        )}
                        <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border-[3px] border-black ${project.status === 'Déployé' ? 'bg-[#6ee7b7]' : project.status === 'En production' ? 'bg-[#ffef2f]' : project.status === 'Pré-lancement' ? 'bg-[#ff78bd]' : 'bg-[#8d5cff] text-white'}`}>
                          {project.status}
                        </span>
                      </div>
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-xl font-black font-display mb-3 text-black">
                      {project.title}
                    </h3>
                    <p className="text-black/70 text-sm mb-6 leading-relaxed">
                      {project.description}
                    </p>
                    {project.aiAssisted && project.aiNote && (
                      <div className="mb-6 rounded-xl border-[3px] border-black bg-[#ff78bd] p-4 shadow-[4px_4px_0_#111]">
                        <p className="mb-1 text-xs font-black uppercase tracking-wide">Construit avec l&apos;IA</p>
                        <p className="text-sm leading-relaxed text-black/80">{project.aiNote}</p>
                      </div>
                    )}
                  </div>

                  <div>
                    {/* Tags */}
                    {project.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-lg text-xs font-bold bg-[#f7f1df] text-black border-[2px] border-black"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Links if available */}
                    {(project.github || project.demo) && (
                      <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-sm font-bold text-black hover:text-[#7c3aed] transition-colors py-1.5"
                          >
                            <Github size={18} />
                            Code source
                          </a>
                        )}
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-sm font-bold text-black underline decoration-[3px] decoration-[#ff78bd] transition-colors py-1.5"
                          >
                            <ExternalLink size={18} />
                            Voir la démo
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}