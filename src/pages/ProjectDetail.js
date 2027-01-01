import React from 'react';
import { Link, useParams } from 'react-router-dom';
import projects from '../data/projects';

// Same falling icons as the game's victory screen, in a fixed layout
const SNOW_ICONS = ['❄️', '🎄', '⭐', '🎁', '✨'];
const SNOW_PIECES = Array.from({ length: 14 }, (_, i) => ({
  emoji: SNOW_ICONS[i % SNOW_ICONS.length],
  left: (i * 37) % 75,
  delay: (i * 1.3) % 9,
  duration: 7 + (i % 5) * 0.8,
}));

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
    <div className={`page project-detail${caseStudy?.snowfall ? ' is-festive' : ''}`}>
      {caseStudy?.snowfall &&
        ['left', 'right'].map((side) => (
          <div key={side} className={`snowfall snowfall-${side}`} aria-hidden="true">
            {SNOW_PIECES.map((piece, index) => (
              <span
                key={index}
                className="snowflake"
                style={{
                  left: `${piece.left}%`,
                  animationDelay: `-${piece.delay}s`,
                  animationDuration: `${piece.duration}s`,
                }}
              >
                {piece.emoji}
              </span>
            ))}
          </div>
        ))}
      <Link to="/projects" className="project-detail-back">
        ← All projects
      </Link>

      <header className="project-detail-header">
        {caseStudy?.eyebrow && (
          <p className="project-detail-eyebrow">{caseStudy.eyebrow}</p>
        )}
        <h1>{project.title}</h1>
      </header>

      {caseStudy?.demoVideo && (
        <section className="project-detail-video-section" aria-labelledby="project-demo-title">
          <h2 id="project-demo-title">Video demo</h2>
          <div className="project-detail-video">
            <iframe
              src={caseStudy.demoVideo.embedUrl}
              title={`${project.title} video demo`}
              allow="autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </section>
      )}

      <div className="project-detail-content-layout">
        <div className="project-detail-main">
          <div className="project-detail-intro">
            <p>{caseStudy?.intro || project.description}</p>
          </div>
          {caseStudy?.sections?.length > 0 && (
            <section className="project-detail-sections" aria-label="Project details">
              {caseStudy.sections.map((section) => {
                const sectionImages = project.images?.filter(
                  (image) => image.sectionId === section.id
                ) || [];

                return (
                  <article key={section.id} className="project-detail-article">
                    <div className="project-detail-article-copy">
                      <h2>{section.title}</h2>
                      <p>{section.content}</p>
                    </div>
                    {sectionImages.length > 0 && (
                      <div
                        className={`project-image-gallery${sectionImages.every((image) => image.portrait) ? ' is-phone-row' : ''}`}
                      >
                        {sectionImages.map((image) => (
                          <figure
                            key={image.src}
                            className={`project-image-gallery-item${image.portrait ? ' is-portrait' : ''}`}
                          >
                            <a
                              href={`${process.env.PUBLIC_URL}${image.src}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open full-size image: ${image.alt}`}
                            >
                              <img
                                src={`${process.env.PUBLIC_URL}${image.src}`}
                                alt={image.alt}
                                loading="lazy"
                                decoding="async"
                              />
                            </a>
                            <figcaption>
                              <h3>{image.title}</h3>
                              <p>{image.description}</p>
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    )}
                  </article>
                );
              })}
            </section>
          )}
        </div>
        <aside className="project-detail-sidebar" aria-label="Project information">
          <h2>Technologies</h2>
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
        </aside>
      </div>
    </div>
  );
}

export default ProjectDetail;
