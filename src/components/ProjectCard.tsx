import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Project } from '../data/projects'

gsap.registerPlugin(ScrollTrigger)

const tintMap: Record<Project['tint'], string> = {
  indigo: 'linear-gradient(160deg, #0d0d1a, #111)',
  green:  'linear-gradient(160deg, #0d1a0d, #111)',
  red:    'linear-gradient(160deg, #1a0d0d, #111)',
  amber:  'linear-gradient(160deg, #1a1a0d, #111)',
  purple: 'linear-gradient(160deg, #150d1a, #111)',
  teal:   'linear-gradient(160deg, #0d1a1a, #111)',
}

interface Props {
  project: Project
  offsetClass?: 'none' | 'mid' | 'high'
  originSide?: 'left' | 'right'
}

export default function ProjectCard({ project, offsetClass = 'none', originSide = 'left' }: Props) {
  const cardRef = useRef<HTMLDivElement>(null)

  const marginTop = offsetClass === 'mid' ? 60 : offsetClass === 'high' ? 120 : 0

  useEffect(() => {
    const el = cardRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.set(el, { scale: 0, transformOrigin: originSide === 'left' ? 'right bottom' : 'left bottom' })

      ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        end: 'bottom 10%',
        onEnter: () => gsap.to(el, { scale: 1, duration: 0.5, ease: 'power2.out' }),
        onLeave: () => gsap.to(el, { scale: 0, duration: 0.4, ease: 'power2.in' }),
        onEnterBack: () => gsap.to(el, { scale: 1, duration: 0.4, ease: 'power2.out' }),
        onLeaveBack: () => gsap.to(el, { scale: 0, duration: 0.4, ease: 'power2.in' }),
      })
    })

    return () => ctx.revert()
  }, [originSide])

  return (
    <div
      ref={cardRef}
      style={{
        aspectRatio: '2/3',
        background: tintMap[project.tint],
        border: '1px solid rgba(255,255,255,0.04)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: 16,
        cursor: 'pointer',
        marginTop,
        transition: 'box-shadow 0.3s',
        willChange: 'transform',
      }}
      onMouseEnter={e => {
        ;(e.currentTarget as HTMLDivElement).style.boxShadow = '0 0 0 1px rgba(255,255,255,0.1)'
      }}
      onMouseLeave={e => {
        ;(e.currentTarget as HTMLDivElement).style.boxShadow = 'none'
      }}
    >
      <p style={{ fontSize: 9, color: 'rgba(255,255,255,0.3)', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6 }}>
        {project.prize}
      </p>
      <h3 style={{ fontSize: 14, fontWeight: 700, color: '#fff', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
        {project.name}
      </h3>
      <p style={{ fontSize: 9, color: 'rgba(255,255,255,0.35)', marginTop: 4, lineHeight: 1.4 }}>
        {project.description}
      </p>
      <div style={{ display: 'flex', gap: 4, marginTop: 8, flexWrap: 'wrap' }}>
        {project.tags.map(tag => (
          <span
            key={tag}
            style={{ fontSize: 8, color: 'rgba(255,255,255,0.3)', letterSpacing: 1, border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, padding: '2px 8px' }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}
