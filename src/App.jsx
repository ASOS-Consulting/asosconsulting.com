import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import privacyContent from './privacy-content';
import termsContent from './terms-content';
import './App.css'
import { useState, useEffect } from 'react';
import { assetUrl } from './assetUrl.js';

function MobileNavDrawer({ open, onClose }) {
  return (
    <div className={`asos-mobile-drawer${open ? ' open' : ''}`}>
      <button className="asos-mobile-drawer-close" onClick={onClose} aria-label="Close menu">&times;</button>
      <nav className="asos-mobile-nav-links">
        <Link to="/" onClick={onClose}>Home</Link>
        <Link to="/about" onClick={onClose}>About</Link>
        <Link to="/contact" onClick={onClose}>Contact</Link>
      </nav>
    </div>
  );
}

function Home() {
  const navigate = useNavigate();
  return (
    <>
      <div className="asos-hero-bg">
        <div className="asos-hero-content">
          <h2>Delivering Global Solutions with Local Impact</h2>
          <p>
            We help organizations anticipate change, navigate complexity, and accelerate growth with insight-driven advisory and tailored solutions.
          </p>
          <button onClick={() => navigate('/about')}>Learn More</button>
        </div>
      </div>
      <div className="asos-container">
        <section className="asos-section asos-purpose-section">
          <div className="asos-purpose-flex">
            <div className="asos-purpose-text">
              <h2>Our Purpose</h2>
              <p>
                To empower institutions, businesses, and communities to operate at their highest potential in a <strong>sustainable</strong>, <strong>transparent</strong>, and <strong>effective way</strong> through <strong>insight-led advisory</strong> and tailored solutions.
              </p>
            </div>
            <img src={assetUrl('images/our-purpose.png')} alt="Our Purpose" className="asos-purpose-img" />
          </div>
        </section>
        <section className="asos-section asos-why-section">
          <h2>Why ASOS?</h2>
          <div className="asos-why-cards">
            <div className="asos-why-card">
              <img src={assetUrl('images/asos-why-card-img-1.png')} alt="Global Standards, Local Expertise" className="asos-why-card-img" />
              <h3>Global Standards, Local Expertise</h3>
              <p>We bring the rigour of global methodologies and tailor them to the local context for maximum relevance and sustainability.</p>
            </div>
            <div className="asos-why-card">
              <img src={assetUrl('images/asos-why-card-img-2.png')} alt="Insight-Driven" className="asos-why-card-img" />
              <h3>Insight-Driven</h3>
              <p>Our work is guided by data, policy intelligence, and field experience.</p>
            </div>
            <div className="asos-why-card">
              <img src={assetUrl('images/asos-why-card-img-3.png')} alt="Collaborative Approach" className="asos-why-card-img" />
              <h3>Collaborative Approach</h3>
              <p>We co-create with clients, ensuring buy-in, ownership, and lasting impact.</p>
            </div>
            <div className="asos-why-card">
              <img src={assetUrl('images/asos-why-card-img-4.png')} alt="Cross-Sectoral Reach" className="asos-why-card-img" />
              <h3>Cross-Sectoral Reach</h3>
              <p>From boardrooms to grassroots, we bridge the public, private, and civil sectors for integrated outcomes.</p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

function About() {
  return (
    <div className="asos-container">
      <section className="asos-section" id="about">
        <h2>About Us</h2>
        <p>
          ASOS Consulting Limited is a global consulting and advisory firm delivering insight-driven solutions that help organizations anticipate change, navigate complexity, and accelerate growth. We connect the dots between data and decision-making, policy and practice, people and purpose.
        </p>
      </section>
      <section className="asos-section" id="services">
        <h2>Our Services</h2>
        <div className="asos-services-cards">
          <div className="asos-services-card">
            <span className="asos-services-icon">
              <svg width="36" height="36" fill="none" viewBox="0 0 36 36"><rect x="6" y="14" width="24" height="4" rx="2" fill="#052758"/><rect x="10" y="20" width="16" height="4" rx="2" fill="#052758"/><rect x="14" y="26" width="8" height="4" rx="2" fill="#052758"/></svg>
            </span>
            <h3>Public Sector Advisory</h3>
            <p>Institutional reform, strategic planning, governance, risk, compliance, public finance management, e-Governance.</p>
          </div>
          <div className="asos-services-card">
            <span className="asos-services-icon">
              <svg width="36" height="36" fill="none" viewBox="0 0 36 36"><circle cx="18" cy="18" r="16" stroke="#052758" strokeWidth="4"/><rect x="12" y="12" width="12" height="12" rx="3" fill="#052758"/></svg>
            </span>
            <h3>Private Sector Consulting</h3>
            <p>Corporate strategy, restructuring, ESG, sustainability, SME advisory, investment readiness.</p>
          </div>
          <div className="asos-services-card">
            <span className="asos-services-icon">
              <svg width="36" height="36" fill="none" viewBox="0 0 36 36"><circle cx="18" cy="18" r="16" stroke="#052758" strokeWidth="4"/><path d="M18 6v24M6 18h24" stroke="#052758" strokeWidth="3"/></svg>
            </span>
            <h3>Development Sector & Global Partnerships</h3>
            <p>Program design, multi-stakeholder engagement, MEL frameworks.</p>
          </div>
          <div className="asos-services-card">
            <span className="asos-services-icon">
              <svg width="36" height="36" fill="none" viewBox="0 0 36 36"><rect x="8" y="8" width="20" height="20" rx="5" stroke="#052758" strokeWidth="4"/><circle cx="18" cy="18" r="4" fill="#052758"/></svg>
            </span>
            <h3>Technology & Innovation Advisory</h3>
            <p>Digital transformation, automation, procurement modernization, data platforms.</p>
          </div>
          <div className="asos-services-card">
            <span className="asos-services-icon">
              <svg width="36" height="36" fill="none" viewBox="0 0 36 36"><circle cx="18" cy="14" r="6" stroke="#052758" strokeWidth="4"/><rect x="8" y="24" width="20" height="6" rx="3" fill="#052758"/></svg>
            </span>
            <h3>Human Capital & Capacity Development</h3>
            <p>Leadership, workforce strategy, training, e-learning.</p>
          </div>
          <div className="asos-services-card">
            <span className="asos-services-icon">
              <svg width="36" height="36" fill="none" viewBox="0 0 36 36"><rect x="8" y="8" width="20" height="20" rx="5" stroke="#052758" strokeWidth="4"/><path d="M14 22l4-4 4 4" stroke="#052758" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </span>
            <h3>Research, Policy & Analytics</h3>
            <p>Policy research, market intelligence, impact assessments.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

function Contact() {
  return (
    <div className="asos-container">
      <section className="asos-section" id="contact">
        <h2>Contact Us</h2>
        <p><strong>Address:</strong> No 2 Hamsa Sakwa Close, Off Adamu Aliero crescent, Guzape, Abuja, Nigeria</p>
        <p><strong>Phone:</strong>+234 904 410 0346</p>
        <p><strong>Email:</strong> info@asosconsulting.com</p>
        <div className="asos-map">
          {/* Embedded Google Map placeholder */}
          <iframe
            title="ASOS Consulting Map"
            src="https://www.google.com/maps?q=No+2+Hamsa+Sakwa+Close+Guzape+Abuja+Nigeria&output=embed"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </section>
    </div>
  );
}

function Privacy() {
  return (
    <div className="asos-container">
      <section className="asos-section" id="privacy">
        <div dangerouslySetInnerHTML={{ __html: privacyContent }} />
      </section>
    </div>
  );
}

function Terms() {
  return (
    <div className="asos-container">
      <section className="asos-section" id="terms">
        <div dangerouslySetInnerHTML={{ __html: termsContent }} />
      </section>
    </div>
  );
}

function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Close drawer on resize to desktop
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth > 700 && drawerOpen) {
        setDrawerOpen(false);
      }
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [drawerOpen]);

  return (
    <div className="asos-mobile-frame">
      <div className="asos-app">
        <header className="asos-header">
          <img src={assetUrl('ASOS-3.png')} alt="ASOS Consulting Limited Logo" className="asos-logo-large" />
          <nav className="asos-nav">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </nav>
          <button className="asos-mobile-menu-btn" aria-label="Open menu" onClick={() => setDrawerOpen(true)}>
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect y="6" width="32" height="4" rx="2" fill="#052758"/>
              <rect y="14" width="32" height="4" rx="2" fill="#052758"/>
              <rect y="22" width="32" height="4" rx="2" fill="#052758"/>
            </svg>
          </button>
          <MobileNavDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
        </header>
        <main className="asos-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
          </Routes>
        </main>
        <footer className="asos-footer-simple">
          <div>
            &copy; {new Date().getFullYear()} ASOS Consulting Limited
          </div>
          <div className="asos-footer-socials">
            <a href="https://www.linkedin.com/company/asosconsulting" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm13.5 11.268h-3v-5.604c0-1.337-.025-3.063-1.868-3.063-1.868 0-2.154 1.459-2.154 2.968v5.699h-3v-10h2.881v1.367h.041c.401-.761 1.379-1.563 2.838-1.563 3.034 0 3.595 1.997 3.595 4.59v5.606z"/></svg>
            </a>
            <a href="https://www.facebook.com/asosconsulting" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.733 0-1.325.592-1.325 1.326v21.348c0 .733.592 1.326 1.325 1.326h11.495v-9.294h-3.128v-3.622h3.128v-2.672c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.729 0 1.322-.593 1.322-1.326v-21.349c0-.734-.593-1.326-1.326-1.326z"/></svg>
            </a>
          </div>
          <div className="asos-footer-links">
            <Link to="/">Home</Link>
            <span>|</span>
            <Link to="/about">About</Link>
            <span>|</span>
            <Link to="/contact">Contact</Link>
            <span>|</span>
            <Link to="/privacy">Privacy Policy</Link>
            <span>|</span>
            <Link to="/terms">Terms of Use</Link>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default App
