import React from 'react';
import { Link } from 'react-router-dom';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Todo Application",
      description: "A fully functional todo app with local storage persistence, built with React and modern JavaScript features. Includes add, edit, delete, and mark as complete functionality.",
      image: "📝",
      technologies: ["React", "JavaScript", "Local Storage", "CSS3"],
      liveLink: "/todo",
      githubLink: "#"
    },
    {
      id: 2,
      title: "Product Listing Page",
      description: "An interactive product catalog with advanced filtering and sorting capabilities. Users can filter by category, price range, and sort by various criteria.",
      image: "🛍️",
      technologies: ["React", "JavaScript", "Filtering", "Sorting"],
      liveLink: "/products",
      githubLink: "#"
    },
    {
      id: 3,
      title: "Portfolio Website",
      description: "A responsive portfolio website showcasing skills, projects, and contact information. Built with modern React practices and responsive design principles.",
      image: "💼",
      technologies: ["React", "React Router", "CSS3", "Responsive Design"],
      liveLink: "/",
      githubLink: "#"
    },
    {
      id: 4,
      title: "Weather Dashboard",
      description: "A weather application that displays current weather conditions and forecasts. Features location-based weather data and interactive charts.",
      image: "🌤️",
      technologies: ["React", "API Integration", "Charts.js", "Geolocation"],
      liveLink: "#",
      githubLink: "#"
    },
    {
      id: 5,
      title: "E-commerce Cart",
      description: "A shopping cart application with product management, cart functionality, and checkout process. Includes state management and form validation.",
      image: "🛒",
      technologies: ["React", "Redux", "Form Validation", "State Management"],
      liveLink: "#",
      githubLink: "#"
    },
    {
      id: 6,
      title: "Task Management System",
      description: "A comprehensive task management system with team collaboration features, project tracking, and deadline management.",
      image: "📋",
      technologies: ["React", "Node.js", "MongoDB", "Real-time Updates"],
      liveLink: "#",
      githubLink: "#"
    }
  ];

  return (
    <div className="projects">
      <section className="hero">
        <div className="container">
          <h1>My Projects</h1>
          <p>Explore my portfolio of web applications and projects</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="projects-grid">
            {projects.map(project => (
              <div key={project.id} className="project-card">
                <div className="project-image">
                  <span className="project-emoji">{project.image}</span>
                </div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-technologies">
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <Link to={project.liveLink} className="btn btn-primary">
                      View Live
                    </Link>
                    <a href={project.githubLink} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container text-center">
          <h2 className="section-title">Interested in Working Together?</h2>
          <p className="mb-4">
            I'm always excited to work on new projects and collaborate with amazing people. 
            Let's discuss how we can bring your ideas to life.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Get In Touch
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Projects;
