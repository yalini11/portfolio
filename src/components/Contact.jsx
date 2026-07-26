import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { useAudio } from '../context/AudioContext';

export default function Contact({ onShowToast }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState({ text: '', type: '' });
  const { playSound } = useAudio();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id.replace('contact-', '')]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;

    if (!name || !email || !subject || !message) {
      setStatus({ text: 'Please fill out all fields.', type: 'error' });
      return;
    }

    playSound('success');
    setStatus({
      text: 'Thank you! Your message has been sent successfully.',
      type: 'success'
    });
    onShowToast('Message sent successfully!');

    setFormData({ name: '', email: '', subject: '', message: '' });

    setTimeout(() => {
      setStatus({ text: '', type: '' });
    }, 5000);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header reveal active">
          <span className="section-tag">Get In Touch</span>
          <h2 className="section-title">Contact Me</h2>
          <p className="section-subtitle">Available for internships, project collaborations, and tech opportunities.</p>
        </div>

        <div className="contact-wrapper reveal-zoom active">
          <div className="glass-card contact-form">
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.3rem', textAlign: 'center' }}>Send a Message</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem', textAlign: 'center', marginBottom: '1.25rem' }}>
              Fill out the form below and I'll get back to you as soon as possible.
            </p>

            {status.text && (
              <div
                id="form-status"
                className={`form-status ${status.type}`}
                style={{
                  padding: '0.6rem 1rem',
                  borderRadius: 'var(--radius-sm)',
                  marginBottom: '1rem',
                  textAlign: 'center',
                  fontSize: '0.86rem',
                  background: status.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                  color: status.type === 'success' ? 'var(--color-success)' : '#ef4444',
                  border: `1px solid ${status.type === 'success' ? 'var(--color-success)' : '#ef4444'}`
                }}
              >
                {status.text}
              </div>
            )}

            <form id="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  type="text"
                  id="contact-name"
                  className="form-control"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Your Email</label>
                <input
                  type="email"
                  id="contact-email"
                  className="form-control"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  type="text"
                  id="contact-subject"
                  className="form-control"
                  placeholder="Internship Opportunity"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  className="form-control"
                  placeholder="Hello Yalini, I would like to discuss an opportunity..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary magnetic-btn"
                style={{ width: '100%' }}
              >
                <Send size={16} /> Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
