import React from 'react';
import { FaBook, FaLaptopCode, FaTools, FaBriefcase, FaHeart, FaTrophy } from 'react-icons/fa';

function About() {
  return (
    <div className="page">
      {/*===========
      ABOUT PAGE HEADER
      ===========*/}
      <h1>About Me</h1>

      {/*===========
      EDUCATION SECTION
      ===========*/}
      <section id="education">
        <h2><FaBook className="icon" /> Education</h2>
        <div className="card">
          <h3>Bachelor's Degree in Computer Science</h3>
          <p><strong>Grand Canyon University</strong> - Phoenix, Arizona</p>
          <p><strong>September 2023 – April 2026</strong></p>
          <p><strong>GPA:</strong> 3.86 | <strong>Honors College:</strong> Summa Cum Laude</p>
          {/*----------- EDUCATION: RELEVANT COURSEWORK -----------*/}
          <h4 style={{ marginTop: '1rem', marginBottom: '0.5rem' }}>Relevant Coursework:</h4>
          <div className="card-tags">
            <span className="tag">Algorithms & Data Structures</span>
            <span className="tag">Database Design & Programming</span>
            <span className="tag">Machine Learning</span>
            <span className="tag">Deep Learning</span>
            <span className="tag">Probability & Statistics</span>
            <span className="tag">Applied Linear Algebra</span>
            <span className="tag">Operating Systems</span>
            <span className="tag">Information Security I & II</span>
            <span className="tag">Modeling & Simulation</span>
            <span className="tag">Computer Architecture</span>
            <span className="tag">Programming Languages</span>
            <span className="tag">HCI & Communication</span>
          </div>
        </div>

        {/*----------- EDUCATION: HIGH SCHOOL -----------*/}
        <div className="card">
          <h3>High School Diploma</h3>
          <p><strong>Pusch Ridge Christian Academy (PRCS)</strong> - Tucson, Arizona</p>
          <p><strong>Graduated:</strong> May 2023</p>
          <p>Highest Honor Roll for Grades 9-12 (awarded for 3.75+ weighted GPA)</p>
        </div>
      </section>

      {/*===========
      TECHNICAL SKILLS SECTION
      ===========*/}
      <section id="technical-skills">
        <h2><FaLaptopCode className="icon" /> Technical Skills</h2>
        <div className="grid">
          {/*----------- SKILL CATEGORY: PROGRAMMING LANGUAGES -----------*/}
          <div className="card">
            <h3><FaLaptopCode className="icon" /> Programming Languages</h3>
            <div className="card-tags">
              <span className="tag">Python</span>
              <span className="tag">Java</span>
              <span className="tag">JavaScript</span>
              <span className="tag">TypeScript</span>
              <span className="tag">SQL</span>
              <span className="tag">C#</span>
              <span className="tag">C++</span>
            </div>
          </div>

          {/*----------- SKILL CATEGORY: DATA & ANALYTICS -----------*/}
          <div className="card">
            <h3>Data & Analytics</h3>
            <div className="card-tags">
              <span className="tag">Pandas</span>
              <span className="tag">NumPy</span>
              <span className="tag">Machine Learning</span>
              <span className="tag">TensorFlow</span>
              <span className="tag">PyTorch</span>
            </div>
          </div>

          {/*----------- SKILL CATEGORY: DATABASES -----------*/}
          <div className="card">
            <h3>Databases</h3>
            <div className="card-tags">
              <span className="tag">PostgreSQL</span>
              <span className="tag">MySQL</span>
              <span className="tag">MongoDB</span>
              <span className="tag">Data Modeling</span>
              <span className="tag">Indexing</span>
            </div>
          </div>

          {/*----------- SKILL CATEGORY: SYSTEMS & TOOLS -----------*/}
          <div className="card">
            <h3><FaTools className="icon" /> Systems & Tools</h3>
            <div className="card-tags">
              <span className="tag">Linux</span>
              <span className="tag">Git</span>
              <span className="tag">Docker</span>
              <span className="tag">REST APIs</span>
              <span className="tag">CI/CD</span>
              <span className="tag">Azure</span>
              <span className="tag">AWS</span>
              <span className="tag">Terraform</span>
              <span className="tag">Jira</span>
              <span className="tag">Confluence</span>
              <span className="tag">Agile/Scrum</span>
            </div>
          </div>

          {/*----------- SKILL CATEGORY: SECURITY -----------*/}
          <div className="card">
            <h3>Security</h3>
            <div className="card-tags">
              <span className="tag">Access Control</span>
              <span className="tag">Secure Coding</span>
              <span className="tag">Threat Modeling</span>
              <span className="tag">OWASP</span>
            </div>
          </div>

          {/*----------- SKILL CATEGORY: CORE COMPETENCIES -----------*/}
          <div className="card">
            <h3><FaHeart className="icon" /> Core Competencies</h3>
            <div className="card-tags">
              <span className="tag">Full Stack Development</span>
              <span className="tag">Teamwork</span>
              <span className="tag">Communication</span>
              <span className="tag">Problem Solving</span>
            </div>
          </div>
        </div>
      </section>

      {/*===========
      AWARDS & COMPETITIONS SECTION
      ===========*/}
      <section>
        <h2><FaTrophy className="icon" /> Awards & Competitions</h2>
        <div className="card">
          <h3>1st Place – GCU Cloudathon</h3>
          <p><strong>Grand Canyon University</strong></p>
          <p><strong>2026</strong></p>
          <p>Competed in GCU's Cloudathon and placed 1st out of all participating teams.</p>
        </div>
      </section>

      {/*===========
      PROFESSIONAL EXPERIENCE SECTION
      ===========*/}
      <section>
        <h2><FaBriefcase className="icon" /> Professional Experience</h2>

        {/*----------- EXPERIENCE: SOFTWARE ENGINEER INTERN -----------*/}
        <div className="card">
          <h3>Software Engineer Intern (Co-op)</h3>
          <p><strong>Paychex</strong> - Phoenix, AZ</p>
          <p><strong>September 2025 - April 2026</strong></p>
          <p>Built and shipped an internal web application supporting enterprise AI initiatives, creating employee-facing screens with React, TypeScript, and Node.js.</p>
          <p>Developed application logic and PostgreSQL data storage with Python and FastAPI, hosted on Azure. Worked in an agile team, planning with Jira and Confluence and collaborating through GitHub, Miro, Webex, and Citrix.</p>
        </div>

        {/*----------- EXPERIENCE: TECHNOLOGY INSTRUCTOR'S ASSISTANT -----------*/}
        <div className="card">
          <h3>Technology Instructor's Assistant</h3>
          <p><strong>Grand Canyon University</strong> - Phoenix, AZ</p>
          <p><strong>September 2025 - April 2026</strong></p>
          <p>Helped students build and debug game projects during class and weekly office hours using Unity and C#.</p>
          <p>Guided students through systems and language-processing assignments in C, Flex, and Bison on Linux, using GitHub to review and track work.</p>
        </div>

        {/*----------- EXPERIENCE: GAME DESIGNER -----------*/}
        <div className="card">
          <h3>Game Designer</h3>
          <p><strong>Kentish Publishing Company</strong> - Remote</p>
          <p><strong>May 2025 - June 2025</strong></p>
          <p>Designed and built a game demo with a remote team using Unity and C#, including a flexible dialogue system designed for future extension.</p>
          <p>Used Trello, Discord, GitHub, and Miro to keep the team organized and synchronized.</p>
        </div>

        {/*----------- EXPERIENCE: TUTOR -----------*/}
        <div className="card">
          <h3>Tutor</h3>
          <p><strong>Self-Employed</strong></p>
          <p><strong>August 2022 - December 2024</strong></p>
          <p>Tutored students one-on-one primarily in math, as well as English and grammar. Grew clients through word of mouth after starting through a high school peer tutoring referral program. Continued as a volunteer through a college program, helping students understand difficult concepts and complete coursework.</p>
        </div>
      </section>

      {/*===========
      INTERESTS SECTION
      ===========*/}
      <section>
        <h2><FaHeart className="icon" /> Interests</h2>
        <div className="card">
          <p>
            I'm passionate about building user-friendly web applications, learning new technologies,
            and solving complex problems through code. I enjoy collaborating with teams and contributing
            to projects that make an impact. I'm particularly interested in full stack development and
            exploring innovative solutions in software engineering.
          </p>
        </div>
      </section>
    </div>
  );
}

export default About;
