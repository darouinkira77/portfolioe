// src/app/skills/page.tsx
import { skills } from '@/data/portfolio'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Skills — Your Name',
}

// Group skills by category — computed from data, not hardcoded
function groupByCategory(skills: typeof import('@/data/portfolio').skills) {
  return {
    frontend: skills.filter(s => s.category === 'frontend'),
    backend:  skills.filter(s => s.category === 'backend'),
    tools:    skills.filter(s => s.category === 'tools'),
  }
}

// Map the level string to a human-readable label and a color class
const levelConfig = {
  strong:      { label: 'Strong',      color: '#1D9E75' },
  comfortable: { label: 'Comfortable', color: '#534AB7' },
  learning:    { label: 'Learning',    color: '#BA7517' },
}

export default function SkillsPage() {
  const grouped = groupByCategory(skills)

  return (
    <div className="page">
      <div className="page-header">
        <h1>Skills</h1>
        <p>Technologies I work with and where I am in my learning journey.</p>
      </div>

      {(Object.entries(grouped) as [string, typeof skills][]).map(([category, categorySkills]) => (
        <section key={category} className="skills-section">
          <h2 className="section-heading capitalize">{category}</h2>
          <div className="skills-grid">
            {categorySkills.map(skill => {
              const config = levelConfig[skill.level]
              return (
                <div key={skill.name} className="skill-card">
                  <span className="skill-name">{skill.name}</span>
                  <span
                    className="skill-level-badge"
                    style={{ color: config.color }}
                  >
                    {config.label}
                  </span>
                </div>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}