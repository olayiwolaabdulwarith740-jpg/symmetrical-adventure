import './Projects.css'

const projects = [
  {
    title: 'TaskFlow',
    description:
      'A real-time collaborative task management app with drag-and-drop boards, live updates via WebSockets, and role-based access control.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'WebSockets'],
    liveUrl: '#',
    codeUrl: '#',
  },
  {
    title: 'ShopLens',
    description:
      'An e-commerce platform with AI-powered product recommendations, Stripe payments, and a custom CMS for store owners.',
    tags: ['Next.js', 'TypeScript', 'Stripe', 'AWS'],
    liveUrl: '#',
    codeUrl: '#',
  },
  {
    title: 'WeatherMap',
    description:
      'Interactive weather visualization dashboard displaying real-time data on an SVG map with animated charts and location search.',
    tags: ['React', 'D3.js', 'REST API'],
    liveUrl: '#',
    codeUrl: '#',
  },
  {
    title: 'DevBlog',
    description:
      'A markdown-based technical blog with syntax highlighting, RSS feed, full-text search, and automated OG image generation.',
    tags: ['Astro', 'TypeScript', 'Tailwind'],
    liveUrl: '#',
    codeUrl: '#',
  },
]

function ExternalLink({ children, href, className }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="projects section">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">Things I&apos;ve built</p>
        <div className="projects-grid">
          {projects.map(project => (
            <article key={project.title} className="project-card">
              <div className="project-header">
                <h3 className="project-title">{project.title}</h3>
                <div className="project-links">
                  <ExternalLink href={project.codeUrl} className="project-link" aria-label="Source code">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>
                  </ExternalLink>
                  <ExternalLink href={project.liveUrl} className="project-link" aria-label="Live demo">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
                  </ExternalLink>
                </div>
              </div>
              <p className="project-desc">{project.description}</p>
              <ul className="project-tags">
                {project.tags.map(tag => (
                  <li key={tag} className="project-tag">{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
