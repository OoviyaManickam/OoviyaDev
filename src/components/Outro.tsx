import { motion } from 'framer-motion'

const socials = [
  { label: 'GitHub', href: 'https://github.com/OoviyaManickam' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/ooviya-manickam-147887233' },
  { label: 'Email', href: 'mailto:ooviyamv2714@gmail.com' },
]

export default function Outro() {
  return (
    <section
      id="contact"
      style={{
        background: '#000',
        padding: '100px 28px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: 24,
      }}
    >
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        style={{ fontSize: 9, color: 'rgba(255,255,255,0.25)', letterSpacing: 3, textTransform: 'uppercase' }}
      >
        Let's build something
      </motion.p>

      <motion.a
        href="mailto:ooviyamv2714@gmail.com"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.15 }}
        style={{
          marginTop: 8,
          background: '#fff',
          color: '#000',
          borderRadius: 40,
          padding: '14px 36px',
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: 2,
          textTransform: 'uppercase',
          textDecoration: 'none',
          display: 'inline-block',
        }}
      >
        Get in Touch →
      </motion.a>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.3 }}
        style={{ display: 'flex', gap: 12, marginTop: 8 }}
      >
        {socials.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: 9,
              color: 'rgba(255,255,255,0.25)',
              letterSpacing: 2,
              textTransform: 'uppercase',
              textDecoration: 'none',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 20,
              padding: '6px 14px',
            }}
          >
            {label}
          </a>
        ))}
      </motion.div>
    </section>
  )
}
