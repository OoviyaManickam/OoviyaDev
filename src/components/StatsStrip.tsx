import { useRef, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: 13, suffix: '', label: 'Hackathon wins' },
  { value: 7, suffix: 'k+', label: 'Prize money ($)' },
  { value: 4, suffix: '', label: 'Years building' },
  { value: 8, suffix: '+', label: 'Tech stacks' },
]

function StatBlock({ value, suffix, label, isLast }: { value: number; suffix: string; label: string; isLast: boolean }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const triggered = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 80%',
        onEnter: () => {
          if (triggered.current) return
          triggered.current = true
          gsap.to({ val: 0 }, {
            val: value,
            duration: 1.5,
            ease: 'power2.out',
            onUpdate: function () {
              setCount(Math.round(this.targets()[0].val))
            },
          })
        },
      })
    })

    return () => ctx.revert()
  }, [value])

  return (
    <div
      ref={ref}
      style={{
        padding: 24,
        borderRight: isLast ? 'none' : '1px solid rgba(255,255,255,0.06)',
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
      }}
    >
      <span style={{ fontSize: 52, fontWeight: 800, color: '#fff', letterSpacing: '-0.05em', lineHeight: 1 }}>
        {count}{suffix}
      </span>
      <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.3)', letterSpacing: 2, textTransform: 'uppercase' }}>
        {label}
      </span>
    </div>
  )
}

export default function StatsStrip() {
  return (
    <section
      id="stats"
      style={{
        background: '#080808',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '48px 28px',
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 1,
      }}
    >
      {stats.map((s, i) => (
        <StatBlock key={s.label} {...s} isLast={i === stats.length - 1} />
      ))}
    </section>
  )
}
