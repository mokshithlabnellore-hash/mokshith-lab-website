import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import logo from '../assets/logo.jpeg';
import '../css/components/Footer.css';

const Footer = () => {
  return (
    <footer className="footer-premium">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src={logo} alt="Mokshith Lab" className="footer-logo-premium" />
            <p>Providing world-class diagnostic services with precision and care. Your trusted partner for health and wellness.</p>
            <div className="social-links">
              <a href="#"><Facebook size={18} /></a>
              <a href="#"><Twitter size={18} /></a>
              <a href="#"><Instagram size={18} /></a>
              <a href="#"><Youtube size={18} /></a>
            </div>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/upload">Upload Prescription</Link></li>
              <li><Link to="/blog">Our Blog</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>Popular Tests</h3>
            <ul>
              <li><Link to="/tests/blood-sugar">Blood Sugar</Link></li>
              <li><Link to="/tests/thyroid">Thyroid Profile</Link></li>
              <li><Link to="/tests/lipid">Lipid Profile</Link></li>
              <li><Link to="/tests/vitamin-d">Vitamin D Test</Link></li>
              <li><Link to="/tests/liver">Liver Function Test</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>Contact Us</h3>
            <div className="contact-item">
              <Phone size={20} className="footer-contact-icon" />
              <div>
                <p className="contact-text-bold">+91 12345 67890</p>
                <p className="contact-text-muted">Support available 24/7</p>
              </div>
            </div>
            <div className="contact-item">
              <Mail size={20} className="footer-contact-icon" />
              <div>
                <p className="contact-text-bold">info@mokshithlab.com</p>
                <p className="contact-text-muted">Email us anytime</p>
              </div>
            </div>
            <div className="contact-item">
              <MapPin size={20} className="footer-contact-icon" />
              <div>
                <p className="contact-text-bold">123, Health St, Hyderabad</p>
                <p className="contact-text-muted">Telangana, India</p>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2024 Mokshith Lab. All rights reserved.</p>
          <div className="footer-legal">
            <Link to="/terms">Terms of Service</Link>
            <Link to="/privacy">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
