// src/app/layout.tsx
import type { Metadata } from 'next'
import './globals.css'

// Metadata is how Next.js handles <title> and <meta> tags for SEO.
// This runs on the SERVER and injects tags into the HTML <head>.
// Google reads these tags — this is what shows up in search results.
export const metadata: Metadata = {
  title: 'Your Name — Full-Stack Developer',      // ← change this
  description: 'Building AI-powered web apps. Available for freelance projects.',
  // When someone shares your site on Twitter/LinkedIn, this controls the preview
  openGraph: {
    title: 'Your Name — Full-Stack Developer',
    description: 'Building AI-powered web apps.',
    type: 'website',
  },
}

// RootLayout receives `children` — that's whatever page is currently active.
// When the user visits /, children = the Home page component
// When they visit /projects, children = the Projects page component
export default function RootLayout({
  children,
}: {
  children: React.ReactNode  // TypeScript: children can be any React content
}) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <nav className="nav-container">
            <a href="/" className="nav-logo">YN</a>  {/* ← change YN to your initials */}
            <div className="nav-links">
              <a href="/">Home</a>
              <a href="/projects">Projects</a>
              <a href="/skills">Skills</a>
              <a href="/contact">Contact</a>
            </div>
          </nav>
        </header>

        {/* children is the current page — Next.js swaps this on navigation */}
        <main className="main-content">
          {children}
        </main>

        <footer className="site-footer">
          <p>Built with Next.js · Deployed on Vercel</p>
        </footer>
      </body>
    </html>
  )
}