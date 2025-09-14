import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <h1>Welcome to My Portfolio</h1>
          <p>
            I'm a Sujal Pokale passionate developer creating amazing web experiences with React, 
            JavaScript, and modern web technologies.
          </p>
          <div className="hero-buttons">
            <Link to="/about" className="btn btn-primary">
              Learn More About Me
            </Link>
            <Link to="/projects" className="btn btn-secondary">
              View My Projects
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">What I Do</h2>
          <div className="grid grid-3">
            <div className="card text-center">
              <div className="icon">💻</div>
              <h3>Web Development</h3>
              <p>
                Building responsive and interactive web applications using 
                React, JavaScript, HTML, and CSS.
              </p>
            </div>
            <div className="card text-center">
              <div className="icon">🎨</div>
              <h3>UI/UX Design</h3>
              <p>
                Creating beautiful and user-friendly interfaces that provide 
                exceptional user experiences.
              </p>
            </div>
            <div className="card text-center">
              <div className="icon">📱</div>
              <h3>Mobile-First</h3>
              <p>
                Developing applications that work seamlessly across all devices 
                and screen sizes.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <h2 className="section-title">Featured Projects</h2>
          <div className="grid grid-2">
            <div className="card">
              <h3>Todo Application</h3>
              <p>
                A fully functional todo app with local storage persistence, 
                built with React and modern JavaScript features.
              </p>
              <Link to="/todo" className="btn btn-primary">
                Try It Out
              </Link>
            </div>
            <div className="card">
              <h3>Product Listing</h3>
              <p>
                An interactive product catalog with filtering and sorting 
                capabilities for enhanced user experience.
              </p>
              <Link to="/products" className="btn btn-primary">
                Explore Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container text-center">
          <h2 className="section-title">Let's Work Together</h2>
          <p className="mb-4">
            I'm always interested in new opportunities and exciting projects. 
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

export default Home;
