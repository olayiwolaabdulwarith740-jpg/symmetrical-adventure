import { useState } from 'react'
import './Contact.css'

const INITIAL = { name: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(INITIAL)
  const [status, setStatus] = useState(null)

  const handleChange = e =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    setStatus('success')
    setForm(INITIAL)
    setTimeout(() => setStatus(null), 4000)
  }

  return (
    <section id="contact" className="contact section">
      <div className="container contact-inner">
        <h2 className="section-title">Get in Touch</h2>
        <p className="section-subtitle">
          Have a project in mind or just want to say hi? Send me a message.
        </p>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Jane Smith"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="jane@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Tell me about your project..."
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>

          {status === 'success' && (
            <p className="form-success">Message sent! I&apos;ll get back to you soon.</p>
          )}

          <button type="submit" className="btn-primary">Send Message</button>
        </form>
      </div>
    </section>
  )
}
