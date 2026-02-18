import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contest from './pages/Contest'
import Contact from './pages/Contact'
import Portfolio from './pages/Portfolio'
import Pricing from './pages/Pricing'
import TermsAndConditions from './pages/TermsAndConditions'
import PrivacyPolicy from './pages/PrivacyPolicy'

function Navigation() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  return (
    <nav className={`navbar ${isHome ? 'nav-transparent' : 'nav-solid'} ${scrolled ? 'nav-scrolled' : ''}`}>
      {/* Animated Background Line */}
      <div className="nav-border-animation"></div>
      
      <div className="container-custom">
        <div className="nav-container">
          {/* Logo with Animation */}
          <div className="nav-logo-container">
            <Link to="/" className="nav-logo">
              {/* White logo - visible by default (transparent header) */}
              <img 
                src="/assets/logo-white.png" 
                alt="WaveTrendZ Logo" 
                className="logo-image logo-white"
              />
              {/* Blue logo - visible when scrolled (white header) */}
              <img 
                src="/assets/logo.png" 
                alt="WaveTrendZ Logo" 
                className="logo-image logo-blue"
              />
            </Link>
          </div>
          
          {/* Desktop Navigation Links */}
          <div className="nav-links hidden md:flex">
            <Link to="/" className={`nav-link-modern ${location.pathname === '/' ? 'active' : ''}`}>
              <span className="link-text">Home</span>
              <span className="link-underline"></span>
            </Link>
            <Link to="/about" className={`nav-link-modern ${location.pathname === '/about' ? 'active' : ''}`}>
              <span className="link-text">About Us</span>
              <span className="link-underline"></span>
            </Link>
            <Link to="/services" className={`nav-link-modern ${location.pathname === '/services' ? 'active' : ''}`}>
              <span className="link-text">Services</span>
              <span className="link-underline"></span>
            </Link>
            <Link to="/portfolio" className={`nav-link-modern ${location.pathname === '/portfolio' ? 'active' : ''}`}>
              <span className="link-text">Portfolio</span>
              <span className="link-underline"></span>
            </Link>
            <Link to="/pricing" className={`nav-link-modern ${location.pathname === '/pricing' ? 'active' : ''}`}>
              <span className="link-text">Pricing</span>
              <span className="link-underline"></span>
            </Link>
            <Link to="/contest" className={`nav-link-modern ${location.pathname === '/contest' ? 'active' : ''}`}>
              <span className="link-text">Contest</span>
              <span className="link-underline"></span>
            </Link>
            <Link to="/contact" className={`nav-link-modern ${location.pathname === '/contact' ? 'active' : ''}`}>
              <span className="link-text">Contact</span>
              <span className="link-underline"></span>
            </Link>
          </div>
          
          {/* Right Side Actions */}
          <div className="nav-actions">
            {/* Contact Info with Icons */}
            <div className="nav-info hidden lg:flex">
              <div className="info-item info-item-clickable" style={{position: 'relative', cursor: 'pointer'}} 
                   onMouseEnter={(e) => {
                     const tooltip = e.currentTarget.querySelector('.email-tooltip');
                     if (tooltip) tooltip.style.display = 'block';
                   }}
                   onMouseLeave={(e) => {
                     const tooltip = e.currentTarget.querySelector('.email-tooltip');
                     if (tooltip) tooltip.style.display = 'none';
                   }}>
                <div className="info-icon" style={{
                  background: 'linear-gradient(135deg, #cb1337, #a00f2b)',
                  boxShadow: '0 4px 15px rgba(203, 19, 55, 0.3)'
                }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="info-content">
                  <span className="info-label">Support</span>
                  <span className="info-value">24/7 Available</span>
                </div>
                {/* Contact Tooltip */}
                <div className="email-tooltip" 
                     onMouseEnter={(e) => {
                       e.currentTarget.style.display = 'block';
                     }}
                     onMouseLeave={(e) => {
                       e.currentTarget.style.display = 'none';
                     }}
                     style={{
                  display: 'none',
                  position: 'absolute',
                  top: 'calc(100% + 0.25rem)',
                  right: '0',
                  background: 'linear-gradient(135deg, #ffffff, rgba(27, 33, 89, 0.02))',
                  padding: '1.5rem',
                  borderRadius: '1rem',
                  boxShadow: '0 15px 50px rgba(203, 19, 55, 0.25)',
                  border: '2px solid rgba(203, 19, 55, 0.15)',
                  minWidth: '300px',
                  zIndex: '1000',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s ease'
                }}>
                  {/* Email Contact */}
                  <a href="mailto:info@wavetrendz.com" style={{display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(203, 19, 55, 0.1)', textDecoration: 'none', transition: 'all 0.3s ease'}}
                     onMouseEnter={(e) => {
                       e.currentTarget.style.transform = 'translateX(5px)';
                       e.currentTarget.style.backgroundColor = 'rgba(203, 19, 55, 0.05)';
                     }}
                     onMouseLeave={(e) => {
                       e.currentTarget.style.transform = 'translateX(0)';
                       e.currentTarget.style.backgroundColor = 'transparent';
                     }}>
                    <div style={{
                      width: '45px',
                      height: '45px',
                      background: 'linear-gradient(135deg, #cb1337, #a00f2b)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: '0',
                      boxShadow: '0 4px 15px rgba(203, 19, 55, 0.3)'
                    }}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <div style={{fontSize: '0.85rem', color: '#6b7280', fontWeight: '600', marginBottom: '0.25rem'}}>Email Us</div>
                      <div style={{fontSize: '1rem', color: '#1b2159', fontWeight: '700'}}>info@wavetrendz.com</div>
                    </div>
                  </a>
                  
                  {/* Phone Contact */}
                  <a href="tel:+971502905860" style={{display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', transition: 'all 0.3s ease'}}
                     onMouseEnter={(e) => {
                       e.currentTarget.style.transform = 'translateX(5px)';
                       e.currentTarget.style.backgroundColor = 'rgba(27, 33, 89, 0.05)';
                     }}
                     onMouseLeave={(e) => {
                       e.currentTarget.style.transform = 'translateX(0)';
                       e.currentTarget.style.backgroundColor = 'transparent';
                     }}>
                    <div style={{
                      width: '45px',
                      height: '45px',
                      background: 'linear-gradient(135deg, #1b2159, #0f1338)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: '0',
                      boxShadow: '0 4px 15px rgba(27, 33, 89, 0.3)'
                    }}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <div style={{fontSize: '0.85rem', color: '#6b7280', fontWeight: '600', marginBottom: '0.25rem'}}>Call Us</div>
                      <div style={{fontSize: '1rem', color: '#1b2159', fontWeight: '700'}}>+971 50 290 5860</div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
            
            {/* Mobile Menu Toggle */}
            <button 
              className={`mobile-menu-btn md:hidden ${menuOpen ? 'active' : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-links">
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setMenuOpen(false)}>About Us</Link>
          <Link to="/services" onClick={() => setMenuOpen(false)}>Services</Link>
          <Link to="/portfolio" onClick={() => setMenuOpen(false)}>Portfolio</Link>
          <Link to="/pricing" onClick={() => setMenuOpen(false)}>Pricing</Link>
          <Link to="/contest" onClick={() => setMenuOpen(false)}>Contest</Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
        </div>
      </div>
    </nav>
  )
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Navigation />
        
        {/* Routes */}
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/contest" element={<Contest />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/terms" element={<TermsAndConditions />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
