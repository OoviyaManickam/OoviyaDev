import './index.css'
import Hero from './components/Hero'
import StickyNav from './components/StickyNav'
import Projects from './components/Projects'

export default function App() {
  return (
    <main>
      <StickyNav />
      <Hero />
      <Projects />
    </main>
  )
}
