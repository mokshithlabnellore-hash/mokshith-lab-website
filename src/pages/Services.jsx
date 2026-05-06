import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, Filter, ShoppingCart, Info, Clock, Home as HomeIcon, 
  Star, Check, ArrowRight, FlaskConical, Microscope, ShieldCheck, 
  Users, Headphones, ChevronDown, Award, Zap, Shield, Activity 
} from 'lucide-react';
import serviceBanner from '../assets/service banner.jpg';
import servicePathology from '../assets/service 2nd.jpg';
import priorityImg from '../assets/priority-bgremove.png';
import '../css/pages/Services.css';

const Services = () => {
  const [activeCategory, setActiveCategory] = useState('Pathology');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFilter, setOpenFilter] = useState(null);
  const [currentServiceSlide, setCurrentServiceSlide] = useState(0);
  const [currentTestimonialSlide, setCurrentTestimonialSlide] = useState(0);
  const servicesCount = 8;
  const testimonialsCount = 3;

  React.useEffect(() => {
    const sTimer = setInterval(() => {
      setCurrentServiceSlide((prev) => (prev + 1) % servicesCount);
    }, 2000);
    const tTimer = setInterval(() => {
      setCurrentTestimonialSlide((prev) => (prev + 1) % testimonialsCount);
    }, 2000);
    return () => {
      clearInterval(sTimer);
      clearInterval(tTimer);
    };
  }, []);

  const toggleFilter = (filter) => {
    setOpenFilter(openFilter === filter ? null : filter);
  };

  const filterOptions = {
    'Test Type': ['Pathology', 'Radiology', 'Cardiac', 'Health Packages', 'Specialized'],
    'Price Range': ['Under ₹500', '₹500 - ₹1000', '₹1000 - ₹2000', 'Above ₹2000'],
    'Popular Tests': ['Complete Blood Count', 'Thyroid Profile', 'Diabetes Profile', 'Lipid Profile', 'Vitamin D']
  };

  const serviceCategories = [
    { name: 'Pathology Tests', icon: <FlaskConical size={18} /> },
    { name: 'Radiology', icon: <Microscope size={18} /> },
    { name: 'Cardiac Tests', icon: <Award size={18} /> },
    { name: 'Health Checkups', icon: <ShieldCheck size={18} /> },
    { name: 'Specialized Tests', icon: <Info size={18} /> }
  ];

  return (
    <div className="services-page-container">
      {/* 1. Services Hero Section */}
      <section 
        className="services-hero" 
        style={{ 
          backgroundImage: `linear-gradient(to right, rgba(255,255,255,1) 30%, rgba(255,255,255,0) 100%), url(${serviceBanner})`
        }}
      >
        <div className="container services-hero-grid">
          <div className="services-hero-content">
            <div className="breadcrumb-premium">
              <Link to="/">Home</Link>
              <span className="separator">{'>'}</span>
              <span className="current">Services</span>
            </div>
            <span className="badge-mini">OUR SERVICES</span>
            <h1>Advanced Diagnostic <br />Services for <span>Your Health</span></h1>
            <p>Accurate testing, advanced technology and expert care — all under one roof.</p>
            <button className="btn btn-primary">Explore All Tests <ArrowRight size={18} /></button>
            
            <div className="hero-mini-stats">
              <div className="mini-stat">
                <div className="mini-stat-icon" style={{ background: '#FFF5ED' }}><Award size={18} color="#FF6600" /></div>
                <span>Accurate Reports</span>
              </div>
              <div className="mini-stat">
                <div className="mini-stat-icon" style={{ background: '#EFF6FF' }}><ShieldCheck size={18} color="#3B82F6" /></div>
                <span>NABL Certified</span>
              </div>
              <div className="mini-stat">
                <div className="mini-stat-icon" style={{ background: '#F0FDF4' }}><HomeIcon size={18} color="#22C55E" /></div>
                <span>Home Collection</span>
              </div>
              <div className="mini-stat">
                <div className="mini-stat-icon" style={{ background: '#F5F3FF' }}><Clock size={18} color="#8B5CF6" /></div>
                <span>Fast Turnaround</span>
              </div>
            </div>
          </div>
          
          <div className="services-hero-visual">
            <div className="doctor-image-wrapper">
              <img src="https://img.freepik.com/free-photo/female-scientist-working-modern-lab_23-2148882431.jpg" alt="Diagnostic Lab" className="services-main-doctor" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Service Categories Tabs */}
      <section className="category-selection-section">
        <div className="container">
          <h2 className="section-title-center">Service Categories</h2>
          <div className="category-flex-tabs">
            {serviceCategories.map((cat, i) => (
              <button 
                key={i} 
                className={`cat-flex-tab ${activeCategory === cat.name ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.name)}
              >
                {cat.icon}
                <span>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Highlighted Category Display (Pathology) */}
      <section className="container highlighted-category-section">
        <div className="pathology-highlight-card">
          <div className="highlight-image">
            <img src={servicePathology} alt="Pathology" />
          </div>
          <div className="highlight-content">
            <h2>Pathology Tests</h2>
            <p>Comprehensive blood and lab tests for accurate diagnosis, screening and monitoring of various health conditions.</p>
            <div className="test-bullet-grid">
              {[
                'Complete Blood Count (CBC)', 'Liver Function Test (LFT)', 'Kidney Function Test (KFT)', 
                'Thyroid Profile', 'Diabetes Profile', 'Lipid Profile', 
                'Iron Deficiency Profile', 'Vitamin D Test', 'Urine Routine Test'
              ].map((item, i) => (
                <div key={i} className="bullet-item">
                  <Check size={16} color="#FF6600" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <button className="btn btn-primary btn-fit">View All Pathology Tests <ArrowRight size={16} /></button>
          </div>
        </div>
      </section>

      {/* 4. Our Services Grid (8 Cards) */}
      <section className="our-services-grid-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Services</h2>
            <div className="header-line"></div>
          </div>
          <div className="services-grid-premium">
            {[
              { title: 'Blood Tests', icon: <FlaskConical size={24} color="#EF4444" />, color: '#FEE2E2', desc: 'Comprehensive range of blood tests with accurate results.', action: 'Explore Tests' },
              { title: 'Health Packages', icon: <Shield size={24} color="#10B981" />, color: '#DCFCE7', desc: 'Customized health packages for all age groups.', action: 'View Packages' },
              { title: 'Home Collection', icon: <HomeIcon size={24} color="#3B82F6" />, color: '#DBEAFE', desc: 'Sample collection from the comfort of your home.', action: 'Book Now' },
              { title: 'Upload Prescription', icon: <Info size={24} color="#8B5CF6" />, color: '#F3E8FF', desc: 'Upload your prescription and get expert suggested tests.', action: 'Upload Now' },
              { title: 'Reports', icon: <Clock size={24} color="#F59E0B" />, color: '#FEF3C7', desc: 'View and download your test reports online.', action: 'View Reports' },
              { title: 'Track Sample', icon: <Search size={24} color="#06B6D4" />, color: '#E0F7FA', desc: 'Track your sample status in real-time.', action: 'Track Now' },
              { title: 'Doctor Consultation', icon: <Users size={24} color="#059669" />, color: '#D1FAE5', desc: 'Connect with our experts for your test reports.', action: 'Consult Now' },
              { title: 'Customer Support', icon: <Headphones size={24} color="#7C3AED" />, color: '#EDE9FE', desc: '24/7 support for all your queries.', action: 'Contact Us' }
            ].map((service, i) => (
              <div key={i} className="service-premium-card-horizontal">
                <div className="icon-circle-large" style={{ background: service.color }}>{service.icon}</div>
                <div className="card-content-right">
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <a href="#" className="service-card-link">
                    {service.action} <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Highlight Features Strip */}
      <section className="highlight-features-strip">
        <div className="container strip-flex">
          <div className="strip-item">
            <div className="strip-icon-circle"><HomeIcon size={24} /></div>
            <div>
              <h4>Home Collection</h4>
              <p>We collect samples from home</p>
            </div>
          </div>
          <div className="strip-item">
            <div className="strip-icon-circle"><Clock size={24} /></div>
            <div>
              <h4>Fast Reports</h4>
              <p>Reports within 2 hours*</p>
            </div>
          </div>
          <div className="strip-item">
            <div className="strip-icon-circle"><Award size={24} /></div>
            <div>
              <h4>Certified Labs</h4>
              <p>NABL certified for accuracy</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. How It Works */}
      <section className="how-it-works-section">
        <div className="container">
          <div className="section-header">
            <h2>How It Works</h2>
            <p className="header-subtext">Simple 4-step process to get your health insights</p>
          </div>
          <div className="process-flow-track">
            {[
              { step: '01', title: 'Choose Test', icon: '🔍', desc: 'Browse and select tests' },
              { step: '02', title: 'Upload Prescription', icon: '📄', desc: 'Upload your prescription' },
              { step: '03', title: 'Sample Collection', icon: '🏠', desc: 'Expert phlebotomist visit' },
              { step: '04', title: 'Get Reports', icon: '📊', desc: 'Fast digital delivery' }
            ].map((step, i) => (
              <div key={i} className="process-step-premium">
                <div className="step-visual-wrapper">
                  <div className="step-number-badge">{i + 1}</div>
                  <div className="step-circle-premium">
                    <span className="step-icon-emoji">{step.icon}</span>
                  </div>
                  {i < 3 && <div className="step-connector-dotted"></div>}
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Search & Popular Tests Section */}
      <section className="search-tests-section">
        <div className="container search-tests-layout">
          {/* Sidebar Filters */}
          <div className="tests-sidebar">
            <div className="filter-card">
              <h3>Search & Find Tests</h3>
              <div className="sidebar-search">
                <input type="text" placeholder="Search tests..." />
                <Search size={18} color="#94A3B8" />
              </div>
              
              <div className="filter-group">
                <div className="filter-header">Filters <span onClick={() => setOpenFilter(null)}>Clear All</span></div>
                
                {Object.keys(filterOptions).map((filterName) => (
                  <div key={filterName} className="filter-item-wrapper">
                    <div 
                      className={`filter-dropdown-item ${openFilter === filterName ? 'active' : ''}`}
                      onClick={() => toggleFilter(filterName)}
                    >
                      {filterName} <ChevronDown size={14} className={`filter-chevron ${openFilter === filterName ? 'active' : ''}`} />
                    </div>
                    {openFilter === filterName && (
                      <div className="filter-dropdown-content">
                        {filterOptions[filterName].map((option, idx) => (
                          <div key={idx} className="filter-option">
                            <input type="checkbox" id={`${filterName}-${idx}`} />
                            <label htmlFor={`${filterName}-${idx}`}>{option}</label>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                
                <button className="btn-apply-filters">
                  Apply Filters
                </button>
              </div>
            </div>
          </div>

          {/* Popular Tests Grid */}
          <div className="popular-tests-main">
            <div className="main-header-flex">
              <h2>Popular Tests</h2>
              <a href="#" className="view-all-link">View All Tests <ArrowRight size={16} /></a>
            </div>
            
            <div className="popular-tests-grid">
              {[
                { 
                  name: 'Complete Blood Count', 
                  sub: '(CBC)', 
                  price: '₹399', 
                  tag: 'Most Popular', 
                  icon: <FlaskConical size={28} />, 
                  color: '#FF4D4D',
                  bgColor: '#FFF0F0'
                },
                { 
                  name: 'Thyroid Profile', 
                  sub: '(T3, T4, TSH)', 
                  price: '₹599', 
                  tag: 'Popular', 
                  icon: <Zap size={28} />, 
                  color: '#3B82F6',
                  bgColor: '#EFF6FF'
                },
                { 
                  name: 'Lipid Profile', 
                  sub: '', 
                  price: '₹699', 
                  tag: 'Trending', 
                  icon: <Activity size={28} />, 
                  color: '#F97316',
                  bgColor: '#FFF7ED'
                },
                { 
                  name: 'Vitamin D Test', 
                  sub: '', 
                  price: '₹799', 
                  tag: 'Essential', 
                  icon: <Users size={28} />, 
                  color: '#FF6600',
                  bgColor: '#FFF5ED'
                },
                { 
                  name: 'Diabetes Profile', 
                  sub: '', 
                  price: '₹499', 
                  tag: 'Popular', 
                  icon: <Shield size={28} />, 
                  color: '#EF4444',
                  bgColor: '#FEF2F2'
                }
              ].map((test, i) => (
                <div key={i} className="popular-test-card">
                  <div className="test-icon-wrapper" style={{ backgroundColor: test.bgColor }}>
                    <div className="test-icon-inner" style={{ color: test.color }}>
                      {test.icon}
                    </div>
                  </div>
                  <div className="test-card-info">
                    <h4>{test.name}</h4>
                    {test.sub && <p className="test-sub">{test.sub}</p>}
                  </div>
                  <div className="test-price">
                    <span>{test.price}</span>
                  </div>
                  <div className="test-tag-badge">
                    {test.tag}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Stats Strip (Dark Blue) */}
      <section className="stats-strip-dark">
        <div className="container stats-flex-container">
          {[
            { val: '5000+', label: 'Happy Customers', icon: <Users size={32} color="#FF6600" /> },
            { val: '100+', label: 'Tests & Packages', icon: <FlaskConical size={32} color="#FF6600" /> },
            { val: '98%', label: 'Accuracy Rate', icon: <ShieldCheck size={32} color="#FF6600" /> },
            { val: '24/7', label: 'Customer Support', icon: <Headphones size={32} color="#FF6600" /> },
            { val: '2hr*', label: 'Reports Delivery', icon: <Clock size={32} color="#FF6600" /> }
          ].map((stat, i) => (
            <div key={i} className="stat-card">
              <div className="stat-icon-wrapper">
                {stat.icon}
              </div>
              <div className="stat-info">
                <h3>{stat.val}</h3>
                <p>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Testimonials */}
      <section className="testimonials-section-light">
        <div className="container">
          <div className="section-header">
            <h2>What Our Customers Say</h2>
            <div className="header-line"></div>
          </div>
          <div className="testimonials-carousel-window">
            <div 
              className="testimonials-slider-track"
              style={{ transform: `translateX(calc(${currentTestimonialSlide} * -33.333%))` }}
            >
              {[
                { name: 'Ravi Sharma', loc: 'Hyderabad', text: 'Very reliable and fast service. Reports are always accurate.', img: 'https://i.pravatar.cc/150?u=ravi' },
                { name: 'Anjali Mehta', loc: 'Bangalore', text: 'Home collection is so convenient. Highly recommend Mokshith Lab.', img: 'https://i.pravatar.cc/150?u=anjali' },
                { name: 'Karthik Rao', loc: 'Chennai', text: 'User-friendly website and quick report delivery.', img: 'https://i.pravatar.cc/150?u=karthik' }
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
                    <h4 className="testimonial-name">{t.name}</h4>
                    <p className="testimonial-loc">{t.loc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="carousel-dots-mobile">
            {[...Array(testimonialsCount)].map((_, i) => (
              <span 
                key={i} 
                className={`carousel-dot ${currentTestimonialSlide === i ? 'active' : ''}`}
                onClick={() => setCurrentTestimonialSlide(i)}
              ></span>
            ))}
          </div>
        </div>
      </section>

      <section className="container cta-priority-section">
        <div className="cta-banner-priority">
           <div className="cta-left">
              <img src={priorityImg} alt="Health Priority" className="cta-priority-img" />
              <div className="cta-text">
                <h2>Your Health is Our Priority</h2>
                <p>Book your test today and take the first step towards a healthier you.</p>
              </div>
           </div>
           <button className="btn btn-primary cta-btn-large">Book Your Test Now <ArrowRight size={20} /></button>
        </div>
      </section>
    </div>
  );
};

export default Services;
