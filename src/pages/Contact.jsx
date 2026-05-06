import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, Mail, Clock, MapPin, Send, 
  ArrowRight, ShieldCheck, Microscope, 
  FlaskConical, Users, Activity, Heart,
  Shield, Navigation, CheckCircle
} from 'lucide-react';
import contactHeroImg from '../assets/contact banner.jpg';
import locationDecor from '../assets/location-decor.png';
import mokshithImg from '../assets/mokshith-removebg.png';
import emailDecor from '../assets/email-decor.png';
import clockDecor from '../assets/clock-decor.png';
import hyderabadMap from '../assets/hyderabad-map.png';
import '../css/pages/Contact.css';

const Contact = () => {
  const contactInfo = [
    { 
      title: 'Call Us', 
      detail: '+91 12345 67890', 
      icon: <Phone size={24} />,
      subDetail: 'Available 24/7'
    },
    { 
      title: 'Email Us', 
      detail: 'info@mokshithlab.com', 
      icon: <Mail size={24} />,
      subDetail: 'Response within 24hrs'
    },
    { 
      title: 'Working Hours', 
      detail: 'Mon - Sun: 6:00 AM - 9:00 PM', 
      icon: <Clock size={24} />,
      subDetail: 'Open all days'
    }
  ];

  const features = [
    { title: 'NABL', sub: 'Certified Labs', icon: <ShieldCheck size={28} /> },
    { title: 'Accurate &', sub: 'Reliable Results', icon: <Shield size={28} /> },
    { title: 'Advanced', sub: 'Technology', icon: <Microscope size={28} /> },
    { title: 'Patient First', sub: 'Approach', icon: <Heart size={28} /> }
  ];

  return (
    <div className="contact-page-wrapper">
      {/* 1. Hero Section */}
      <section className="contact-hero">
        <div className="container contact-hero-grid">
          <div className="contact-hero-content">
            <div className="breadcrumb-premium">
              <Link to="/">Home</Link>
              <span className="separator">{'>'}</span>
              <span className="current">Contact Us</span>
            </div>
            <span className="badge-mini">CONTACT MOKSHITH LAB</span>
            <h1>Let's Connect <br />for <span>Better Health</span></h1>
            <p>We're here to answer your questions and provide the support you need.</p>
            
            <div className="contact-quick-pills">
              {contactInfo.map((item, i) => (
                <div key={i} className="contact-pill">
                  <div className="contact-pill-icon">{item.icon}</div>
                  <div className="contact-pill-text">
                    <strong>{item.title}</strong>
                    <span>{item.detail}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="contact-hero-visual">
            <div className="contact-img-mask">
              <img src={contactHeroImg} alt="Contact Lab" className="contact-main-img" />
              <div className="contact-floating-stat">
                <div className="stat-icon-white"><FlaskConical size={24} /></div>
                <h3>Trusted by</h3>
                <h2>5000+</h2>
                <p>Happy Customers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Form & Location Section */}
      <section className="contact-form-section">
        <div className="container form-location-grid">
          {/* Left: Form Card */}
          <div className="contact-form-card">
            <div className="form-header">
              <h2>Send Us a <span>Message</span></h2>
              <p>Fill out the form and our team will get back to you shortly.</p>
            </div>
            <form className="main-contact-form">
              <div className="form-row">
                <div className="input-group">
                  <span className="input-icon"><Users size={18} /></span>
                  <input type="text" placeholder="Your Name" />
                </div>
                <div className="input-group">
                  <span className="input-icon"><Phone size={18} /></span>
                  <input type="text" placeholder="Phone Number" />
                </div>
              </div>
              <div className="input-group">
                <span className="input-icon"><Mail size={18} /></span>
                <input type="email" placeholder="Email Address" />
              </div>
              <div className="input-group">
                <span className="input-icon"><Shield size={18} /></span>
                <input type="text" placeholder="Subject" />
              </div>
              <div className="input-group textarea-group">
                <span className="input-icon"><Activity size={18} /></span>
                <textarea placeholder="Your Message" rows="4"></textarea>
              </div>
              <button type="submit" className="btn-submit-contact">
                Send Message <Send size={18} />
              </button>
            </form>
          </div>

          {/* Right: Info Cards */}
          <div className="contact-info-cards">
            <div className="info-mini-card">
              <div className="mini-card-icon location-icon"><MapPin size={24} /></div>
              <div className="mini-card-text">
                <h4>Our Location</h4>
                <p>123, Health Street, Hyderabad, Telangana - 500001</p>
              </div>
              <div className="mini-card-decor-img">
                <img src={locationDecor} alt="Location" />
              </div>
            </div>
            
            <div className="info-mini-card">
              <div className="mini-card-icon email-icon"><Mail size={24} /></div>
              <div className="mini-card-text">
                <h4>Email Us</h4>
                <p>info@mokshithlab.com</p>
              </div>
              <div className="mini-card-decor-img">
                <img src={emailDecor} alt="Email" />
              </div>
            </div>

            <div className="info-mini-card">
              <div className="mini-card-icon clock-icon"><Clock size={24} /></div>
              <div className="mini-card-text">
                <h4>Working Hours</h4>
                <p>Mon - Sun: 6:00 AM - 9:00 PM</p>
              </div>
              <div className="mini-card-decor-img">
                <img src={clockDecor} alt="Clock" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-commitment-section">
        <div className="container">
          <div className="commitment-bar">
            <div className="commitment-header">
              <h2>We are committed to excellence in <span>diagnostics.</span></h2>
              <p>Accurate results, advanced technology and patient-first care – that's our promise.</p>
            </div>
            
            <div className="commitment-features">
              <div className="commitment-item">
                <div className="c-icon icon-orange"><ShieldCheck size={32} /></div>
                <div className="c-text">
                  <strong>NABL</strong>
                  <span>Certified Labs</span>
                </div>
              </div>

              <div className="commitment-item">
                <div className="c-icon icon-blue"><CheckCircle size={32} /></div>
                <div className="c-text">
                  <strong>Accurate &</strong>
                  <span>Reliable Results</span>
                </div>
              </div>

              <div className="commitment-item">
                <div className="c-icon icon-green"><Microscope size={32} /></div>
                <div className="c-text">
                  <strong>Advanced</strong>
                  <span>Technology</span>
                </div>
              </div>

              <div className="commitment-item">
                <div className="c-icon icon-purple"><Users size={32} /></div>
                <div className="c-text">
                  <strong>Patient First</strong>
                  <span>Approach</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Map Section */}
      <section className="visit-lab-section">
        <div className="container">
          <div className="visit-lab-banner">
            <div className="visit-content">
              <h2>Visit <span>Our Lab</span></h2>
              <p>We welcome you to visit our state-of-the-art laboratory for any queries or assistance.</p>
              <a 
                href="https://maps.app.goo.gl/4sUaZmVYqUa45inS7" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-white-outline"
              >
                Get Directions <ArrowRight size={20} />
              </a>
            </div>
            <div className="visit-visual">
              <div className="map-image-wrapper">
                <img src={hyderabadMap} alt="Hyderabad Map" className="static-map-img" />
                <div className="map-pin-pulse-center">
                  <MapPin size={60} color="#FF6600" fill="#FF6600" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Home Collection Strip */}
      <section className="contact-home-collection-section">
        <div className="home-collection-strip">
          <div className="scooter-visual">
            <img src={mokshithImg} alt="Mokshith Lab Service" />
          </div>
          <div className="collection-text">
            <h3>Can't <span>Visit Us?</span></h3>
            <p>No worries! We offer free home sample collection service at your convenience.</p>
          </div>
          <button className="btn btn-primary btn-orange-cta">
            Book a Home Collection <ArrowRight size={20} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default Contact;
