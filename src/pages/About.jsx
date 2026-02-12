import { useEffect, useState } from 'react';
import Modal from '../components/Modal';

function About() {
  const [modalState, setModalState] = useState({
    isOpen: false,
    type: 'general'
  });

  const openModal = (type) => {
    setModalState({ isOpen: true, type });
  };

  const closeModal = () => {
    setModalState({ isOpen: false, type: 'general' });
  };
  useEffect(() => {
    // Scroll animation observer
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.scroll-animate').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="about-page">
      {/* Hero Section with Trading Background */}
      <section className="about-hero-section">
        <div className="trading-chart-bg"></div>
        <div className="about-hero-overlay"></div>
        
        {/* Animated Elements */}
        <div className="hero-candle hero-candle-1"></div>
        <div className="hero-candle hero-candle-2"></div>
        <div className="hero-candle hero-candle-3"></div>
        <div className="hero-candle hero-candle-4"></div>
        
        <div className="hero-price-tag hero-price-1">+8.5%</div>
        <div className="hero-price-tag hero-price-2">-3.2%</div>
        <div className="hero-price-tag hero-price-3">+12.8%</div>
        
        <div className="hero-glow hero-glow-1"></div>
        <div className="hero-glow hero-glow-2"></div>
        
        <div className="container-custom">
          <div className="about-hero-content scroll-animate">
            <h1 className="about-hero-title">About WaveTrendZ</h1>
            <p className="about-hero-subtitle">We're your partners in the world of financial markets—focused on education, structured analysis, and disciplined decision-making.</p>
            <div className="about-hero-line"></div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-vision-section scroll-animate">
        <div className="container-custom">
          <div className="mission-vision-grid">
            <div className="mission-card scroll-animate stagger-1">
              <div className="mv-icon">
                <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="mv-title">Our Mission</h3>
              <p className="mv-text">
                Make trading simpler, clearer, and more process-driven.
              </p>
            </div>
            
            <div className="mission-card scroll-animate stagger-2">
              <div className="mv-icon">
                <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="mv-title">What We Do</h3>
              <p className="mv-text">
                WaveTrendZ provides financial market education, portfolio guidance/management, trade signals, and trading tools designed to help traders build a repeatable system.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Beliefs */}
      <section className="values-section scroll-animate">
        <div className="container-custom">
          <h2 className="section-title text-center">What We Believe</h2>
          <p className="section-subtitle text-center">Our core principles that guide every decision</p>
          
          <div className="values-grid">
            <div className="value-card scroll-animate stagger-1">
              <div className="value-icon">📊</div>
              <h3 className="value-title">Process over predictions</h3>
              <p className="value-text">We focus on systematic approaches rather than market speculation.</p>
            </div>
            
            <div className="value-card scroll-animate stagger-2">
              <div className="value-icon">�️</div>
              <h3 className="value-title">Risk management before returns</h3>
              <p className="value-text">Protecting your capital is our first priority before seeking profits.</p>
            </div>
            
            <div className="value-card scroll-animate stagger-3">
              <div className="value-icon">⚖️</div>
              <h3 className="value-title">Consistency beats intensity</h3>
              <p className="value-text">Steady, disciplined trading outperforms aggressive speculation.</p>
            </div>
            
            <div className="value-card scroll-animate stagger-4">
              <div className="value-icon">📚</div>
              <h3 className="value-title">Learning never stops</h3>
              <p className="value-text">Markets evolve, and so should your knowledge and skills.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta-section scroll-animate">
        <div className="container-custom">
          <div className="about-cta-content">
            <h2 className="about-cta-title">Ready to Start Your Trading Journey?</h2>
            <p className="about-cta-text">Join thousands of successful traders who trust WaveTrendZ</p>
            <div className="cta-buttons">
              <button className="cta-button primary" onClick={() => openModal('expert')}>
                Talk to an Expert
              </button>
              <button className="cta-button secondary" onClick={() => openModal('services')}>
                Explore Services
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-section">
        {/* Animated Trading Candlesticks */}
        <div className="footer-candles">
          <div className="footer-candle" style={{left: '10%', animationDelay: '0s'}}></div>
          <div className="footer-candle" style={{left: '25%', animationDelay: '0.5s'}}></div>
          <div className="footer-candle" style={{left: '40%', animationDelay: '1s'}}></div>
          <div className="footer-candle" style={{left: '55%', animationDelay: '1.5s'}}></div>
          <div className="footer-candle" style={{left: '70%', animationDelay: '2s'}}></div>
          <div className="footer-candle" style={{left: '85%', animationDelay: '2.5s'}}></div>
        </div>
        
        {/* Floating Price Tags */}
        <div className="footer-price-tags">
          <span className="footer-price-tag up" style={{top: '15%', left: '15%', animationDelay: '0s'}}>+2.5%</span>
          <span className="footer-price-tag down" style={{top: '25%', right: '20%', animationDelay: '1s'}}>-1.2%</span>
          <span className="footer-price-tag up" style={{top: '45%', left: '8%', animationDelay: '2s'}}>+3.8%</span>
          <span className="footer-price-tag neutral" style={{top: '60%', right: '12%', animationDelay: '3s'}}>0.5%</span>
        </div>
        
        <div className="footer-main">
          <div className="container-custom">
            <div className="footer-grid">
              {/* About Section */}
              <div className="footer-column footer-about">
                <div className="footer-logo-container">
                  <img 
                    src="/assets/logo-white.png" 
                    alt="WaveTrendZ Logo" 
                    className="footer-logo-image"
                  />
                </div>
                <p className="footer-description">
                  Welcome to WaveTrendz, your gateway to mastering the intricacies of forex trading. Dive into our comprehensive training platform tailored to enhance your trading acumen, ensuring you're not just prepared, but primed for success.
                </p>
                <div className="footer-social">
                  <a href="#" className="social-icon" aria-label="Facebook">
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  <a href="#" className="social-icon" aria-label="Twitter">
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                    </svg>
                  </a>
                  <a href="#" className="social-icon" aria-label="Instagram">
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/>
                    </svg>
                  </a>
                  <a href="#" className="social-icon" aria-label="LinkedIn">
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                  <a href="#" className="social-icon" aria-label="YouTube">
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                  </a>
                </div>
              </div>

              {/* Popular Category */}
              <div className="footer-column">
                <h4 className="footer-heading">Popular Category</h4>
                <ul className="footer-links">
                  <li><a href="#">Crypto</a></li>
                  <li><a href="#">Forex</a></li>
                  <li><a href="#">Bitcoin</a></li>
                  <li><a href="#">International</a></li>
                  <li><a href="#">Market</a></li>
                  <li><a href="#">Currency Exchange</a></li>
                  <li><a href="#">Trading</a></li>
                </ul>
              </div>

              {/* Popular Blog */}
              <div className="footer-column">
                <h4 className="footer-heading">Popular Blog</h4>
                <ul className="footer-links">
                  <li><a href="#">Bitcoin, Ether Prices Sur...</a></li>
                  <li><a href="#">Sample Post With Featured...</a></li>
                  <li><a href="#">1914 translation by H. Ra...</a></li>
                  <li><a href="#">$10,000 Today? Bitcoin Pr...</a></li>
                  <li><a href="#">cumque nihil impedit quo...</a></li>
                  <li><a href="#">Bitcoin Price Tops $10,00...</a></li>
                  <li><a href="#">As Price Eyes $10,000, Bi...</a></li>
                </ul>
              </div>

              {/* Contact Details */}
              <div className="footer-column">
                <h4 className="footer-heading">Contact Details</h4>
                <ul className="footer-contact">
                  <li>
                    <svg className="contact-icon" width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <a href="mailto:support@wavetrendz.com">support@wavetrendz.com</a>
                  </li>
                  <li>
                    <svg className="contact-icon" width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <a href="tel:+971502905860">+971 50 290 5860</a>
                  </li>
                  <li>
                    <svg className="contact-icon" width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>UAE</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="container-custom">
            <div className="footer-bottom-content">
              <p className="footer-copyright">
                Copyrights © wavetrendz.com 2012-2023. All Rights Reserved.
              </p>
              <ul className="footer-bottom-links">
                <li><a href="/">Home</a></li>
                <li><a href="/about">About</a></li>
                <li><a href="#">Terms & Condition</a></li>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="/contact">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>

      {/* Modal */}
      <Modal 
        isOpen={modalState.isOpen} 
        onClose={closeModal}
        type={modalState.type}
      />
    </div>
  );
}

export default About;
