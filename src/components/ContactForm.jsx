import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, ExternalLink, Check, AlertCircle } from 'lucide-react';
import { Github, Linkedin } from './CustomIcons';

export default function ContactForm() {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, sending, success, error

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      setStatus('error');
      return;
    }

    setStatus('sending');
    
    try {
      // Connects to Formspree. You can replace the form ID (xvgpkyzo) with your own Formspree Form ID
      const response = await fetch("https://formspree.io/f/xvgpkyzo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          subject: formState.subject || "Portfolio Contact",
          message: formState.message
        })
      });

      if (response.ok) {
        setStatus('success');
        setFormState({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  const socials = [
    {
      name: "LinkedIn",
      handle: "arshjot-singh-a4951a24b",
      url: "https://www.linkedin.com/in/arshjot-singh-a4951a24b/",
      icon: <Linkedin size={20} />
    },
    {
      name: "GitHub",
      handle: "as-batra",
      url: "https://github.com/as-batra",
      icon: <Github size={20} />
    },
    {
      name: "LeetCode",
      handle: "as_batra",
      url: "https://leetcode.com/u/as_batra/",
      icon: <Send size={20} />
    },
    {
      name: "Email Directly",
      handle: "arshjotsingh05@gmail.com",
      url: "mailto:arshjotsingh05@gmail.com",
      icon: <Mail size={20} />
    }
  ];

  return (
    <div className="contact-container">
      {/* Contact Form */}
      <motion.form
        className="contact-form glass-card"
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="form-group">
          <label className="form-label" htmlFor="name">Your Name</label>
          <input
            type="text"
            id="name"
            name="name"
            className="form-input"
            placeholder="e.g. John Doe"
            value={formState.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="email">Work Email</label>
          <input
            type="email"
            id="email"
            name="email"
            className="form-input"
            placeholder="e.g. john@company.com"
            value={formState.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="subject">Subject</label>
          <input
            type="text"
            id="subject"
            name="subject"
            className="form-input"
            placeholder="e.g. Collaboration on AI Inference project"
            value={formState.subject}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            className="form-input"
            placeholder="Type your proposal here..."
            value={formState.message}
            onChange={handleChange}
            required
            style={{ resize: 'vertical' }}
          />
        </div>

        {status === 'success' && (
          <div className="submit-success-msg">
            <Check size={16} style={{ marginRight: '0.5rem', display: 'inline' }} />
            Message sent successfully! Arshjot will get back to you shortly.
          </div>
        )}

        {status === 'error' && (
          <div style={{ padding: '1rem', borderRadius: '8px', background: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.2)', color: '#ef4444', textAlign: 'center', fontWeight: 500 }}>
            <AlertCircle size={16} style={{ marginRight: '0.5rem', display: 'inline' }} />
            Please fill in all required fields.
          </div>
        )}

        <button
          type="submit"
          className="btn-primary"
          disabled={status === 'sending'}
          style={{ width: '100%', justifyContent: 'center' }}
        >
          {status === 'sending' ? (
            <span>Sending...</span>
          ) : (
            <>
              <Send size={16} />
              Send Secure Proposal
            </>
          )}
        </button>
      </motion.form>

      {/* Info & Social Cards */}
      <div className="contact-info">
        <div style={{ textAlign: 'left' }}>
          <h3 className="contact-info-title">Let's Discuss Internships, Publications, or Projects</h3>
          <p className="contact-info-desc" style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            I am currently searching for opportunities where I can apply my expertise in Machine Learning, Edge Devices, and High-Performance Web Infrastructures. Whether you are at a top tech company, a research lab, or an early-stage startup, I'd love to connect.
          </p>
        </div>

        <div className="contact-social-grid">
          {socials.map((soc, idx) => (
            <a
              key={idx}
              href={soc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-card glass-card"
            >
              <div>{soc.icon}</div>
              <div style={{ textAlign: 'left' }}>
                <div className="contact-social-name">{soc.name}</div>
                <div className="contact-social-handle">{soc.handle}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
