// src/app/projects/page.tsx
import { projects } from '@/data/portfolio'
import type { Metadata } from 'next'

// Each page can export its own metadata — this overrides the layout's title
// for just this page. Google sees "Projects — Your Name" instead of the default.
export const metadata: Metadata = {
  title: 'Projects — Your Name',
  description: 'Full-stack and AI projects built with React, Next.js, and Node.js.',
}

export default function ProjectsPage() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Projects</h1>
        <p>Things I've built — from simple React apps to full-stack AI tools.</p>
      </div>

      <div className="projects-grid large">
        {projects.map(project => (
          <div key={project.id} className="project-card">
            <h2 className="project-title">{project.title}</h2>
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
                  View code
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}