import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FolderGit2,
  Github,
  Search,
} from 'lucide-react';
import { featuredProjects, githubRepositories, profile } from '../data/portfolioData';

const categories = ['All', 'Java / Spring Boot', 'Full Stack (MERN)', 'Frontend', 'Database'];

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAllRepos, setShowAllRepos] = useState(false);
  const [repoQuery, setRepoQuery] = useState('');
  const [repoLang, setRepoLang] = useState('All');

  const visibleProjects = useMemo(() => {
    if (selectedCategory === 'All') return featuredProjects;
    return featuredProjects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const repoLanguages = useMemo(() => {
    const set = new Set(githubRepositories.map((r) => r.lang));
    return ['All', ...Array.from(set)];
  }, []);

  const filteredRepos = useMemo(() => {
    const q = repoQuery.trim().toLowerCase();
    return githubRepositories.filter((repo) => {
      const matchesLang = repoLang === 'All' || repo.lang === repoLang;
      const matchesQuery =
        !q ||
        repo.name.toLowerCase().includes(q) ||
        repo.desc.toLowerCase().includes(q) ||
        repo.lang.toLowerCase().includes(q);
      return matchesLang && matchesQuery;
    });
  }, [repoQuery, repoLang]);

  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <div className="section-header-row">
          <div className="section-header">
            <span className="section-eyebrow">Selected Work &amp; Repositories</span>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">
              Backend APIs, full-stack applications, and database systems curated from my resume and{' '}
              <a href={profile.githubReposUrl} target="_blank" rel="noreferrer" className="inline-link">
                github.com/{profile.githubUsername}
              </a>
              .
            </p>
          </div>

          <div className="filter-pills" role="group" aria-label="Filter projects by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-top">
                <span className="project-category">{project.category}</span>
                <span className="project-source">{project.source}</span>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-summary">{project.summary}</p>

              <ul className="project-highlights">
                {project.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>

              <div className="chip-row">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tech-chip">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-links">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    <Github size={15} /> Source Code
                  </a>
                )}
                {project.secondaryRepoUrl && (
                  <a
                    href={project.secondaryRepoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    <FolderGit2 size={15} /> {project.secondaryRepoLabel || 'Secondary Repo'}
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link project-link-live"
                  >
                    <ExternalLink size={15} /> Live Demo
                  </a>
                )}
                {!project.repoUrl && !project.liveUrl && (
                  <span className="project-note">Enterprise / Resume Architecture</span>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="repo-archive">
          <div className="repo-archive-bar">
            <div>
              <h3 className="repo-archive-title">
                <Github size={18} /> GitHub Repository Index ({githubRepositories.length} Public Repos)
              </h3>
              <p className="repo-archive-desc">
                Browse all repositories from <code>github.com/{profile.githubUsername}</code>,
                including full-stack projects, Node.js modules, database essentials, and frontend builds.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setShowAllRepos((prev) => !prev)}
            >
              {showAllRepos ? (
                <>
                  Hide All Repos <ChevronUp size={16} />
                </>
              ) : (
                <>
                  Explore All {githubRepositories.length} Repos <ChevronDown size={16} />
                </>
              )}
            </button>
          </div>

          {showAllRepos && (
            <div className="repo-drawer">
              <div className="repo-controls">
                <div className="search-box">
                  <Search size={15} />
                  <input
                    type="text"
                    value={repoQuery}
                    onChange={(e) => setRepoQuery(e.target.value)}
                    placeholder="Search repositories by name, stack, or topic..."
                    aria-label="Search GitHub repositories"
                  />
                </div>
                <div className="repo-lang-pills">
                  {repoLanguages.map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      className={`filter-pill small ${repoLang === lang ? 'active' : ''}`}
                      onClick={() => setRepoLang(lang)}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              <div className="repo-grid">
                {filteredRepos.map((repo) => (
                  <div key={repo.name} className="repo-item">
                    <div className="repo-item-top">
                      <a href={repo.url} target="_blank" rel="noreferrer" className="repo-name">
                        {repo.name}
                      </a>
                      <span className="repo-lang-badge">{repo.lang}</span>
                    </div>
                    <p className="repo-desc">{repo.desc}</p>
                    <div className="repo-item-footer">
                      <span className="repo-date">Updated {repo.updated}</span>
                      <div className="repo-item-links">
                        {repo.live && (
                          <a href={repo.live} target="_blank" rel="noreferrer">
                            Live <ExternalLink size={12} />
                          </a>
                        )}
                        <a href={repo.url} target="_blank" rel="noreferrer">
                          Repo <ExternalLink size={12} />
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {filteredRepos.length === 0 && (
                <p className="empty-state">No repositories match &ldquo;{repoQuery}&rdquo;.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
