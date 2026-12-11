import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { experiences, highlights } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="metrics-strip">
          {highlights.map((item) => (
            <div key={item.label} className="metric-card">
              <div className="metric-value">{item.value}</div>
              <div className="metric-label">{item.label}</div>
              <div className="metric-detail">{item.detail}</div>
            </div>
          ))}
        </div>

        <div className="section-header">
          <span className="section-eyebrow">Career Timeline</span>
          <h2 className="section-title">Professional Experience</h2>
          <p className="section-subtitle">
            Building enterprise logistics backends in Java &amp; Spring Boot, and full-stack web
            platforms with React, Node.js, and MongoDB.
          </p>
        </div>

        <div className="experience-list">
          {experiences.map((exp) => (
            <article key={exp.id} className="experience-card">
              <div className="exp-top">
                <div>
                  <div className="exp-role-row">
                    <h3 className="exp-role">{exp.role}</h3>
                    {exp.current && <span className="pill-live">Current</span>}
                  </div>
                  <div className="exp-company">
                    <Briefcase size={15} /> {exp.company}
                  </div>
                </div>
                <div className="exp-meta">
                  <span>
                    <Calendar size={14} /> {exp.period}
                  </span>
                  <span>
                    <MapPin size={14} /> {exp.location}
                  </span>
                </div>
              </div>

              <ul className="exp-bullets">
                {exp.bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>

              <div className="chip-row">
                {exp.technologies.map((tech) => (
                  <span key={tech} className="tech-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
