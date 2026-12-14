import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Skills from '@/components/sections/Skills'
import Projects from '@/components/sections/Projects'
import Experience from '@/components/sections/Experience'
import Contact from '@/components/sections/Contact'
import InteractiveTerminal from '@/components/sections/InteractiveTerminal'
import VibeCoding from '@/components/sections/VibeCoding'

export default function Home() {
  return (
    <div className="relative">
      <div className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <VibeCoding />
        <InteractiveTerminal />
        <Projects />
        <Experience />
        <Contact />
      </div>
    </div>
  )
}