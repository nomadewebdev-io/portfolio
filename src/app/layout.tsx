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
  manifest: '/site.webmanifest?v=2',
  alternates: {
    canonical: 'https://portfolio-theta-one-7h1o0y40ai.vercel.app',
  },
  title: 'Mamadou Diallo, alias nomade.code | Développeur Web Full-Stack',
  description: 'Mamadou Diallo, alias nomade.code, développeur Web Full-Stack indépendant basé à Dakar, spécialisé en vibe coding et développement assisté par IA. Applications web modernes et performantes.',
  keywords: ['développeur web', 'full-stack', 'indépendant', 'nomade.code', 'React', 'Next.js', 'Node.js', 'Dakar', 'Sénégal', 'vibe coding', 'développement assisté par IA'],
  authors: [{ name: 'Mamadou Diallo' }],
  icons: {
    icon: [
      { url: '/favicon.svg?v=2', type: 'image/svg+xml' },
      { url: '/favicon.ico?v=2', sizes: '48x48', type: 'image/x-icon' },
    ],
    apple: '/apple-touch-icon.png?v=2',
  },
  openGraph: {
    title: 'Mamadou Diallo, alias nomade.code | Développeur Web Full-Stack',
    description: 'Mamadou Diallo, alias nomade.code, développeur Web Full-Stack indépendant basé à Dakar, spécialisé en vibe coding et développement assisté par IA. Applications web modernes et performantes.',
    url: 'https://portfolio-theta-one-7h1o0y40ai.vercel.app',
    type: 'website',
    images: [
      {
        url: 'https://portfolio-theta-one-7h1o0y40ai.vercel.app/profile.jpg',
        width: 768,
        height: 768,
        alt: 'Portrait de Mamadou Diallo, développeur web full-stack',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mamadou Diallo, alias nomade.code | Développeur Web Full-Stack',
    description: 'Mamadou Diallo, alias nomade.code, développeur Web Full-Stack indépendant basé à Dakar, spécialisé en vibe coding et développement assisté par IA. Applications web modernes et performantes.',
    images: ['https://portfolio-theta-one-7h1o0y40ai.vercel.app/profile.jpg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Mamadou Diallo',
    alternateName: 'nomade.code',
    jobTitle: 'Développeur Web Full-Stack',
    url: 'https://portfolio-theta-one-7h1o0y40ai.vercel.app',
    image: 'https://portfolio-theta-one-7h1o0y40ai.vercel.app/profile.jpg',
  }

  return (
    <html lang="fr">
      <body className={`${inter.variable} ${archivoBlack.variable} font-sans`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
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