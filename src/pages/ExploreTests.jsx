import React, { useState } from 'react';
import { Search, Filter, FlaskConical, X, Clock, ShieldCheck, Check } from 'lucide-react';
import '../css/pages/ExploreTests.css';

const ExploreTests = () => {
  const [selectedTest, setSelectedTest] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const allTests = [
    {
      id: 1,
      name: 'Complete Blood Count (CBC)',
      shortDesc: 'Measures different components of your blood.',
      price: '₹299',
      category: 'Blood Test',
      duration: '12-24 Hours',
      requirements: 'No special requirements',
      fullDetails: 'A Complete Blood Count (CBC) is a common blood test that evaluates your overall health and detects a wide range of disorders, including anemia, infection, and leukemia. It measures several components and features of your blood, including Red blood cells (RBC), White blood cells (WBC), Hemoglobin, Hematocrit, and Platelets.'
    },
    {
      id: 2,
      name: 'Lipid Profile',
      shortDesc: 'Checks cholesterol and triglyceride levels.',
      price: '₹599',
      category: 'Heart Health',
      duration: '24 Hours',
      requirements: '8-12 hours fasting required',
      fullDetails: 'A lipid profile is a panel of blood tests used to find abnormalities in lipids, such as cholesterol and triglycerides. The results of this test can identify certain genetic diseases and can determine approximate risks for cardiovascular disease, certain forms of pancreatitis, and other diseases.'
    },
    {
      id: 3,
      name: 'Thyroid Profile (T3, T4, TSH)',
      shortDesc: 'Evaluates how well your thyroid is working.',
      price: '₹399',
      category: 'Hormonal',
      duration: '12-24 Hours',
      requirements: 'No fasting required',
      fullDetails: 'Thyroid function tests are a series of blood tests used to measure how well your thyroid gland is working. Available tests include the T3, T4, and TSH. The thyroid gland is a small gland in the front of your neck that produces hormones that regulate the body\'s metabolic rate.'
    },
    {
      id: 4,
      name: 'HbA1c (Diabetes Test)',
      shortDesc: 'Average blood sugar levels over 3 months.',
      price: '₹499',
      category: 'Diabetes',
      duration: '24 Hours',
      requirements: 'No fasting required',
      fullDetails: 'The HbA1c test measures your average blood sugar levels over the past three months. It is one of the commonly used tests to diagnose prediabetes and diabetes, and is also the main test to help you and your health care team manage your diabetes.'
    },
    {
      id: 5,
      name: 'Liver Function Test (LFT)',
      shortDesc: 'Checks for inflammation or damage to liver.',
      price: '₹699',
      category: 'Organ Profile',
      duration: '24 Hours',
      requirements: 'Overnight fasting recommended',
      fullDetails: 'Liver function tests are blood tests used to help diagnose and monitor liver disease or damage. The tests measure the levels of certain enzymes and proteins in your blood. Some of these tests measure how well the liver is performing its normal functions of producing protein and clearing bilirubin, a blood waste product.'
    },
    {
      id: 6,
      name: 'Kidney Function Test (KFT)',
      shortDesc: 'Assesses how well your kidneys are filtering.',
      price: '₹799',
      category: 'Organ Profile',
      duration: '24 Hours',
      requirements: 'Fasting not mandatory but preferred',
      fullDetails: 'Kidney function tests are simple blood and urine tests that can identify problems with your kidneys. Your kidneys filter waste and excess fluid from your blood so they can be excreted from your body in your urine. They also perform other important tasks like regulating your blood pressure.'
    },
    {
      id: 7,
      name: 'Vitamin D (25-OH)',
      shortDesc: 'Checks for vitamin D deficiency.',
      price: '₹999',
      category: 'Vitamins',
      duration: '2-3 Days',
      requirements: 'No special requirements',
      fullDetails: 'A vitamin D test measures the amount of vitamin D in your blood. Vitamin D is essential for healthy bones and teeth. It also helps keep your muscles and immune system healthy. Low levels of vitamin D can lead to bone disorders and other health problems.'
    },
    {
      id: 8,
      name: 'Vitamin B12',
      shortDesc: 'Measures B12 levels in the blood.',
      price: '₹899',
      category: 'Vitamins',
      duration: '24-48 Hours',
      requirements: 'Fasting recommended',
      fullDetails: 'A vitamin B12 test measures the amount of vitamin B12 in your blood. Your body needs this vitamin to make blood cells and maintain a healthy nervous system. Low levels of B12 can cause anemia, nerve damage, and other symptoms like fatigue and memory problems.'
    }
  ];

  const filteredTests = allTests.filter(test => 
    test.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    test.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="explore-tests-page">
      <div className="tests-hero">
        <div className="container">
          <h1>Explore Our <span>Diagnostic Tests</span></h1>
          <p>Find the right test for your health needs from our wide range of NABL accredited laboratory services.</p>
          
          <div className="tests-search-wrapper">
            <div className="search-box">
              <Search size={20} color="#94A3B8" />
              <input 
                type="text" 
                placeholder="Search for tests (e.g. CBC, Diabetes, Thyroid)" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="btn-filter">
              <Filter size={18} /> Filters
            </button>
          </div>
        </div>
      </div>

      <div className="tests-list-section">
        <div className="container">
          <div className="tests-grid">
            {filteredTests.map((test) => (
              <div key={test.id} className="test-card-premium">
                <div className="test-card-header">
                  <div className="test-icon-box">
                    <FlaskConical size={24} />
                  </div>
                  <span className="test-category-tag">{test.category}</span>
                </div>
                <div className="test-card-body">
                  <h3>{test.name}</h3>
                  <p>{test.shortDesc}</p>
                  <div className="test-meta-mini">
                    <span><Clock size={14} /> {test.duration}</span>
                  </div>
                  <div className="test-price-box">
                    <span className="price-label">Price:</span>
                    <span className="price-value">{test.price}</span>
                  </div>
                </div>
                <div className="test-card-footer">
                  <button 
                    className="view-more-link" 
                    onClick={() => setSelectedTest(test)}
                  >
                    View More Details
                  </button>
                  <button className="btn-book-now">
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredTests.length === 0 && (
            <div className="no-results">
              <p>No tests found matching your search.</p>
            </div>
          )}
        </div>
      </div>

      {/* Test Details Modal */}
      {selectedTest && (
        <div className="modal-overlay" onClick={() => setSelectedTest(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedTest(null)}>
              <X size={24} />
            </button>
            <div className="modal-header-premium">
              <div className="modal-icon">
                <FlaskConical size={32} />
              </div>
              <div>
                <h2>{selectedTest.name}</h2>
                <span className="modal-category">{selectedTest.category}</span>
              </div>
            </div>
            <div className="modal-body">
              <div className="modal-info-grid">
                <div className="modal-info-item">
                  <Clock size={18} />
                  <div>
                    <strong>Report Time</strong>
                    <span>{selectedTest.duration}</span>
                  </div>
                </div>
                <div className="modal-info-item">
                  <ShieldCheck size={18} />
                  <div>
                    <strong>Preparation</strong>
                    <span>{selectedTest.requirements}</span>
                  </div>
                </div>
              </div>
              <div className="modal-description">
                <h3>About this Test</h3>
                <p>{selectedTest.fullDetails}</p>
              </div>
              <div className="modal-features">
                <h3>Why choose Mokshith Lab?</h3>
                <ul>
                  <li><Check size={16} color="#FF6600" /> NABL Accredited Reports</li>
                  <li><Check size={16} color="#FF6600" /> Advanced Diagnostic Technology</li>
                  <li><Check size={16} color="#FF6600" /> Expert Pathologists Review</li>
                </ul>
              </div>
            </div>
            <div className="modal-footer">
              <div className="modal-price">
                <span>Total Amount:</span>
                <strong>{selectedTest.price}</strong>
              </div>
              <button className="btn btn-primary modal-book-btn">Book This Test</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExploreTests;
