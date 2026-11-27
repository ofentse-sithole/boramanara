import { useState } from 'react'
import Icon from './Icons'
import { contactDetails } from '../data/siteData'

const initialForm = {
  name: '',
  company: '',
  email: '',
  phone: '',
  subject: '',
  budget: '',
  details: '',
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [sent, setSent] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    if (sent) setSent(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const subject = form.subject || 'Project enquiry'
    const body = [
      `Name: ${form.name}`,
      `Company: ${form.company}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone || 'Not provided'}`,
      `Subject: ${subject}`,
      `Budget: ${form.budget || 'Not specified'}`,
      '',
      'Project details:',
      form.details,
    ].join('\n')

    window.location.href = `mailto:${contactDetails.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-heading reveal">
          <div>
            <p className="section-eyebrow">
              <span aria-hidden="true" />
              Get in touch
            </p>
            <h2 className="section-title">
              Let&apos;s get to <em>work.</em>
            </h2>
          </div>
          <p className="section-lead">
            Tell us what needs to move, build or be restored. We&apos;ll get back to you with a
            practical next step.
          </p>
        </div>

        <div className="contact-grid">
          <form className="contact-form reveal" onSubmit={handleSubmit}>
            <div className="form-row">
              <label>
                <span>Name *</span>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                />
              </label>
              <label>
                <span>Company *</span>
                <input
                  type="text"
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="Organisation"
                  required
                />
              </label>
            </div>
            <div className="form-row">
              <label>
                <span>Email *</span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@company.co.za"
                  required
                />
              </label>
              <label>
                <span>Phone</span>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+27 ..."
                />
              </label>
            </div>
            <div className="form-row">
              <label>
                <span>Subject</span>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="How can we help?"
                />
              </label>
              <label>
                <span>Budget</span>
                <select name="budget" value={form.budget} onChange={handleChange}>
                  <option value="">Select a range</option>
                  <option value="Under R500k">Under R500k</option>
                  <option value="R500k – R2m">R500k – R2m</option>
                  <option value="R2m – R10m">R2m – R10m</option>
                  <option value="R10m+">R10m+</option>
                </select>
              </label>
            </div>
            <label>
              <span>Project details *</span>
              <textarea
                name="details"
                value={form.details}
                onChange={handleChange}
                rows="5"
                placeholder="Scope, location, timeframe and any key requirements"
                required
              />
            </label>
            <div className="form-actions">
              <button type="submit" className="button button-primary">
                Prepare enquiry
                <Icon name="send" size={17} />
              </button>
              <p className={sent ? 'form-note is-visible' : 'form-note'} role="status">
                {sent
                  ? 'Your email app should open with the enquiry ready to send.'
                  : 'This will open your email app with the details prefilled.'}
              </p>
            </div>
          </form>

          <aside className="contact-panel reveal" style={{ '--delay': '100ms' }}>
            <div className="contact-map" aria-hidden="true">
              <div className="map-grid" />
              <span className="map-pin">
                <Icon name="pin" size={24} />
              </span>
              <span className="map-label">BRITS · NORTH WEST</span>
            </div>
            <div className="contact-details">
              <div className="contact-detail">
                <span className="contact-icon">
                  <Icon name="pin" size={20} />
                </span>
                <div>
                  <h3>Head office</h3>
                  <p>
                    {contactDetails.headOffice[0]}
                    <br />
                    {contactDetails.headOffice[1]}
                  </p>
                </div>
              </div>
              <div className="contact-detail">
                <span className="contact-icon">
                  <Icon name="pin" size={20} />
                </span>
                <div>
                  <h3>Operations yard</h3>
                  <p>
                    {contactDetails.operationsYard[0]}
                    <br />
                    {contactDetails.operationsYard[1]}
                  </p>
                </div>
              </div>
              <div className="contact-detail">
                <span className="contact-icon">
                  <Icon name="phone" size={20} />
                </span>
                <div>
                  <h3>Call us</h3>
                  <p>
                    <a href={contactDetails.phoneHref}>{contactDetails.phone}</a>
                    <br />
                    <a href={contactDetails.secondaryPhoneHref}>{contactDetails.secondaryPhone}</a>
                  </p>
                </div>
              </div>
              <div className="contact-detail">
                <span className="contact-icon">
                  <Icon name="mail" size={20} />
                </span>
                <div>
                  <h3>Email</h3>
                  <p>
                    <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
