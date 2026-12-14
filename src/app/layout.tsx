import type { Metadata } from 'next'
import { Inter, Archivo_Black } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ScrollToTop from '@/components/layout/ScrollToTop'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const archivoBlack = Archivo_Black({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-space-grotesk',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://portfolio-theta-one-7h1o0y40ai.vercel.app'),
  alternates: {
    canonical: 'https://portfolio-theta-one-7h1o0y40ai.vercel.app',
  },
  title: 'Mamadou Diallo | Développeur Web Full-Stack',
  description: 'Développeur Web Full-Stack indépendant basé à Dakar, spécialisé en vibe coding et développement assisté par IA. Applications web modernes et performantes.',
  keywords: ['développeur web', 'full-stack', 'indépendant', 'React', 'Next.js', 'Node.js', 'Dakar', 'Sénégal', 'vibe coding', 'développement assisté par IA'],
  authors: [{ name: 'Mamadou Diallo' }],
  icons: {
    icon: '/profile.png',
  },
  openGraph: {
    title: 'Mamadou Diallo | Développeur Web Full-Stack',
    description: 'Développeur Web Full-Stack indépendant basé à Dakar, spécialisé en vibe coding et développement assisté par IA. Applications web modernes et performantes.',
    url: 'https://portfolio-theta-one-7h1o0y40ai.vercel.app',
    type: 'website',
    images: [
      {
        url: 'https://portfolio-theta-one-7h1o0y40ai.vercel.app/profile.png',
        width: 720,
        height: 1280,
        alt: 'Mamadou Diallo - Développeur Web Full-Stack',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mamadou Diallo | Développeur Web Full-Stack',
    description: 'Développeur Web Full-Stack indépendant basé à Dakar, spécialisé en vibe coding et développement assisté par IA. Applications web modernes et performantes.',
    images: ['https://portfolio-theta-one-7h1o0y40ai.vercel.app/profile.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={`${inter.variable} ${archivoBlack.variable} font-sans`}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  )
}