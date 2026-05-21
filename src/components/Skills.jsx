import './Skills.css'

const categories = [
  {
    title: 'Frontend',
    skills: ['React', 'TypeScript', 'HTML & CSS', 'Tailwind CSS', 'Next.js'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Python', 'PostgreSQL', 'REST APIs', 'GraphQL'],
  },
  {
    title: 'Tools & DevOps',
    skills: ['Git', 'Docker', 'CI/CD', 'AWS', 'Linux'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="skills section">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <p className="section-subtitle">Technologies I work with</p>
        <div className="skills-grid">
          {categories.map(cat => (
            <div key={cat.title} className="skill-card">
              <h3 className="skill-category">{cat.title}</h3>
              <ul className="skill-list">
                {cat.skills.map(skill => (
                  <li key={skill} className="skill-item">{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
