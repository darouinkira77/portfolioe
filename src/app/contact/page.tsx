// src/app/contact/page.tsx
// This page is mostly static — Server Component is fine.
// If we added a form with useState, we'd need 'use client'
import { personal } from '@/data/portfolio'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact — Your Name',
}

export default function ContactPage() {
  const links = [
    { label: 'Email',    href: `mailto:${personal.email}`,  value: personal.email },
    { label: 'GitHub',   href: personal.github,             value: personal.github.replace('https://', '') },
    { label: 'LinkedIn', href: personal.linkedin,           value: personal.linkedin.replace('https://', '') },
  ]

  return (
    <div className="page">
      <div className="page-header">
        <h1>Get in touch</h1>
        <p>Open to freelance projects, full-time roles, and interesting conversations.</p>
      </div>

      <div className="contact-grid">
        {links.map(link => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith('mailto') ? undefined : '_blank'}
            rel="noopener noreferrer"
            className="contact-card"
          >
            <span className="contact-label">{link.label}</span>
            <span className="contact-value">{link.value}</span>
            <span className="contact-arrow">→</span>
          </a>
        ))}
      </div>
    </div>
  )
}