import React from 'react';
import { Link, useParams } from 'react-router-dom';
import projects from '../data/projects';

function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <div className="page">
        <h1>Project not found</h1>
        <p>That project page is not available.</p>
        <Link to="/projects" className="btn btn-secondary">
          ← All projects
        </Link>
      </div>
    );
  }

  const caseStudy = project.caseStudy;

  return (
    <div className="page project-detail">
      <Link to="/projects" className="project-detail-back">
        ← All projects
      </Link>

      <header className="project-detail-header">
        {caseStudy?.eyebrow && (
          <p className="project-detail-eyebrow">{caseStudy.eyebrow}</p>
        )}
        <h1>{project.title}</h1>
        <p className="project-detail-intro">
          {caseStudy?.intro || project.description}
        </p>
        <div className="card-tags">
          {project.technologies.map((technology) => (
            <span key={technology} className="tag">{technology}</span>
          ))}
        </div>
        <div className="project-detail-links">
          {project.link && project.link !== '#' && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              View project →
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              GitHub →
            </a>
          )}
        </div>
      </header>

      {caseStudy?.sections?.length > 0 && (
        <section className="project-detail-sections" aria-label="Project details">
          {caseStudy.sections.map((section) => (
            <article key={section.title} className="card">
              <h2>{section.title}</h2>
              <p>{section.content}</p>
            </article>
          ))}
        </section>
      )}

      {project.images?.length > 0 && (
        <section className="project-detail-gallery-section">
          <h2>Project screenshots and architecture</h2>
          <div
            className="project-image-gallery"
            role="group"
            aria-label={`${project.title} screenshots and architecture diagrams`}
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
        </section>
      )}
    </div>
  );
}

export default ProjectDetail;
