import { Link } from "react-router-dom"
import { FaSeedling } from "react-icons/fa"
import "./AboutUs.css"

const AboutUs = () => {
  return (
    <div className="about-container">
      {/* Навигация */}
      <nav className="navbar">
        <div className="navbar-left">
          <FaSeedling className="logo-icon" />
          <span className="logo-text">Habit Tracker</span>
        </div>

        <div className="navbar-center">
          <a href="#about" className="nav-link-text">
            About Us
          </a>
          <a href="#advantages" className="nav-link-text">
            Advantages
          </a>
        </div>

        <div className="navbar-right">
          <Link to="/register" className="btn btn-outline">
            Sign Up
          </Link>
          <Link to="/login" className="btn btn-primary">
            Login
          </Link>
        </div>
      </nav>

      {/* Герой секция */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Build Better Habits, Build Better Life</h1>
          <p className="hero-subtitle">
            Join thousands of users who have transformed their daily routines with our intuitive habit tracking platform
          </p>
          <div className="hero-buttons">
            <Link to="/register" className="btn btn-primary btn-lg">
              Sign Up
            </Link>
            <Link to="/login" className="btn btn-outline btn-lg">
              Login
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-illustration">
            <FaSeedling size={200} color="#4CAF50" />
          </div>
        </div>
      </section>

      {/* Секция "О нас" */}
      <section id="about" className="about-section">
        <h2 className="section-title">About Habit Tracker</h2>
        <div className="about-content">
          <p className="about-text">
            Habit Tracker is a powerful yet simple application designed to help you build and maintain positive habits
            while breaking negative ones. Our platform combines behavioral psychology with modern technology to create
            an effective habit formation system.
          </p>
          <p className="about-text">
            Founded in 2025, we believe that small, consistent actions lead to significant life changes. Whether you
            want to exercise more, read daily, or develop better work habits, our tool provides the structure and
            motivation you need.
          </p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <h3 className="stat-number">50K+</h3>
            <p className="stat-label">Active Users</p>
          </div>
          <div className="stat-card">
            <h3 className="stat-number">2M+</h3>
            <p className="stat-label">Habits Tracked</p>
          </div>
          <div className="stat-card">
            <h3 className="stat-number">95%</h3>
            <p className="stat-label">Success Rate</p>
          </div>
        </div>
      </section>

      {/* Секция "Наши достоинства" */}
      <section id="advantages" className="advantages-section">
        <h2 className="section-title">Why Choose Habit Tracker?</h2>
        <div className="advantages-grid">
          <div className="advantage-card">
            <div className="advantage-icon">📊</div>
            <h3 className="advantage-title">Progress Tracking</h3>
            <p className="advantage-text">Visualize your habit journey with detailed analytics and progress reports</p>
          </div>
          <div className="advantage-card">
            <div className="advantage-icon">🔔</div>
            <h3 className="advantage-title">Smart Reminders</h3>
            <p className="advantage-text">Never forget your habits with intelligent notification system</p>
          </div>
          <div className="advantage-card">
            <div className="advantage-icon">🎯</div>
            <h3 className="advantage-title">Goal Setting</h3>
            <p className="advantage-text">Set achievable goals and track your consistency over time</p>
          </div>
          <div className="advantage-card">
            <div className="advantage-icon">📱</div>
            <h3 className="advantage-title">Cross-Platform</h3>
            <p className="advantage-text">Access your habits anywhere with our web and mobile platforms</p>
          </div>
          <div className="advantage-card">
            <div className="advantage-icon">👥</div>
            <h3 className="advantage-title">Community Support</h3>
            <p className="advantage-text">Join a community of like-minded individuals on similar journeys</p>
          </div>
          <div className="advantage-card">
            <div className="advantage-icon">🔒</div>
            <h3 className="advantage-title">Privacy Focused</h3>
            <p className="advantage-text">Your data is secure and private - we respect your personal journey</p>
          </div>
        </div>
      </section>

      {/* Футер */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">Habit Tracker</h3>
            <p className="footer-text">Building better habits for a better life</p>
          </div>
          <div className="footer-section">
            <h4 className="footer-heading">Product</h4>
            <a href="#" className="footer-link">
              Features
            </a>
            <a href="#" className="footer-link">
              Pricing
            </a>
            <a href="#" className="footer-link">
              Download
            </a>
          </div>
          <div className="footer-section">
            <h4 className="footer-heading">Company</h4>
            <a href="#" className="footer-link">
              About
            </a>
            <a href="#" className="footer-link">
              Blog
            </a>
            <a href="#" className="footer-link">
              Careers
            </a>
          </div>
          <div className="footer-section">
            <h4 className="footer-heading">Support</h4>
            <a href="#" className="footer-link">
              Help Center
            </a>
            <a href="#" className="footer-link">
              Contact
            </a>
            <a href="#" className="footer-link">
              Privacy
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Habit Tracker. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default AboutUs
