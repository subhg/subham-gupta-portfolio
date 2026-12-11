import React, { useState } from 'react';
import { Check, Code2, Copy, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function ContactFooter() {
  const [copiedField, setCopiedField] = useState(null);

  const copyValue = async (field, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  return (
    <>
      <section id="contact" className="section">
        <div className="container">
          <div className="contact-panel">
            <div className="contact-copy">
              <span className="section-eyebrow">Get In Touch</span>
              <h2 className="section-title">Let&apos;s build reliable backend systems together.</h2>
              <p className="section-subtitle">
                Open to Java Backend, Spring Boot, and Full-Stack engineering discussions. Reach out
                directly via email, phone, or explore my repositories on GitHub.
              </p>
              <div className="contact-cta-row">
                <a href={`mailto:${profile.email}`} className="btn btn-primary">
                  <Mail size={16} /> Send Email
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  <Linkedin size={16} /> LinkedIn
                </a>
                <a
                  href={profile.githubReposUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  <Github size={16} /> View GitHub
                </a>
                <a
                  href={profile.leetcodeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  <Code2 size={16} /> LeetCode
                </a>
              </div>
            </div>

            <div className="contact-cards">
              <div className="contact-item">
                <div className="contact-item-label">
                  <Mail size={15} /> Email
                </div>
                <div className="contact-item-value">
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  <button
                    type="button"
                    className="copy-mini-btn"
                    onClick={() => copyValue('email', profile.email)}
                    aria-label="Copy email address"
                  >
                    {copiedField === 'email' ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-item-label">
                  <Phone size={15} /> Phone
                </div>
                <div className="contact-item-value">
                  <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>{profile.phone}</a>
                  <button
                    type="button"
                    className="copy-mini-btn"
                    onClick={() => copyValue('phone', profile.phone)}
                    aria-label="Copy phone number"
                  >
                    {copiedField === 'phone' ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-item-label">
                  <MapPin size={15} /> Location
                </div>
                <div className="contact-item-value">
                  <span>
                    {profile.location} · TCS {profile.workLocation}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} {profile.name} · Java Backend &amp; Spring Boot Developer
          </span>
          <div className="footer-links">
            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <span>·</span>
            <a href={profile.leetcodeUrl} target="_blank" rel="noreferrer">
              LeetCode
            </a>
            <span>·</span>
            <a href={profile.githubUrl} target="_blank" rel="noreferrer">
              github.com/{profile.githubUsername}
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
