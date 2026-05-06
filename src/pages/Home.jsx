import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, Shield, Cpu, Home as HomeIcon, Zap, ArrowRight, 
  Star, Plus, Phone, Mail, MapPin, Check, ChevronDown, 
  Users, FlaskConical, ShieldCheck, Headphones, Clock, 
  Award, Microscope, UserCheck, Tag 
} from 'lucide-react';
import heroImg from '../assets/heroimg.jpg';
import labTest from '../assets/lab-test.png';
import faqRemove from '../assets/faq-remove.png';
import b1 from '../assets/b1.jpg';
import b2 from '../assets/b2.jpg';
import b3 from '../assets/b3.jpg';
import b5 from '../assets/b5.jpg';
import b6 from '../assets/b6.jpg';
import b7 from '../assets/b7.jpg';
import '../css/pages/Home.css';

const Home = () => {
  const [activeFaq, setActiveFaq] = React.useState(null);
  const [currentServiceSlide, setCurrentServiceSlide] = React.useState(0);
  const [currentTestimonialSlide, setCurrentTestimonialSlide] = React.useState(0);
  const [currentProcessSlide, setCurrentProcessSlide] = React.useState(0);
  
  const [windowWidth, setWindowWidth] = React.useState(window.innerWidth);

  const servicesCount = 6;
  const testimonialsCount = 6;
  const processStepsCount = 4;

  const getVisibleItems = () => {
    if (windowWidth <= 768) return { services: 1, testimonials: 1, process: 1 };
    if (windowWidth <= 1024) return { services: 2, testimonials: 2, process: 2 };
    return { services: 3, testimonials: 3, process: 4 };
  };

  const visible = getVisibleItems();

  React.useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    
    const sTimer = setInterval(() => {
      setCurrentServiceSlide((prev) => (prev + 1) % (servicesCount - visible.services + 1));
    }, 4000);
    const tTimer = setInterval(() => {
      setCurrentTestimonialSlide((prev) => (prev + 1) % (testimonialsCount - visible.testimonials + 1));
    }, 5000);
    const pTimer = setInterval(() => {
      setCurrentProcessSlide((prev) => (prev + 1) % (processStepsCount - visible.process + 1));
    }, 4500);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearInterval(sTimer);
      clearInterval(tTimer);
      clearInterval(pTimer);
    };
  }, [windowWidth, visible.services, visible.testimonials, visible.process]);

  const faqs = [
    { 
      q: 'How do I book a test?', 
      a: 'You can book a test by searching for it in the search bar, choosing from our popular services, or uploading your prescription. Our team will guide you through the process.' 
    },
    { 
      q: 'Is home collection available?', 
      a: 'Yes, we provide safe and hygienic home collection services. Our expert phlebotomists will visit your home at your preferred time to collect samples.' 
    },
    { 
      q: 'How will I get my reports?', 
      a: 'Once your results are ready, you will receive a notification. You can download your reports directly from our website or receive them via email/WhatsApp.' 
    },
    { 
      q: 'Are the tests NABL certified?', 
      a: 'Absolutely. All our tests are conducted in NABL accredited laboratories, ensuring the highest standards of accuracy and reliability for your health reports.' 
    }
  ];

  return (
    <div className="home-wrapper">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <h1>Accurate Reports, <br /><span>Better Health.</span></h1>
            <p>Mokshith Lab provides reliable and accurate diagnostic services with advanced technology and expert care.</p>

            <div className="hero-popular-grid">
              {[
                { name: 'CBC Test', price: '₹299', icon: <FlaskConical size={18} /> },
                { name: 'Lipid Profile', price: '₹599', icon: <Zap size={18} /> },
                { name: 'Thyroid', price: '₹399', icon: <Microscope size={18} /> },
                { name: 'Diabetes', price: '₹199', icon: <Tag size={18} /> }
              ].map((test, i) => (
                <div key={i} className="hero-test-card">
                  <div className="test-icon-mini">{test.icon}</div>
                  <div className="test-info-mini">
                    <span className="test-name">{test.name}</span>
                    <span className="test-price">{test.price}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="hero-actions">
              <button className="btn btn-primary">Book Appointment</button>
              <Link to="/explore-tests" className="btn-outline-premium">
                View More Tests
              </Link>
            </div>
          </div>

          <div className="hero-image-container">
            <img src={heroImg} alt="Mokshith Lab Hero" className="hero-main-img" />
            <div className="floating-offer">
              <span className="offer-badge-mini">Limited Time Offer</span>
              <h3>Get up to <br /><span className="offer-percent">20% OFF</span></h3>
              <p className="offer-subtext">on Health Packages</p>
              <button className="btn btn-primary btn-sm-full">View Packages</button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-strip">
        <div className="container stats-flex-container">
          {[
            { val: '5000+', label: 'Happy Customers', icon: <Users size={32} /> },
            { val: '100+', label: 'Tests & Packages', icon: <FlaskConical size={32} /> },
            { val: '98%', label: 'Accuracy Rate', icon: <ShieldCheck size={32} /> },
            { val: '24/7', label: 'Customer Support', icon: <Headphones size={32} /> },
            { val: '2hr*', label: 'Reports Delivery', icon: <Clock size={32} /> }
          ].map((stat, i) => (
            <div key={i} className="stat-card">
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-info">
                <h3>{stat.val}</h3>
                <p>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="stats-tc-text">*T&C Apply</p>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Popular Services</h2>
            <p className="header-subtext">Choose from over 500+ diagnostic tests and health packages</p>
          </div>
          <div className="services-carousel-window">
            <div 
              className="services-slider-track"
              style={{ transform: `translateX(-${currentServiceSlide * (100 / visible.services)}%)` }}
            >
              {[
                { title: 'Blood Tests', icon: <Zap size={24} color="#EF4444" />, color: '#FEE2E2', desc: 'Complete range of blood tests with accurate results.', action: 'Explore Tests' },
                { title: 'Health Packages', icon: <Shield size={24} color="#10B981" />, color: '#DCFCE7', desc: 'Comprehensive health packages for all age groups.', action: 'View Packages' },
                { title: 'Home Collection', icon: <HomeIcon size={24} color="#3B82F6" />, color: '#DBEAFE', desc: 'Sample collection from the comfort of your home.', action: 'Book Now' },
                { title: 'Upload Prescription', icon: <Mail size={24} color="#8B5CF6" />, color: '#F3E8FF', desc: 'Upload your prescription and get expert suggested tests.', action: 'Upload Now' },
                { title: 'Reports', icon: <Mail size={24} color="#F59E0B" />, color: '#FEF3C7', desc: 'View and download your test reports online.', action: 'View Reports' },
                { title: 'Track Sample', icon: <MapPin size={24} color="#06B6D4" />, color: '#E0F7FA', desc: 'Track your sample status in real-time.', action: 'Track Now' }
              ].map((service, i) => (
                <div key={i} className="service-premium-card">
                  <div className="icon-circle" style={{ background: service.color }}>{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <a href="#" className="service-link">
                    {service.action} <ArrowRight size={16} />
                  </a>
                </div>
              ))}
            </div>
          </div>
          
          <div className="carousel-dots-mobile">
            {[...Array(servicesCount - visible.services + 1)].map((_, i) => (
              <span 
                key={i} 
                className={`carousel-dot ${currentServiceSlide === i ? 'active' : ''}`}
                onClick={() => setCurrentServiceSlide(i)}
              ></span>
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="promo-banner-section">
        <div className="container">
          <div className="full-body-banner-premium">
            <div className="banner-left">
              <h2>Full Body Checkup Packages</h2>
              <p>Stay ahead with our comprehensive health packages designed for you.</p>
              <button className="btn btn-primary">Explore Packages</button>
            </div>
            
            <div className="banner-center">
              <img src={labTest} alt="Test Tubes" className="test-tubes-img" />
            </div>

            <div className="banner-badge-container">
              <div className="scalloped-badge">
                <span className="up-to">UP TO</span>
                <span className="percent">20%</span>
                <span className="off">OFF</span>
              </div>
            </div>

            <div className="banner-right">
              <div className="banner-feature">
                <Check size={18} color="var(--primary)" />
                <span>Advanced Tests</span>
              </div>
              <div className="banner-feature">
                <Check size={18} color="var(--primary)" />
                <span>Expert Consultation</span>
              </div>
              <div className="banner-feature">
                <Check size={18} color="var(--primary)" />
                <span>Affordable Pricing</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose Mokshith Lab?</h2>
            <div className="header-line"></div>
          </div>
          
          <div className="why-choose-grid">
            {[
              { title: 'NABL Certified', icon: <Award size={30} />, color: '#E0E7FF', iconColor: '#4338CA', desc: 'Accredited labs ensuring high quality and reliable results.' },
              { title: 'Advanced Technology', icon: <Microscope size={30} />, color: '#DCFCE7', iconColor: '#15803D', desc: 'State-of-the-art equipment for precise testing.' },
              { title: 'Expert Team', icon: <UserCheck size={30} />, color: '#FFEDD5', iconColor: '#C2410C', desc: 'Experienced professionals dedicated to your health.' },
              { title: 'Safe & Hygienic', icon: <ShieldCheck size={30} />, color: '#E0F2FE', iconColor: '#0369A1', desc: 'Maintaining highest standards of safety and hygiene.' },
              { title: 'Affordable Pricing', icon: <Tag size={30} />, color: '#F3E8FF', iconColor: '#7E22CE', desc: 'Quality tests at best prices.' }
            ].map((item, i) => (
              <div key={i} className="why-choose-card">
                <div className="why-icon-circle" style={{ background: item.color, color: item.iconColor }}>
                  {item.icon}
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section">
        <div className="container">
          <div className="section-header">
            <h2>How It Works</h2>
            <p className="header-subtext">Simple 4-step process to get your health insights</p>
          </div>
          
          <div className="process-flow-track-wrapper">
            <div 
              className="process-flow-track"
              style={{ transform: `translateX(-${currentProcessSlide * (100 / visible.process)}%)` }}
            >
            {[
              { step: '01', title: 'Choose Test', icon: '🔍', desc: 'Browse and select tests' },
              { step: '02', title: 'Sample Collection', icon: '🏠', desc: 'Expert phlebotomist visit' },
              { step: '03', title: 'Lab Processing', icon: '🧪', desc: 'NABL certified testing' },
              { step: '04', title: 'Get Reports', icon: '📊', desc: 'Fast digital delivery' }
            ].map((step, i) => (
              <div key={i} className="process-step-premium">
                <div className="step-visual-wrapper">
                  <div className="step-number-badge">{i + 1}</div>
                  <div className="step-circle-premium">
                    <span className="step-icon-large">{step.icon}</span>
                  </div>
                  {i < 3 && <div className="step-connector-dotted"></div>}
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
            </div>
          </div>

          <div className="carousel-dots-tablet">
            {[...Array(processStepsCount - visible.process + 1)].map((_, i) => (
              <span 
                key={i} 
                className={`carousel-dot ${currentProcessSlide === i ? 'active' : ''}`}
                onClick={() => setCurrentProcessSlide(i)}
              ></span>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2>What Our Customers Say</h2>
            <div className="header-line"></div>
          </div>
          <div className="testimonials-carousel-window">
            <div 
              className="testimonials-slider-track"
              style={{ transform: `translateX(-${currentTestimonialSlide * (100 / visible.testimonials)}%)` }}
            >
              {[
                { name: 'Ravi Sharma', loc: 'Hyderabad', text: 'Very reliable and fast service. Reports are always accurate.', img: 'https://i.pravatar.cc/150?u=ravi' },
                { name: 'Anjali Mehta', loc: 'Bangalore', text: 'Home collection is so convenient. Highly recommend Mokshith Lab.', img: 'https://i.pravatar.cc/150?u=anjali' },
                { name: 'Karthik Rao', loc: 'Chennai', text: 'User-friendly website and quick report delivery.', img: 'https://i.pravatar.cc/150?u=karthik' },
                { name: 'Siva Krishna', loc: 'Nellore', text: 'Professional staff and very clean laboratory. The report turnaround is impressive.', img: 'https://i.pravatar.cc/150?u=siva' },
                { name: 'Priya Reddy', loc: 'Vijayawada', text: 'Affordable prices and highly accurate diagnostics. Best lab in the city.', img: 'https://i.pravatar.cc/150?u=priya' },
                { name: 'Arjun Das', loc: 'Kolkata', text: 'The digital report system is very helpful. I can access my history anytime.', img: 'https://i.pravatar.cc/150?u=arjun' }
              ].map((t, i) => (
                <div key={i} className="testimonial-card">
                  <div className="testimonial-header">
                    <img src={t.img} alt={t.name} className="testimonial-avatar" />
                    <div className="stars">
                      {[...Array(5)].map((_, s) => <Star key={s} size={16} fill="var(--primary)" color="var(--primary)" />)}
                    </div>
                  </div>
                  <p className="testimonial-text">"{t.text}"</p>
                  <div className="testimonial-footer">
                    <h4>{t.name}</h4>
                    <p className="testimonial-loc">{t.loc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="carousel-dots">
            {[...Array(testimonialsCount - visible.testimonials + 1)].map((_, i) => (
              <span 
                key={i} 
                className={`carousel-dot ${currentTestimonialSlide === i ? 'active' : ''}`}
                onClick={() => setCurrentTestimonialSlide(i)}
              ></span>
            ))}
          </div>
        </div>
      </section>

      <section className="partners-section">
        <div className="container">
          <h4 className="partners-title">Trusted By Leading Institutions</h4>
          <div className="partners-container">
            {[
              { name: 'Apollo', logo: b1 },
              { name: 'MAX', logo: b2 },
              { name: 'Medanta', logo: b3 },
              { name: 'Manipal Hospitals', logo: b5 },
              { name: 'Fortis', logo: b6 },
              { name: 'CARE Hospitals', logo: b7 }
            ].map((p, i) => (
              <div key={i} className="partner-logo-wrapper">
                <img src={p.logo} alt={p.name} className="partner-logo-img" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ & Support Section */}
      <section className="container faq-support-section">
        <div className="faq-support-wrapper">
          {/* FAQ Column */}
          <div className="faq-column-premium">
            <h2 className="faq-title">Frequently Asked Questions</h2>
            <div className="faq-list-premium">
              {faqs.map((faq, i) => (
                <div key={i} className="faq-item-container">
                  <div 
                    className={`faq-item-premium ${activeFaq === i ? 'active' : ''}`}
                    onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown size={18} className={`faq-chevron ${activeFaq === i ? 'active' : ''}`} />
                  </div>
                  {activeFaq === i && (
                    <div className="faq-answer-premium">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Support Column */}
          <div className="support-column-premium">
            <div className="support-card-premium">
              <div className="support-content">
                <h2 className="support-title">Need Help?</h2>
                <p className="support-text">Our support team is here to assist you anytime.</p>
                <div className="support-contact-list">
                  <div className="support-contact-item">
                    <div className="contact-icon-circle"><Phone size={20} /></div>
                    <span>+91 12345 67890</span>
                  </div>
                  <div className="support-contact-item">
                    <div className="contact-icon-circle"><Mail size={20} /></div>
                    <span>support@mokshithlab.com</span>
                  </div>
                </div>
              </div>
              <div className="support-image-container">
                <img src={faqRemove} alt="Support Agent" className="support-agent-img" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
