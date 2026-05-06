import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Check, ArrowRight, ShieldCheck, Award, Zap, Users, 
  FlaskConical, Headphones, Clock, Target, Rocket, 
  Heart, Star, Activity, Microscope, Beaker 
} from 'lucide-react';
import aboutHeroImg from '../assets/about banner.jpg';
import priorityImg from '../assets/priority-bgremove.png';
import ctaBloodImg from '../assets/blood-removebg-preview.png';
import servicePathology from '../assets/service 2nd.jpg';
import '../css/pages/About.css';

const About = () => {
  const [currentValueSlide, setCurrentValueSlide] = React.useState(0);
  const valuesCount = 4;

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentValueSlide((prev) => (prev + 1) % valuesCount);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const milestones = [
    { year: '2018', title: 'The Beginning', desc: 'Mokshith Lab was founded with a vision to provide reliable diagnostic services.', icon: <Award size={24} /> },
    { year: '2019', title: 'Expanding Services', desc: 'Introduced advanced testing facilities and expanded our test menu.', icon: <Zap size={24} /> },
    { year: '2021', title: 'NABL Certification', desc: 'Achieved NABL accreditation, ensuring international quality standards.', icon: <ShieldCheck size={24} /> },
    { year: '2023', title: 'Growing Stronger', desc: 'Added home collection and digital reporting for a seamless patient experience.', icon: <Heart size={24} /> },
    { year: '2024', title: 'Future Ready', desc: 'Continuing to innovate and expand for a healthier tomorrow.', icon: <Rocket size={24} /> }
  ];

  const coreValues = [
    { title: 'Vision', desc: 'To be the most trusted healthcare diagnostics partner, ensuring a healthier nation.', icon: <Target size={28} /> },
    { title: 'Mission', desc: 'Deliver accurate, timely and affordable diagnostic services with compassion and care.', icon: <Rocket size={28} /> },
    { title: 'Values', desc: 'Integrity, Quality, Innovation and Patient First - these values drive everything we do.', icon: <Star size={28} /> },
    { title: 'Our Promise', desc: 'Reliable results, on time, every time - because your health matters the most.', icon: <Heart size={28} /> }
  ];

  return (
    <div className="about-page-wrapper">
      {/* 1. Hero Section */}
      <section className="about-hero">
        <div className="container about-hero-grid">
          <div className="about-hero-content">
            <div className="breadcrumb-premium">
              <Link to="/">Home</Link>
              <span className="separator">{'>'}</span>
              <span className="current">About Us</span>
            </div>
            <span className="badge-mini">ABOUT MOKSHITH LAB</span>
            <h1>Committed to <br /><span>Better Health</span></h1>
            <p>
              At Mokshith Lab, we believe accurate diagnostics are the first step towards a healthier life. 
              With advanced technology, NABL certified labs and a patient-first approach, we deliver trust you can rely on.
            </p>
            
            <div className="about-hero-features-horizontal">
              <div className="about-feat-pill">
                <div className="feat-pill-icon"><FlaskConical size={24} /></div>
                <div className="feat-pill-text">
                  <strong>NABL Certified</strong>
                  <span>Laboratory</span>
                </div>
              </div>
              <div className="about-feat-pill">
                <div className="feat-pill-icon"><Activity size={24} /></div>
                <div className="feat-pill-text">
                  <strong>Advanced</strong>
                  <span>Technology</span>
                </div>
              </div>
              <div className="about-feat-pill">
                <div className="feat-pill-icon"><ShieldCheck size={24} /></div>
                <div className="feat-pill-text">
                  <strong>Accurate Results</strong>
                  <span>You Can Trust</span>
                </div>
              </div>
            </div>
          </div>

          <div className="about-hero-visual">
            <div className="about-main-img-wrapper">
              <img src={aboutHeroImg} alt="Mokshith Lab" className="about-hero-img" />
              <div className="dots-pattern-about"></div>
              
              <div className="quality-card-floating">
                <div className="q-icon-circle"><ShieldCheck size={24} color="white" /></div>
                <h3>Quality. Accuracy. Trust.</h3>
                <p>We follow international standards and best practices to ensure precise and reliable results for every patient.</p>
                <div className="signature-text">Mokshith</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who We Are & 3. Stats Section Combined Wrapper */}
      <section className="who-we-are-main-wrapper">
        <div className="who-we-are-grid">
          <div className="who-we-are-content">
            <span className="badge-mini">WHO WE ARE</span>
            <h2>Empowering Health <br />Through Diagnostics</h2>
            <p>
              Mokshith Lab is a leading diagnostic center dedicated to providing high-quality, 
              affordable, and reliable lab testing services. Our state-of-the-art laboratories, 
              expert team, and commitment to excellence make us a trusted partner in your health journey.
            </p>
            <div className="who-we-are-bullets">
              <div className="bullet-item">
                <div className="bullet-item-icon"><Check size={12} /></div>
                <span>Wide range of tests and health packages</span>
              </div>
              <div className="bullet-item">
                <div className="bullet-item-icon"><Check size={12} /></div>
                <span>Fast and accurate reporting</span>
              </div>
              <div className="bullet-item">
                <div className="bullet-item-icon"><Check size={12} /></div>
                <span>Home sample collection</span>
              </div>
              <div className="bullet-item">
                <div className="bullet-item-icon"><Check size={12} /></div>
                <span>Secure and easy online access to reports</span>
              </div>
            </div>
          </div>

          <div className="core-values-unified-card">
            {coreValues.map((item, i) => (
              <div key={i} className="core-value-grid-item">
                <div className="v-icon-box-modern">{item.icon}</div>
                <div className="v-card-text">
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Stats Strip (Inside the same wrapper) */}
        <div className="about-stats-bar">
          {[
            { val: '5000+', label: 'Happy Customers', icon: <Users size={28} /> },
            { val: '100+', label: 'Tests & Packages', icon: <Microscope size={28} /> },
            { val: '98%', label: 'Accuracy Rate', icon: <ShieldCheck size={28} /> },
            { val: '24/7', label: 'Customer Support', icon: <Headphones size={28} /> },
            { val: '2hr*', label: 'Reports Delivery', icon: <Clock size={28} /> }
          ].map((stat, i) => (
            <div key={i} className="about-stat-item">
              <div className="about-stat-icon-box">{stat.icon}</div>
              <div className="about-stat-text">
                <h3>{stat.val}</h3>
                <p>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Our Journey Section */}
      <section className="our-journey">
        <div className="container">
          <div className="section-header-left">
            <span className="badge-mini">OUR JOURNEY</span>
            <h2>Milestones That Define Our Growth</h2>
            <p>From a small beginning to a trusted diagnostic partner - our journey is built on trust, quality and commitment.</p>
          </div>

          <div className="timeline-wrapper">
            <div className="timeline-line"></div>
            <div className="timeline-items">
              {milestones.map((item, i) => (
                <div key={i} className="timeline-item">
                  <div className="timeline-dot-wrapper">
                    <div className="timeline-icon-circle">{item.icon}</div>
                  </div>
                  <div className="timeline-content">
                    <span className="timeline-year">{item.year}</span>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA Banner */}
      <section className="about-cta-section">
        <div className="about-cta-banner">
          <div className="about-cta-image">
            <img src={ctaBloodImg} alt="Blood Test" />
          </div>
          <div className="about-cta-content">
            <h2>Your Health. Our Priority.</h2>
            <p>We are here to support you with accurate diagnostics, compassionate care and a commitment to excellence.</p>
            <button className="btn btn-primary cta-btn-orange">
              Book Your Test Now <ArrowRight size={20} />
            </button>
          </div>
          <div className="cta-dots-pattern"></div>
        </div>
      </section>
    </div>
  );
};

export default About;
