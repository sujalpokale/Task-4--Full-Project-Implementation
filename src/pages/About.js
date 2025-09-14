import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about">
      <section className="hero">
        <div className="container">
          <h1>About Me</h1>
          <p>Passionate developer creating digital experiences</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>Hello, I'm a Sujal Pokale React Developer</h2>
              <p>
                I'm a passionate full-stack developer with expertise in React, JavaScript, 
                and modern web technologies. I love creating interactive and responsive 
                web applications that provide exceptional user experiences.
              </p>
              <p>
                With a strong foundation in front-end development, I specialize in building 
                scalable applications using React, managing state with modern patterns, 
                and implementing responsive designs that work across all devices.
              </p>
              <p>
                When I'm not coding, you can find me exploring new technologies, 
                contributing to open-source projects, or sharing knowledge with the 
                developer community.
              </p>
            </div>
            <div className="about-image">
              <div className="profile-placeholder">
                <span>👨‍💻</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <h2 className="section-title">Skills & Technologies</h2>
          <div className="skills-grid">
            <div className="skill-category">
              <h3>Frontend</h3>
              <div className="skills-list">
                <span className="skill-tag">React</span>
                <span className="skill-tag">JavaScript</span>
                <span className="skill-tag">HTML5</span>
                <span className="skill-tag">CSS3</span>
                <span className="skill-tag">TypeScript</span>
                <span className="skill-tag">Redux</span>
              </div>
            </div>
            <div className="skill-category">
              <h3>Backend</h3>
              <div className="skills-list">
                <span className="skill-tag">Node.js</span>
                <span className="skill-tag">Express</span>
                <span className="skill-tag">MongoDB</span>
                <span className="skill-tag">PostgreSQL</span>
                <span className="skill-tag">REST APIs</span>
                <span className="skill-tag">GraphQL</span>
              </div>
            </div>
            <div className="skill-category">
              <h3>Tools & Others</h3>
              <div className="skills-list">
                <span className="skill-tag">Git</span>
                <span className="skill-tag">Webpack</span>
                <span className="skill-tag">Docker</span>
                <span className="skill-tag">AWS</span>
                <span className="skill-tag">Jest</span>
                <span className="skill-tag">Figma</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Experience</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3>Senior Frontend Developer</h3>
                <p className="timeline-company">Tech Company Inc.</p>
                <p className="timeline-date">2022 - Present</p>
                <p>
                  Leading frontend development for multiple React applications, 
                  implementing modern state management patterns, and mentoring 
                  junior developers.
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3>Frontend Developer</h3>
                <p className="timeline-company">Digital Agency</p>
                <p className="timeline-date">2020 - 2022</p>
                <p>
                  Developed responsive web applications using React and modern 
                  JavaScript, collaborated with design teams to implement 
                  pixel-perfect UIs.
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3>Junior Web Developer</h3>
                <p className="timeline-company">Startup Co.</p>
                <p className="timeline-date">2019 - 2020</p>
                <p>
                  Built and maintained web applications using HTML, CSS, and 
                  JavaScript, learned React and modern development practices.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
