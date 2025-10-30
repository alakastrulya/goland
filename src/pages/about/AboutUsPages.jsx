import React from 'react';
import './AboutUs.css';
import { Link } from 'react-router-dom';
import { FaSeedling } from 'react-icons/fa'; 

const AboutUs = () => {
  return (
    <div className="about-us-page">
      <header className="main-header">
        <div className="nav-container">
          <div className="nav-left">
            <FaSeedling className="logo-icon" />
            <h1 className="logo-text">Habit Tracker</h1>
          </div>

          <nav className="nav-links">
            <a href="#about" className="nav-link">About Us</a>
            <a href="#advantages" className="nav-link">Advantages</a>
          </nav>

          {/* Правая часть — кнопки */}
          <div className="nav-buttons">
            <Link to="/register" className="btn btn-primary">Sign Up</Link>
            <Link to="/login" className="btn btn-secondary">Login</Link>
          </div>
        </div>
      </header>

      {/* Герой секция */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h2>Build Better Habits,<br />Build Better Life</h2>
            <p>Join thousands of users who have transformed<br /> their daily routines with our intuitive habit<br /> tracking platform</p>
            <div className="hero-buttons">
              <Link to="/register" className="btn btn-primary">Sign Up</Link>
              <Link to="/login" className="btn btn-secondary">Login</Link>
            </div>
          </div>
          <div className="hero-image">
            <div className="placeholder-image">
              <img src='images/aboutUsImage.png' alt='Habit Tracker Visualization' />
            </div>
          </div>
        </div>
      </section>

      {/* Секция "О нас" */}
      <section className="about-section" id="about">
        <div className="container-about">
          <h2>About Habit Tracker</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                Habit Tracker is a powerful yet simple application designed to help you
                build and maintain positive habits while breaking negative ones. Our
                platform combines behavioral psychology with modern technology to
                create an effective habit formation system.
              </p>
              <p>
                Founded in 2025, we believe that small, consistent actions lead to
                significant life changes. Whether you want to exercise more, read daily,
                or develop better work habits, our tool provides the structure and
                motivation you need.
              </p>
            </div>
            <div className="about-stats">
              <div className="stat-item">
                <span className="stat-number">50K+</span>
                <span className="stat-label">Active Users</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">2M+</span>
                <span className="stat-label">Habits Tracked</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">95%</span>
                <span className="stat-label">Success Rate</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Секция "Наши достоинства" */}
      <section className="features-section" id="advantages">
        <div className="container-features">
          <h2>Why Choose Habit Tracker?</h2>
        </div>
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Progress Tracking</h3>
              <p>Visualize your habit journey with detailed analytics and progress reports</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔔</div>
              <h3>Smart Reminders</h3>
              <p>Never forget your habits with intelligent notification system</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Goal Setting</h3>
              <p>Set achievable goals and track your consistency over time</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Cross-Platform</h3>
              <p>Access your habits anywhere with our web and mobile platforms</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>Community Support</h3>
              <p>Join a community of like-minded individuals on similar journeys</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Privacy Focused</h3>
              <p>Your data is secure and private - we respect your personal journey</p>
            </div>
          </div>
        </div>
      </section>

      {/* Футер */}
      <footer className="main-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <h3>Habit Tracker</h3>
              <p>Building better habits for a better life</p>
            </div>
            <div className="footer-links">
              <div className="link-group">
                <h4>Product</h4>
                <a href="/features">Features</a>
                <a href="/pricing">Pricing</a>
                <a href="/download">Download</a>
              </div>
              <div className="link-group">
                <h4>Company</h4>
                <a href="/about">About</a>
                <a href="/blog">Blog</a>
                <a href="/careers">Careers</a>
              </div>
              <div className="link-group">
                <h4>Support</h4>
                <a href="/help">Help Center</a>
                <a href="/contact">Contact</a>
                <a href="/privacy">Privacy</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 Habit Tracker. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AboutUs;
