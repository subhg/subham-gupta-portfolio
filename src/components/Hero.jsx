import React, { useState } from 'react';
import { ArrowRight, Check, Code2, Copy, Github, Linkedin, Mail, MapPin, Server } from 'lucide-react';
import { profile } from '../data/portfolioData';

const endpoints = {
  profile: {
    method: 'GET',
    path: '/api/v1/developer/subham-gupta',
    status: '200 OK',
    payload: `{
  "name": "Subham Gupta",
  "role": "Java Backend Developer",
  "specialization": "Spring Boot & Microservices",
  "currentCompany": "Tata Consultancy Services (TCS)",
  "location": "Kolkata / Hyderabad, India",
  "experience": "1+ years enterprise backend",
  "github": "github.com/subhg (34 repos)",
  "linkedin": "linkedin.com/in/subham-gupta-6aa701218",
  "leetcode": "leetcode.com/u/subhg2600"
}`,
  },
  metrics: {
    method: 'GET',
    path: '/api/v1/developer/impact-metrics',
    status: '200 OK',
    payload: `{
  "qaDefectsResolved": "70+",
  "teamDefectShare": "30-40% of QA resolutions",
  "domains": [
    "Container & Vessel Logistics",
    "Scheduling Workflows",
    "Role-Based Access Systems"
  ],
  "reliability": ["Timeouts", "Retry Mechanisms", "RCA"]
}`,
  },
  stack: {
    method: 'GET',
    path: '/api/v1/developer/tech-stack',
    status: '200 OK',
    payload: `{
  "backend": ["Java", "Spring Boot", "Hibernate", "HQL", "Node.js"],
  "databases": ["MySQL", "PostgreSQL", "MongoDB"],
  "security": ["Spring Security", "JWT", "OAuth 2.0"],
  "frontend": ["React.js", "EXTJS", "Bootstrap"]
}`,
  },
};

export default function Hero() {
  const [activeTab, setActiveTab] = useState('profile');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const currentEndpoint = endpoints[activeTab];

  return (
    <section id="top" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="status-pill">
            <span className="status-dot" />
            <span>System Engineer @ TCS · Spring Boot &amp; REST APIs</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="text-gradient">{profile.name}</span>.
            <br />
            <span className="hero-role">{profile.role}</span>
          </h1>

          <p className="hero-summary">{profile.summary}</p>

          <div className="hero-meta">
            <span>
              <MapPin size={15} /> {profile.location} (Working in {profile.workLocation})
            </span>
            <span>
              <Server size={15} /> Java · Spring Boot · Hibernate · SQL
            </span>
          </div>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              Explore Projects <ArrowRight size={16} />
            </a>
            <a
              href={profile.githubReposUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <Github size={16} /> GitHub ({profile.publicReposCount} Repos)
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
              href={profile.leetcodeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <Code2 size={16} /> LeetCode
            </a>
            <button type="button" className="btn btn-ghost" onClick={handleCopyEmail}>
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? 'Email Copied!' : profile.email}
            </button>
          </div>
        </div>

        <div className="api-card" aria-label="Interactive Developer API Preview">
          <div className="api-card-header">
            <div className="api-header-left">
              <img
                src={profile.avatarUrl}
                alt="Subham Gupta GitHub avatar"
                className="avatar-thumb"
              />
              <div>
                <div className="api-title">Spring Boot Service Inspector</div>
                <div className="api-subtitle">@{profile.githubUsername} · live resume schema</div>
              </div>
            </div>
            <span className="http-badge">{currentEndpoint.status}</span>
          </div>

          <div className="api-tabs" role="tablist">
            {Object.keys(endpoints).map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={activeTab === key}
                className={`api-tab ${activeTab === key ? 'active' : ''}`}
                onClick={() => setActiveTab(key)}
              >
                {key}.json
              </button>
            ))}
          </div>

          <div className="api-route-bar">
            <span className="method-tag">{currentEndpoint.method}</span>
            <code>{currentEndpoint.path}</code>
          </div>

          <pre className="api-code">
            <code>{currentEndpoint.payload}</code>
          </pre>

          <div className="api-card-footer">
            <a href={`mailto:${profile.email}`} className="api-footer-link">
              <Mail size={14} /> {profile.email}
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="api-footer-link"
            >
              github.com/{profile.githubUsername}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
