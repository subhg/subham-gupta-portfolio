import React from 'react';
import { GraduationCap, Languages } from 'lucide-react';
import { education, skillGroups, spokenLanguages } from '../data/portfolioData';

export default function SkillsEducationSection() {
  return (
    <>
      <section id="skills" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Technical Arsenal</span>
            <h2 className="section-title">Skills &amp; Technologies</h2>
            <p className="section-subtitle">
              Backend engineering depth with Java, Spring Boot, and SQL, complemented by MERN
              full-stack delivery and debugging discipline.
            </p>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group) => (
              <div key={group.title} className="skill-card">
                <h3 className="skill-title">{group.title}</h3>
                <div className="chip-row">
                  {group.items.map((item) => (
                    <span key={item} className="skill-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="section section-alt">
        <div className="container edu-grid">
          <div>
            <div className="section-header">
              <span className="section-eyebrow">Academic Background</span>
              <h2 className="section-title">Education</h2>
            </div>

            <div className="edu-list">
              {education.map((edu) => (
                <div key={edu.degree} className="edu-card">
                  <div className="edu-icon">
                    <GraduationCap size={18} />
                  </div>
                  <div className="edu-body">
                    <div className="edu-top">
                      <h3>{edu.degree}</h3>
                      <span className="edu-year">{edu.year}</span>
                    </div>
                    <p>{edu.institution}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="section-header">
              <span className="section-eyebrow">Communication</span>
              <h2 className="section-title">Languages</h2>
            </div>

            <div className="lang-card">
              <div className="lang-icon">
                <Languages size={20} />
              </div>
              <p className="lang-intro">
                Comfortable collaborating across cross-functional engineering, product, and QA teams.
              </p>
              <div className="chip-row">
                {spokenLanguages.map((lang) => (
                  <span key={lang} className="skill-chip">
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
