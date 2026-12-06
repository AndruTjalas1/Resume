import React, { useState } from 'react';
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
            <div key={project.id} className="card">
              {project.images && (
                <div
                  className="project-image-gallery"
                  role="group"
                  aria-label={`${project.title} screenshots`}
                >
                  {project.images.map((image) => (
                    <a
                      key={image.src}
                      href={`${process.env.PUBLIC_URL}${image.src}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img
                        src={`${process.env.PUBLIC_URL}${image.src}`}
                        alt={image.alt}
                        loading="lazy"
                        decoding="async"
                      />
                    </a>
                  ))}
                </div>
              )}
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="card-tags">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="tag">{tech}</span>
                ))}
              </div>
              {project.link !== "#" && (
                <p style={{ marginTop: "1rem", display: 'flex', gap: '0.5rem' }}>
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
