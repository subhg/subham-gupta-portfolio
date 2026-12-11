import React from 'react';
import { Moon, Sun, Github, Linkedin, Code2, Terminal } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Navbar({ theme, onToggleTheme }) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand">
          <span className="brand-badge">
            <Terminal size={15} />
          </span>
          <span className="brand-text">
            subham<span className="accent-dot">.dev</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="nav-actions">
          <a
            href={profile.leetcodeUrl}
            target="_blank"
            rel="noreferrer"
            className="icon-btn"
            title="LeetCode Profile"
            aria-label="LeetCode Profile"
          >
            <Code2 size={17} />
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="icon-btn"
            title="LinkedIn Profile"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={17} />
          </a>
          <a
            href={profile.githubReposUrl}
            target="_blank"
            rel="noreferrer"
            className="icon-btn"
            title="GitHub Repositories"
            aria-label="GitHub Repositories"
          >
            <Github size={17} />
          </a>
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a href="#contact" className="btn btn-sm btn-primary">
            Hire / Contact
          </a>
        </div>
      </div>
    </header>
  );
}
