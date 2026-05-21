import './Hero.css'

export default function Hero() {
  const scrollToProjects = () =>
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <p className="hero-greeting">Hello, I&apos;m</p>
        <h1 className="hero-name">Alex Johnson</h1>
        <h2 className="hero-title">Full-Stack Developer</h2>
        <p className="hero-blurb">
          I build clean, performant web applications with a focus on great user
          experiences. Open to new opportunities.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={scrollToProjects}>
            View My Work
          </button>
          <a className="btn-secondary" href="#contact" onClick={e => {
            e.preventDefault()
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
          }}>
            Get in Touch
          </a>
        </div>
      </div>
      <div className="hero-blob" aria-hidden="true" />
    </section>
  )
}
