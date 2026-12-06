import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import projects from '../data/projects';

function Projects() {
  const [technologyFilter, setTechnologyFilter] = useState('');
  const normalizedFilter = technologyFilter.trim().toLowerCase();
  const filteredProjects = normalizedFilter
    ? projects.filter((project) =>
        project.technologies.some((technology) =>
          technology.toLowerCase().includes(normalizedFilter)
        )
      )
    : projects;

  return (
    <div className="page">
      {/*===========
      PROJECTS PAGE HEADER
      ===========*/}
      <h1>My Projects</h1>

      {/*===========
      PROJECTS INTRODUCTION AND PROJECT CARDS
      ===========*/}
      <section id="projects">
        <div className="card">
          <p>
            Below are some of my notable projects. I focus on building functional, user-friendly applications
            with modern technologies and best practices.
          </p>
        </div>

        <div className="project-filter">
          <label htmlFor="technology-filter">Filter projects by technology</label>
          <input
            id="technology-filter"
            type="text"
            value={technologyFilter}
            onChange={(event) => setTechnologyFilter(event.target.value)}
            placeholder="Try React, Python, or Docker"
          />
        </div>

        <div className="grid">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={`card${project.slug ? ' project-detail-card' : ''}`}
            >
              {project.slug && (
                <Link
                  to={`/projects/${project.slug}`}
                  className="project-card-link"
                  aria-label={`Read the ${project.title} case study`}
                />
              )}
              {project.image && (
                <img
                  className="project-card-image"
                  src={`${process.env.PUBLIC_URL}${project.image}`}
                  alt={project.imageAlt}
                  loading="lazy"
                  decoding="async"
                />
              )}
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="card-tags">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="tag">{tech}</span>
                ))}
              </div>
              {project.link !== "#" && (
                <p className="project-card-actions" style={{ marginTop: "1rem", display: 'flex', gap: '0.5rem' }}>
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                    View {project.github ? "Live" : "Project"} →
                  </a>
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                      GitHub →
                    </a>
                  )}
                </p>
              )}
              {project.slug && (
                <Link
                  to={`/projects/${project.slug}`}
                  className="btn btn-primary project-detail-button"
                >
                  Read case study →
                </Link>
              )}
            </div>
          ))}
        </div>
        {filteredProjects.length === 0 && (
          <p className="project-filter-empty" role="status">
            No projects found with that technology.
          </p>
        )}
      </section>
    </div>
  );
}

export default Projects;
