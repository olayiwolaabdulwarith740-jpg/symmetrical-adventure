import './About.css'

export default function About() {
  return (
    <section id="about" className="about section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-grid">
          <div className="about-avatar" aria-hidden="true">
            <div className="avatar-placeholder">AJ</div>
          </div>
          <div className="about-text">
            <p>
              I&apos;m a full-stack developer with 3+ years of experience building
              scalable web applications. I love turning complex problems into simple,
              beautiful interfaces that people enjoy using.
            </p>
            <p>
              When I&apos;m not coding, I&apos;m exploring the outdoors, reading about
              distributed systems, or contributing to open-source projects.
            </p>
            <div className="about-stats">
              <div className="stat">
                <span className="stat-num">20+</span>
                <span className="stat-label">Projects Built</span>
              </div>
              <div className="stat">
                <span className="stat-num">3+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat">
                <span className="stat-num">10+</span>
                <span className="stat-label">Happy Clients</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
