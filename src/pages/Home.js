import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaCode, FaRocket, FaGraduationCap, FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';

// ADJUST THIS VALUE TO FINE-TUNE THE SCROLL POSITION (in pixels)
const SCROLL_OFFSET = 100;

function Home() {
  const navigate = useNavigate();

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
      <div className="hero">
        <h1>Hi, I'm Andru Tjalas</h1>
        <p className="subtitle">Computer Science Graduate | Software Engineer | Full Stack Developer</p>
        <div className="hero-buttons">
          <Link to="/projects" className="btn btn-primary">View My Work</Link>
          <Link to="/about" className="btn btn-secondary">Learn More</Link>
        </div>
      </div>

      <section>
        <h2>Welcome to My Portfolio</h2>
        <div className="card">
          <p>
            I'm a computer science graduate from Grand Canyon University's Honors College with experience building and shipping full-stack applications for enterprise AI initiatives. This portfolio highlights my software engineering work, technical skills, projects, and education.
          </p>
        </div>
      </section>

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

      <section>
        <h2>Get In Touch</h2>
        <div className="card" style={{ textAlign: 'center' }}>
          <p><strong>Availability:</strong> Monday through Friday</p>
          <p><strong>Preferred contact method:</strong> Email</p>
          <p>Feel free to reach out through any of these channels:</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
            <a href="https://github.com/AndruTjalas1" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--secondary-color)', textDecoration: 'none', fontSize: '1.1rem' }}>
              <FaGithub /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/andru-tjalas" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--secondary-color)', textDecoration: 'none', fontSize: '1.1rem' }}>
              <FaLinkedin /> LinkedIn
            </a>
            <a href="mailto:andrutjalas@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--secondary-color)', textDecoration: 'none', fontSize: '1.1rem' }}>
              <FaEnvelope /> Email
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;