import { motion } from 'framer-motion'
import { interests } from '../data/interests'

export default function About() {
  return (
    <section
      id="about"
      style={{
        padding: '100px 28px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 80,
        alignItems: 'center',
        background: '#080808',
      }}
    >
      {/* Left */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <h2 style={{ fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 800, color: '#fff', letterSpacing: '-0.05em', lineHeight: 0.9, marginBottom: 32 }}>
          Not just<br />a builder.
        </h2>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)', lineHeight: 1.8, marginBottom: 20 }}>
          Born in Chennai, building in Bangalore. I'm a full-stack developer with a deep lean into Web3 — but I'm equally comfortable pitching on stage, running a brownie business, or winning a GoKart race.
        </p>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)', lineHeight: 1.8 }}>
          I believe being a beginner isn't something to avoid — it's where growth happens. Most of my best work started with a willingness to look inexperienced for a while.
        </p>
      </motion.div>

      {/* Right: interests */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
        style={{ display: 'flex', flexDirection: 'column' }}
      >
        {interests.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '14px 0',
              borderBottom: '1px solid rgba(255,255,255,0.05)',
            }}
          >
            <span style={{ fontSize: 18 }}>{item.icon}</span>
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', letterSpacing: 0.5 }}>{item.label}</span>
            <span style={{ marginLeft: 'auto', fontSize: 8, color: 'rgba(255,255,255,0.2)', letterSpacing: 2, textTransform: 'uppercase' }}>
              {item.category}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
