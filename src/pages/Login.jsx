import React from 'react';
import { 
  Phone, Smartphone, ArrowRight, Chrome, Apple, 
  ShieldCheck, FlaskConical, Clock, Users 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.jpeg';
import microscopeImg from '../assets/heroimg.jpg'; // Using heroimg as a base for the lab look
import '../css/pages/Login.css';

const Login = () => {
  const [mobileNumber, setMobileNumber] = React.useState('');
  const [otp, setOtp] = React.useState('');
  const [otpGenerated, setOtpGenerated] = React.useState(false);

  const handleFormAction = (e) => {
    e.preventDefault();
    if (!otpGenerated) {
      if (mobileNumber.length >= 10) {
        setOtpGenerated(true);
      }
    } else {
      // Logic for login after OTP
      console.log('Logging in with:', mobileNumber, otp);
    }
  };

  return (
    <div className="login-page-wrapper">
      <div className="login-left-panel">
        <div className="login-panel-content">
          <div className="login-logo-section">
            <img src={logo} alt="Mokshith Lab" className="login-brand-logo" />
            <div className="login-brand-name">
              <span>MOKSHITH</span>
              <small>— LAB —</small>
            </div>
          </div>

          <div className="login-hero-text">
            <div className="trusted-badge-login">
              <ShieldCheck size={16} fill="var(--primary)" color="white" />
              <span>Trusted by Thousands</span>
            </div>
            <h1>Accurate Reports.<br /><span className="text-orange">Better Health.</span></h1>
            <p>Advanced diagnostics. Expert care.<br />Reliable results you can trust.</p>
          </div>

          <div className="login-stats-grid">
            <div className="login-stat-pill">
              <div className="pill-icon-orange"><ShieldCheck size={20} /></div>
              <div className="pill-text">
                <strong>NABL</strong>
                <small>Certified</small>
              </div>
            </div>
            <div className="login-stat-pill">
              <div className="pill-icon-orange"><FlaskConical size={20} /></div>
              <div className="pill-text">
                <strong>Advanced</strong>
                <small>Technology</small>
              </div>
            </div>
            <div className="login-stat-pill">
              <div className="pill-icon-orange"><Clock size={20} /></div>
              <div className="pill-text">
                <strong>Fast</strong>
                <small>Turnaround</small>
              </div>
            </div>
            <div className="login-stat-pill">
              <div className="pill-icon-orange"><Users size={20} /></div>
              <div className="pill-text">
                <strong>5000+</strong>
                <small>Happy Customers</small>
              </div>
            </div>
          </div>
        </div>
        <div className="login-left-overlay"></div>
      </div>

      <div className="login-right-panel">
        <div className="login-form-container">
          <div className="login-form-header">
            <span className="welcome-text">Welcome Back</span>
            <h2>Login</h2>
            <div className="orange-line"></div>
          </div>

          <form className="login-main-form" onSubmit={handleFormAction}>
            <div className="input-group-premium">
              <Phone className="input-icon" size={20} />
              <input 
                type="tel" 
                placeholder="Enter your mobile number" 
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                required 
              />
            </div>

            {otpGenerated && (
              <div className="input-group-premium fade-in-animation">
                <Smartphone className="input-icon" size={20} />
                <input 
                  type="text" 
                  placeholder="Enter OTP" 
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  required 
                />
              </div>
            )}

            <div className="form-options">
              <label className="remember-me">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              {!otpGenerated && <a href="#" className="forgot-password">Need help?</a>}
            </div>

            <button type="submit" className="login-submit-btn">
              {otpGenerated ? 'Login' : 'Generate OTP'} <ArrowRight size={20} />
            </button>
          </form>

          <div className="divider-text">
            <span>or continue with</span>
          </div>

          <div className="social-login-grid">
            <button className="social-btn">
              <Chrome size={20} />
              <span>Google</span>
            </button>
            <button className="social-btn">
              <Apple size={20} />
              <span>Apple</span>
            </button>
          </div>

          <div className="signup-redirect">
            Don't have an account? <Link to="/register">Sign up</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
