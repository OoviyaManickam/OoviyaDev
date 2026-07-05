import { motion } from 'framer-motion'
import { tickerProjects } from '../data/projects'

const pills = [
  'Web3',
  'Full Stack',
  '13 Hackathon Wins',
  '$7k+ Prizes',
  'Chennai → Bangalore',
]

const tickerItems = [...tickerProjects, ...tickerProjects]

export default function Hero() {
  return (
    <section
      id="hero"
      style={{ height: '100vh', background: '#080808', position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '28px', overflow: 'hidden' }}
    >
      {/* Top bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}
      >
        <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.25)', letterSpacing: 3, textTransform: 'uppercase' }}>
          ooviya.dev
        </span>
        <nav style={{ display: 'flex', gap: 28 }}>
          {['Projects', 'About', 'Contact'].map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', letterSpacing: 2, textTransform: 'uppercase', textDecoration: 'none' }}
            >
              {link}
            </a>
          ))}
        </nav>
      </motion.div>

      {/* Center: name + pills */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
          style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', letterSpacing: 3, textTransform: 'uppercase', marginBottom: 16 }}
        >
          Builder · Hacker · Pitcher
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 }}
          style={{
            fontSize: 'clamp(72px, 14vw, 160px)',
            fontWeight: 800,
            color: '#fff',
            letterSpacing: '-0.05em',
            lineHeight: 0.87,
          }}
        >
          Ooviya<br />Manickam
        </motion.h1>

        {/* Floating pills */}
        <div style={{ display: 'flex', gap: 8, marginTop: 28, flexWrap: 'wrap' }}>
          {pills.map((pill, i) => (
            <motion.span
              key={pill}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.08 }}
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 20,
                padding: '5px 14px',
                fontSize: 10,
                color: 'rgba(255,255,255,0.45)',
                letterSpacing: 1,
                animation: `floatUp ${3.2 + i * 0.3}s ease-in-out ${i * 0.3}s infinite`,
              }}
            >
              {pill}
            </motion.span>
          ))}
        </div>
      </div>

      {/* Bottom: ticker + footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.5 }}
      >
        {/* Ticker */}
        <div style={{ overflow: 'hidden', borderTop: '1px solid rgba(255,255,255,0.06)', padding: '10px 0', marginBottom: 16 }}>
          <div
            style={{
              display: 'flex',
              width: 'max-content',
              animation: 'ticker 18s linear infinite',
            }}
          >
            {tickerItems.map((name, i) => (
              <span
                key={`${name}-${i}`}
                style={{ fontSize: 9, color: 'rgba(255,255,255,0.2)', letterSpacing: 2, textTransform: 'uppercase', padding: '0 28px', whiteSpace: 'nowrap' }}
              >
                {name} <span style={{ color: 'rgba(255,255,255,0.4)' }}>·</span>
              </span>
            ))}
          </div>
        </div>

        {/* Footer row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.2)', letterSpacing: 2, textTransform: 'uppercase' }}>
            ↓ scroll to explore
          </span>
          <div style={{ display: 'flex', gap: 20 }}>
            {[
              { label: 'GitHub', href: 'https://github.com/OoviyaManickam' },
              { label: 'LinkedIn', href: 'https://linkedin.com/in/ooviya-manickam-147887233' },
              { label: 'Email', href: 'mailto:ooviyamv2714@gmail.com' },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: 9, color: 'rgba(255,255,255,0.25)', letterSpacing: 2, textTransform: 'uppercase', textDecoration: 'none' }}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
