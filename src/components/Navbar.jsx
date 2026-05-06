import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, ArrowRight, Bell, ChevronDown } from 'lucide-react';
import logo from '../assets/logo.jpeg';
import '../css/components/Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar-container">
      <div className="main-nav">
        <div className="container nav-content">
          <Link to="/" className="logo-link">
            <img src={logo} alt="Mokshith Lab" className="nav-logo" />
          </Link>

          <div className="desktop-menu">
            <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>Home</Link>
            <Link to="/explore-tests" className={`nav-link ${isActive('/explore-tests') ? 'active' : ''}`}>Explore Tests</Link>
            <Link to="/services" className={`nav-link ${isActive('/services') ? 'active' : ''}`}>Services</Link>
            <Link to="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`}>About</Link>
            <Link to="/contact" className={`nav-link ${isActive('/contact') ? 'active' : ''}`}>Contact Us</Link>
          </div>

          <div className="nav-actions">
            <div className="nav-phone-premium desktop-only">
              <div className="phone-circle-icon">
                <Phone size={16} />
              </div>
              <span className="phone-number-text">+91 12345 67890</span>
            </div>
            <div className="nav-user-actions">
              <button className="notification-btn">
                <Bell size={22} />
                <span className="notification-badge">3</span>
              </button>
              
              <Link to="/profile" className="nav-profile-link">
                <div className="nav-avatar-wrapper">
                  <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200" alt="Profile" />
                </div>
                <ChevronDown size={16} className="nav-chevron" />
              </Link>
            </div>
            <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      <div className={`drawer-overlay ${isMenuOpen ? 'open' : ''}`} onClick={() => setIsMenuOpen(false)}></div>
      <div className={`side-drawer ${isMenuOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <div className="drawer-logo-box">
            <img src={logo} alt="Mokshith Lab" className="drawer-logo" />
            <div className="drawer-brand-name">
              <span>MOKSHITH</span>
              <small>LAB</small>
            </div>
          </div>
          <button className="close-drawer-btn" onClick={() => setIsMenuOpen(false)}>
            <X size={24} />
          </button>
        </div>

        <div className="drawer-content">
          <div className="drawer-nav-links">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className={isActive('/') ? 'active' : ''}>Home</Link>
            <Link to="/explore-tests" onClick={() => setIsMenuOpen(false)} className={isActive('/explore-tests') ? 'active' : ''}>Explore Tests</Link>
            <Link to="/services" onClick={() => setIsMenuOpen(false)} className={isActive('/services') ? 'active' : ''}>Services</Link>
            <Link to="/about" onClick={() => setIsMenuOpen(false)} className={isActive('/about') ? 'active' : ''}>About</Link>
            <Link to="/contact" onClick={() => setIsMenuOpen(false)} className={isActive('/contact') ? 'active' : ''}>Contact Us</Link>
            <Link to="/profile" onClick={() => setIsMenuOpen(false)} className={isActive('/profile') ? 'active' : ''}>My Profile</Link>
          </div>

          <div className="drawer-footer">
            <div className="drawer-contact-card">
              <div className="d-icon"><Phone size={18} /></div>
              <div className="d-text">
                <span>Call Us Anytime</span>
                <strong>+91 12345 67890</strong>
              </div>
            </div>
            <Link to="/login" className="drawer-login-btn" onClick={() => setIsMenuOpen(false)}>
              Logout Account <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
