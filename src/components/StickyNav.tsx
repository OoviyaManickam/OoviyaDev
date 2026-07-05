import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function StickyNav() {
  const navRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: '#hero',
        start: 'bottom top',
        onEnter: () => setVisible(true),
        onLeaveBack: () => setVisible(false),
      })
    })
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!navRef.current) return
    gsap.to(navRef.current, {
      y: visible ? 0 : -80,
      opacity: visible ? 1 : 0,
      duration: 0.4,
      ease: 'power2.out',
    })
  }, [visible])

  return (
    <nav
      ref={navRef}
      id="sticky-nav"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: 'rgba(8,8,8,0.85)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '16px 28px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        transform: 'translateY(-80px)',
        opacity: 0,
      }}
    >
      <span style={{ fontSize: 14, fontWeight: 700, color: '#fff', letterSpacing: '-0.03em' }}>
        OM
      </span>

      <div style={{ display: 'flex', gap: 28 }}>
        {[
          { label: 'Projects', href: '#projects' },
          { label: 'Achievements', href: '#stats' },
          { label: 'About', href: '#about' },
        ].map(({ label, href }) => (
          <a
            key={label}
            href={href}
            style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', letterSpacing: 2, textTransform: 'uppercase', textDecoration: 'none' }}
          >
            {label}
          </a>
        ))}
      </div>

      <a
        href="#contact"
        style={{
          fontSize: 10,
          color: '#fff',
          letterSpacing: 2,
          textTransform: 'uppercase',
          border: '1px solid rgba(255,255,255,0.2)',
          borderRadius: 20,
          padding: '6px 16px',
          textDecoration: 'none',
          background: 'rgba(255,255,255,0.05)',
        }}
      >
        Get in Touch
      </a>
    </nav>
  )
}
