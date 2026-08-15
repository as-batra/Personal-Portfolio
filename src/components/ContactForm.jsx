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
      handle: "arshjotsingh05",
      url: "https://www.linkedin.com/in/arshjotsingh05/",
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
      handle: "singharshjot78@gmail.com",
      url: "mailto:singharshjot78@gmail.com",
      icon: <Mail size={20} />
    }
  ];

  return (
    <div className="contact-centered-container">
      {/* Info & Social Cards */}
      <motion.div 
        className="contact-info-centered"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 3rem auto' }}>
          <h3 className="contact-info-title" style={{ textAlign: 'center' }}>Let's Connect for SDE Openings</h3>
          <p className="contact-info-desc" style={{ color: 'var(--text-secondary)', lineHeight: '1.6', fontSize: '1rem' }}>
            I am actively searching for 2026-27 Software Engineering internship and full-time opportunities. Reach out via email directly or connect on LinkedIn/GitHub!
          </p>
        </div>

        <div className="contact-social-grid-wide">
          {socials.map((soc, idx) => (
            <a
              key={idx}
              href={soc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-card glass-card"
              style={{ padding: '1.5rem 2rem' }}
            >
              <div style={{ color: 'var(--accent-blue)' }}>{soc.icon}</div>
              <div style={{ textAlign: 'left' }}>
                <div className="contact-social-name" style={{ fontSize: '1.1rem' }}>{soc.name}</div>
                <div className="contact-social-handle" style={{ fontSize: '0.85rem' }}>{soc.handle}</div>
              </div>
            </a>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
