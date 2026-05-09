// src/app/page.tsx
// No 'use client' — this is a Server Component.
// It renders fully on the server as pure HTML. Google loves it.

import { personal, projects, skills } from '@/data/portfolio'
// The @ is an alias for the src/ folder — configured by Next.js automatically.
// This means you never write ../../data/portfolio — always @/data/portfolio

export default function HomePage() {
  // Derived data — computed from our data file
  const featuredProjects = projects.filter(p => p.featured).slice(0, 2)
  const topSkills = skills.filter(s => s.level === 'strong' || s.level === 'comfortable')

  return (
    <div className="page">

      {/* Hero section */}
      <section className="hero">
        <div className="avatar">{personal.name.split(' ').map(n => n[0]).join('')}</div>
        <h1 className="hero-name">{personal.name}</h1>
        <p className="hero-title">{personal.title}</p>
        <p className="hero-tagline">{personal.tagline}</p>

        <div className="badge-row">
          {topSkills.slice(0, 5).map(skill => (
            <span key={skill.name} className="skill-badge">{skill.name}</span>
          ))}
        </div>

        <div className="hero-actions">
          <a href="/projects" className="btn-primary">View my work</a>
          <a href="/contact" className="btn-outline">Get in touch</a>
        </div>
      </section>

      {/* Featured projects preview */}
      {featuredProjects.length > 0 && (
        <section className="featured-section">
          <h2 className="section-heading">Featured projects</h2>
          <div className="projects-grid">
            {featuredProjects.map(project => (
              <div key={project.id} className="project-card">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="tag-row">
                  {project.tags.map(tag => (
                    <span key={tag} className="tech-tag">{tag}</span>
                  ))}
                </div>
                <div className="card-links">
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="card-link">
                      Live demo →
                    </a>
                  )}
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="card-link muted">
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
          <a href="/projects" className="see-all">See all projects →</a>
        </section>
      )}

    </div>
  )
}