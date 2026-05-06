import React, { useState } from 'react';
import { 
  User, FileText, Calendar, Settings, LogOut, 
  Bell, ShieldCheck, ChevronRight, Mail, Phone, 
  MapPin, Clock, Download, ExternalLink, Activity
} from 'lucide-react';
import { Link } from 'react-router-dom';
import '../css/pages/Profile.css';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('reports');

  const userData = {
    name: 'Mokshith Kumar',
    email: 'mokshith.kumar@example.com',
    phone: '+91 98765 43210',
    memberSince: 'March 2024',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200'
  };

  const reports = [
    { id: 'REP001', test: 'Complete Blood Count (CBC)', date: 'Oct 15, 2024', status: 'Available', type: 'Pathology' },
    { id: 'REP002', test: 'Thyroid Profile (T3, T4, TSH)', date: 'Oct 12, 2024', status: 'Available', type: 'Pathology' },
    { id: 'REP003', test: 'Diabetes Profile', date: 'Oct 05, 2024', status: 'Available', type: 'Health Package' },
    { id: 'REP004', test: 'Vitamin D (25-OH)', date: 'Sep 28, 2024', status: 'Available', type: 'Specialized' }
  ];

  const bookings = [
    { id: 'BK001', test: 'Full Body Checkup', date: 'Oct 25, 2024', time: '08:30 AM', status: 'Confirmed', type: 'Home Collection' },
    { id: 'BK002', test: 'Lipid Profile', date: 'Oct 30, 2024', time: '09:00 AM', status: 'Pending', type: 'Lab Visit' }
  ];

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <Activity size={20} /> },
    { id: 'reports', label: 'My Reports', icon: <FileText size={20} /> },
    { id: 'bookings', label: 'My Bookings', icon: <Calendar size={20} /> },
    { id: 'settings', label: 'Account Settings', icon: <Settings size={20} /> }
  ];

  return (
    <div className="profile-page-wrapper">
      <div className="container profile-grid">
        {/* Sidebar */}
        <aside className="profile-sidebar">
          <div className="profile-user-card">
            <div className="avatar-wrapper-premium">
              <img src={userData.avatar} alt={userData.name} />
              <div className="status-indicator-online"></div>
            </div>
            <h3>{userData.name}</h3>
            <p>Member since {userData.memberSince}</p>
          </div>

          <nav className="profile-nav">
            {sidebarItems.map(item => (
              <button 
                key={item.id} 
                className={`profile-nav-btn ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                {item.icon}
                <span>{item.label}</span>
                {activeTab === item.id && <ChevronRight size={16} className="active-arrow" />}
              </button>
            ))}
            <div className="nav-divider"></div>
            <Link to="/login" className="profile-nav-btn logout-btn">
              <LogOut size={20} />
              <span>Logout</span>
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="profile-content">
          <header className="content-header-premium">
            <div className="header-title-box">
              <h2>{sidebarItems.find(i => i.id === activeTab)?.label}</h2>
              <p>Manage your {activeTab} and preferences.</p>
            </div>
            <div className="header-actions">
              <button className="icon-btn-ghost"><Bell size={20} /></button>
              <button className="btn btn-primary-small">Book New Test</button>
            </div>
          </header>

          {activeTab === 'reports' && (
            <div className="reports-tab-view animate-fade-in">
              <div className="tab-stats-strip">
                <div className="t-stat-item">
                  <strong>12</strong>
                  <span>Total Reports</span>
                </div>
                <div className="t-stat-item">
                  <strong>4</strong>
                  <span>Latest Reports</span>
                </div>
                <div className="t-stat-item highlight">
                  <ShieldCheck size={18} />
                  <span>98% Accuracy Certified</span>
                </div>
              </div>

              <div className="reports-table-card">
                <table className="premium-table">
                  <thead>
                    <tr>
                      <th>Test Name</th>
                      <th>Date</th>
                      <th>Category</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reports.map((report, i) => (
                      <tr key={i}>
                        <td>
                          <div className="test-name-cell">
                            <FileText size={16} className="cell-icon" />
                            <span>{report.test}</span>
                          </div>
                        </td>
                        <td>{report.date}</td>
                        <td><span className="type-badge">{report.type}</span></td>
                        <td><span className="status-badge available">{report.status}</span></td>
                        <td>
                          <button className="download-btn-table">
                            <Download size={16} /> <span>Download</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className="bookings-tab-view animate-fade-in">
              <div className="bookings-grid-layout">
                {bookings.map((booking, i) => (
                  <div key={i} className="booking-card-premium">
                    <div className="b-card-header">
                      <span className={`b-status-pill ${booking.status.toLowerCase()}`}>{booking.status}</span>
                      <span className="b-id">#{booking.id}</span>
                    </div>
                    <h4>{booking.test}</h4>
                    <div className="b-details-grid">
                      <div className="b-detail-item">
                        <Calendar size={16} />
                        <span>{booking.date}</span>
                      </div>
                      <div className="b-detail-item">
                        <Clock size={16} />
                        <span>{booking.time}</span>
                      </div>
                      <div className="b-detail-item">
                        <MapPin size={16} />
                        <span>{booking.type}</span>
                      </div>
                    </div>
                    <div className="b-card-footer">
                      <button className="btn-ghost-small">View Details</button>
                      <button className="btn-orange-small">Track Sample</button>
                    </div>
                  </div>
                ))}
                <div className="add-booking-placeholder">
                  <div className="placeholder-icon">+</div>
                  <p>Schedule a new test</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="settings-tab-view animate-fade-in">
              <div className="settings-section-card">
                <h3>Personal Information</h3>
                <div className="settings-form-grid">
                  <div className="s-input-group">
                    <label>Full Name</label>
                    <div className="s-input-wrapper">
                      <User size={18} />
                      <input type="text" defaultValue={userData.name} />
                    </div>
                  </div>
                  <div className="s-input-group">
                    <label>Email Address</label>
                    <div className="s-input-wrapper">
                      <Mail size={18} />
                      <input type="email" defaultValue={userData.email} />
                    </div>
                  </div>
                  <div className="s-input-group">
                    <label>Phone Number</label>
                    <div className="s-input-wrapper">
                      <Phone size={18} />
                      <input type="text" defaultValue={userData.phone} />
                    </div>
                  </div>
                  <div className="s-input-group">
                    <label>Member ID</label>
                    <div className="s-input-wrapper disabled">
                      <ShieldCheck size={18} />
                      <input type="text" value="ML-9920-X8" disabled />
                    </div>
                  </div>
                </div>
                <button className="btn btn-primary btn-save-settings">Save Changes</button>
              </div>
            </div>
          )}

          {activeTab === 'dashboard' && (
            <div className="dashboard-tab-view animate-fade-in">
               <div className="dash-welcome-banner">
                  <div className="dash-text">
                    <h3>Hello, {userData.name}!</h3>
                    <p>You have <strong>2 pending bookings</strong> and <strong>1 new report</strong> ready to view.</p>
                    <button className="btn btn-white-small">Check Reports <ChevronRight size={16} /></button>
                  </div>
                  <div className="dash-visual">
                    <Activity size={80} color="rgba(255,255,255,0.2)" />
                  </div>
               </div>

               <div className="dash-metrics-grid">
                  <div className="metric-card">
                    <div className="m-icon icon-blue"><FileText size={24} /></div>
                    <div className="m-info">
                      <strong>12</strong>
                      <span>Total Reports</span>
                    </div>
                  </div>
                  <div className="metric-card">
                    <div className="m-icon icon-orange"><Calendar size={24} /></div>
                    <div className="m-info">
                      <strong>08</strong>
                      <span>Total Bookings</span>
                    </div>
                  </div>
                  <div className="metric-card">
                    <div className="m-icon icon-green"><Activity size={24} /></div>
                    <div className="m-info">
                      <strong>98%</strong>
                      <span>Health Score</span>
                    </div>
                  </div>
               </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Profile;
