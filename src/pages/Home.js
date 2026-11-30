import React, { useEffect, useMemo, useState } from 'react';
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
  const [carouselStart, setCarouselStart] = useState(0);

  const rotateNext = () => {
    if (featuredProjects.length <= 1) {
      return;
    }

    setCarouselStart((prev) => (prev + 1) % featuredProjects.length);
  };

  const rotatePrev = () => {
    if (featuredProjects.length <= 1) {
      return;
    }

    setCarouselStart((prev) => (prev - 1 + featuredProjects.length) % featuredProjects.length);
  };

  useEffect(() => {
    if (featuredProjects.length <= 1) {
      return undefined;
    }

    const timerId = setInterval(() => {
      setCarouselStart((prev) => (prev + 1) % featuredProjects.length);
    }, AUTO_ROTATE_MS);

    return () => clearInterval(timerId);
  }, [featuredProjects.length]);

  const visibleFeaturedProjects = useMemo(() => {
    if (featuredProjects.length <= CAROUSEL_SIZE) {
      return featuredProjects;
    }

    return Array.from({ length: CAROUSEL_SIZE }, (_, offset) => {
      const index = (carouselStart + offset) % featuredProjects.length;
      return featuredProjects[index];
    });
  }, [featuredProjects, carouselStart]);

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
            href={`${process.env.PUBLIC_URL}/Resume-AndruTjalas-QA.docx`}
            className="btn btn-secondary"
            download="Andru-Tjalas-Resume.docx"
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
          <button type="button" className="carousel-arrow" onClick={rotatePrev} aria-label="Previous featured projects" disabled={featuredProjects.length <= 1}>
            &lt;
          </button>

          <div className="featured-projects-row">
            {visibleFeaturedProjects.map((project) => (
              <article key={project.id} className="card featured-project-card">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="card-tags">
                  {project.technologies.slice(0, 4).map((tech, index) => (
                    <span key={index} className="tag">{tech}</span>
                  ))}
                </div>
                {project.link !== '#' && (
                  <p style={{ marginTop: '1rem' }}>
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                      View {project.github ? 'Live' : 'Project'}
                    </a>
                  </p>
                )}
              </article>
            ))}
          </div>

          <button type="button" className="carousel-arrow" onClick={rotateNext} aria-label="Next featured projects" disabled={featuredProjects.length <= 1}>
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