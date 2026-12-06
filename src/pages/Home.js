import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaCode, FaRocket, FaGraduationCap } from 'react-icons/fa';
import projects from '../data/projects';

//===========
// SCROLL SETTINGS
//===========
// ADJUST THIS VALUE TO FINE-TUNE THE SCROLL POSITION (in pixels)
const SCROLL_OFFSET = 100;
const CAROUSEL_SIZE = 3;
const AUTO_ROTATE_MS = 5000;

function Home() {
  const navigate = useNavigate();
  const featuredProjects = useMemo(() => projects.filter((project) => project.featured), []);
  const canScrollCarousel = featuredProjects.length > CAROUSEL_SIZE;
  const carouselProjects = canScrollCarousel
    ? [...featuredProjects, ...featuredProjects, ...featuredProjects]
    : featuredProjects;
  const [carouselPosition, setCarouselPosition] = useState(
    canScrollCarousel ? featuredProjects.length : 0
  );
  const [carouselStep, setCarouselStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [transitionsEnabled, setTransitionsEnabled] = useState(false);
  const carouselTrackRef = useRef(null);

  const rotateNext = () => {
    if (!canScrollCarousel || isAnimating) {
      return;
    }

    setIsAnimating(true);
    setCarouselPosition((prev) => prev + 1);
  };

  const rotatePrev = () => {
    if (!canScrollCarousel || isAnimating) {
      return;
    }

    setIsAnimating(true);
    setCarouselPosition((prev) => prev - 1);
  };

  useEffect(() => {
    if (!canScrollCarousel || carouselStep === 0) {
      return undefined;
    }

    const timerId = setInterval(() => {
      setIsAnimating(true);
      setCarouselPosition((prev) => prev + 1);
    }, AUTO_ROTATE_MS);

    return () => clearInterval(timerId);
  }, [canScrollCarousel, carouselStep]);

  useLayoutEffect(() => {
    const track = carouselTrackRef.current;
    if (!track) {
      return undefined;
    }

    const measureStep = () => {
      const firstCard = track.firstElementChild;
      if (!firstCard) {
        return;
      }

      const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
      setCarouselStep(firstCard.getBoundingClientRect().width + gap);
    };

    measureStep();
    const observer = new ResizeObserver(measureStep);
    observer.observe(track);
    const frameId = requestAnimationFrame(() => setTransitionsEnabled(true));

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [carouselProjects.length]);

  const handleCarouselTransitionEnd = (event) => {
    if (event.target !== event.currentTarget || event.propertyName !== 'transform') {
      return;
    }

    setIsAnimating(false);

    if (carouselPosition >= featuredProjects.length * 2 || carouselPosition < featuredProjects.length) {
      const centeredPosition = carouselPosition >= featuredProjects.length * 2
        ? carouselPosition - featuredProjects.length
        : carouselPosition + featuredProjects.length;

      setTransitionsEnabled(false);
      setCarouselPosition(centeredPosition);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setTransitionsEnabled(true));
      });
    }
  };

  const handleSectionScroll = (path, sectionId) => {
    navigate(path);
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: elementPosition - SCROLL_OFFSET,
          behavior: 'smooth'
        });
      }
    }, 500);
  };

  return (
    <div className="page">
      {/*===========
      HERO / HOME PAGE HEADER
      ===========*/}
      <div className="hero">
        <h1>Hi, I'm Andru Tjalas</h1>
        <p className="subtitle">Computer Science Graduate | Software Engineer | Full Stack Developer</p>
        <div className="hero-buttons">
          <Link to="/projects" className="btn btn-primary">View My Work</Link>
          <Link to="/about" className="btn btn-secondary">Learn More</Link>
          <a
            href={`${process.env.PUBLIC_URL}/Resume-AndruTjalas-QA.pdf`}
            className="btn btn-secondary"
            download="Andru-Tjalas-Resume.pdf"
          >
            Download Resume
          </a>
        </div>
      </div>

      {/*===========
      WELCOME / PORTFOLIO INTRODUCTION
      ===========*/}
      <section>
        <h2>Welcome to My Portfolio</h2>
        <div className="card">
          <p>
            I'm a computer science graduate from Grand Canyon University's Honors College with experience building and shipping full-stack applications for enterprise AI initiatives. This portfolio highlights my software engineering work, technical skills, projects, and education.
          </p>
        </div>
      </section>

      {/*===========
      QUICK SUMMARY CARDS
      ===========*/}
      <section>
        <h2>Quick Summary</h2>
        <div className="grid">
          <div onClick={() => handleSectionScroll('/about', 'technical-skills')} className="card" style={{ cursor: 'pointer', textDecoration: 'none', color: 'inherit' }}>
            <h3><FaCode className="icon" /> Skills</h3>
            <p>Python, Java, JavaScript, TypeScript, SQL, C#, C++, React, FastAPI, PostgreSQL, MongoDB, Azure, Docker, Git, and more.</p>
          </div>
          <div onClick={() => handleSectionScroll('/projects', 'projects')} className="card" style={{ cursor: 'pointer', textDecoration: 'none', color: 'inherit' }}>
            <h3><FaRocket className="icon" /> Projects</h3>
            <p>I work on both personal projects and side projects. Visit the Projects page to see what I've built.</p>
          </div>
          <div onClick={() => handleSectionScroll('/about', 'education')} className="card" style={{ cursor: 'pointer', textDecoration: 'none', color: 'inherit' }}>
            <h3><FaGraduationCap className="icon" /> Education</h3>
            <p>Earned a B.S. in Computer Science from Grand Canyon University's Honors College in April 2026 with a 3.86 GPA and Summa Cum Laude honors.</p>
          </div>
        </div>
      </section>

      {/*===========
      FEATURED PROJECTS CAROUSEL
      ===========*/}
      <section>
        <h2>Featured Projects</h2>
        <div className="featured-projects-carousel" aria-label="Featured projects carousel">
          <button type="button" className="carousel-arrow" onClick={rotatePrev} aria-label="Previous featured project" disabled={!canScrollCarousel || isAnimating || carouselStep === 0}>
            &lt;
          </button>

          <div className="featured-projects-row">
            <div
              ref={carouselTrackRef}
              className={`featured-projects-track${transitionsEnabled ? ' transitions-enabled' : ''}`}
              onTransitionEnd={handleCarouselTransitionEnd}
              style={{ transform: `translate3d(-${carouselPosition * carouselStep}px, 0, 0)` }}
            >
              {carouselProjects.map((project, index) => (
                <article
                  key={`${index}-${project.id}`}
                  className="card featured-project-card"
                  aria-hidden={index < carouselPosition || index >= carouselPosition + CAROUSEL_SIZE}
                >
                  <Link
                    to={project.slug ? `/projects/${project.slug}` : '/projects'}
                    className="featured-project-card-link"
                    aria-label={project.slug
                      ? `Read the ${project.title} case study`
                      : `Explore ${project.title} on the Projects page`}
                    tabIndex={index >= carouselPosition && index < carouselPosition + CAROUSEL_SIZE ? undefined : -1}
                  />
                  {project.image && (
                    <img
                      className="featured-project-image"
                      src={`${process.env.PUBLIC_URL}${project.image}`}
                      alt={project.imageAlt}
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="card-tags">
                    {project.technologies.slice(0, 4).map((tech, techIndex) => (
                      <span key={techIndex} className="tag">{tech}</span>
                    ))}
                  </div>
                  {project.link !== '#' && (
                    <p style={{ marginTop: '1rem' }}>
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-secondary featured-project-external-link" tabIndex={index >= carouselPosition && index < carouselPosition + CAROUSEL_SIZE ? undefined : -1} style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                        View {project.github ? 'Live' : 'Project'}
                      </a>
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>

          <button type="button" className="carousel-arrow" onClick={rotateNext} aria-label="Next featured project" disabled={!canScrollCarousel || isAnimating || carouselStep === 0}>
            &gt;
          </button>
        </div>
      </section>

      {/*===========
      GET IN TOUCH / CONTACT SECTION
      ===========*/}
      <section>
        <h2>Get In Touch</h2>
        <div className="card" style={{ textAlign: 'center' }}>
          <p>I am available for contact Monday through Friday.</p>
          <p>
            The best way to reach me is by email at{' '}
            <a href="mailto:andrutjalas@gmail.com">andrutjalas@gmail.com</a>, or on{' '}
            <a href="https://www.linkedin.com/in/andru-tjalas" target="_blank" rel="noopener noreferrer">LinkedIn</a>.
          </p>
          <p>
            You can see my work in the{' '}
            <Link to="/projects">Projects</Link> and{' '}
            <Link to="/about">About</Link> tabs, or on{' '}
            <a href="https://github.com/AndruTjalas1" target="_blank" rel="noopener noreferrer">GitHub</a>.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Home;