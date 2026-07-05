import './index.css'
import Hero from './components/Hero'
import StickyNav from './components/StickyNav'
import Projects from './components/Projects'
import StatsStrip from './components/StatsStrip'
import About from './components/About'

export default function App() {
  return (
    <main>
      <StickyNav />
      <Hero />
      <Projects />
      <StatsStrip />
      <About />
    </main>
  )
}
