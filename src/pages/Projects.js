import React from 'react';
import projects from '../data/projects';

function Projects() {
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

        <div className="grid">
          {projects.map((project) => (
            <div key={project.id} className="card">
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
      </section>
    </div>
  );
}

export default Projects;
