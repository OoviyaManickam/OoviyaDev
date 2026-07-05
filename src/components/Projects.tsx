import { featuredProjects } from '../data/projects'
import ProjectCard from './ProjectCard'
import type { Project } from '../data/projects'

const layout: { project: Project; col: number; offset: 'none' | 'mid' | 'high' }[] = [
  { project: featuredProjects[0], col: 0, offset: 'none' },
  { project: featuredProjects[1], col: 2, offset: 'mid' },
  { project: featuredProjects[2], col: 1, offset: 'high' },
  { project: featuredProjects[3], col: 3, offset: 'mid' },
  { project: featuredProjects[4], col: 0, offset: 'mid' },
  { project: featuredProjects[5], col: 2, offset: 'none' },
  { project: featuredProjects[6], col: 3, offset: 'high' },
  { project: featuredProjects[7], col: 1, offset: 'none' },
]

export default function Projects() {
  return (
    <section
      id="projects"
      style={{ background: '#000', padding: '80px 28px' }}
    >
      {/* Section label */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 48 }}>
        <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.25)', letterSpacing: 3, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
          Featured Projects
        </span>
        <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.06)' }} />
      </div>

      {/* 4-col grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 0,
        }}
      >
        {Array.from({ length: 4 }, (_, col) => (
          <div key={col} style={{ display: 'flex', flexDirection: 'column' }}>
            {layout
              .filter(item => item.col === col)
              .map(item => (
                <ProjectCard
                  key={item.project.id}
                  project={item.project}
                  offsetClass={item.offset}
                  originSide={col < 2 ? 'left' : 'right'}
                />
              ))}
          </div>
        ))}
      </div>
    </section>
  )
}
