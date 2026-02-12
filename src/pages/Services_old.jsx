import { useEffect, useState } from 'react';
import Modal from '../components/Modal';

function Services() {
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
    <div className="services-page">
      {/* Hero Section */}
      <section className="services-hero-section">
        <div className="trading-chart-bg"></div>
        <div className="services-hero-overlay"></div>
        
        {/* Animated Elements */}
        <div className="hero-candle hero-candle-1"></div>
        <div className="hero-candle hero-candle-2"></div>
        <div className="hero-candle hero-candle-3"></div>
        <div className="hero-candle hero-candle-4"></div>
        
        <div className="hero-price-tag hero-price-1">+7.2%</div>
        <div className="hero-price-tag hero-price-2">-1.8%</div>
        <div className="hero-price-tag hero-price-3">+9.4%</div>
        
        <div className="hero-glow hero-glow-1"></div>
        <div className="hero-glow hero-glow-2"></div>
        
        <div className="container-custom">
          <div className="services-hero-content scroll-animate">
            <h1 className="services-hero-title">Our Services</h1>
            <p className="services-hero-subtitle">Services built around one goal: disciplined trading</p>
            <div className="services-hero-line"></div>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="main-services-section scroll-animate">
        <div className="container-custom">
          <h2 className="section-title text-center">What We Provide</h2>
          <p className="section-subtitle text-center">Premium services designed to elevate your trading</p>
          
          <div className="services-main-grid">
            {/* Service 1 - Market Education */}
            <div className="service-main-card scroll-animate stagger-1">
              <div className="service-main-badge">✓ WE PROVIDE</div>
              <div className="service-main-icon">
                <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="service-main-title">Market Education</h3>
              <p className="service-main-description">
                Comprehensive forex education program covering everything from basics to advanced trading strategies. Learn at your own pace with expert instructors.
              </p>
              <ul className="service-main-features">
                <li>📚 Beginner to Advanced Courses</li>
                <li>📊 Technical & Fundamental Analysis</li>
                <li>📈 Risk Management Training</li>
                <li>🎓 Certification Programs</li>
              </ul>
              <button className="service-main-btn">Learn More</button>
            </div>

            {/* Service 2 - Forex Signals */}
            <div className="service-main-card scroll-animate stagger-2">
              <div className="service-main-badge">✓ WE PROVIDE</div>
              <div className="service-main-icon">
                <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="service-main-title">Forex Signals</h3>
              <p className="service-main-description">
                Real-time trading signals from professional analysts. Get accurate entry, exit, and stop-loss levels delivered instantly to maximize your trading potential.
              </p>
              <ul className="service-main-features">
                <li>⚡ Real-Time Signal Alerts</li>
                <li>📡 Multiple Currency Pairs</li>
                <li>🎯 High Accuracy Rate (85%+)</li>
                <li>🔔 Mobile & Email Notifications</li>
              </ul>
              <button className="service-main-btn">Get Signals</button>
            </div>

            {/* Service 3 - Portfolio Management */}
            <div className="service-main-card scroll-animate stagger-3">
              <div className="service-main-badge">✓ WE PROVIDE</div>
              <div className="service-main-icon">
                <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="service-main-title">Portfolio Management</h3>
              <p className="service-main-description">
                Expert management of your trading portfolio with proven strategies. Let our professionals handle your investments while you focus on learning and growing.
              </p>
              <ul className="service-main-features">
                <li>💼 Professional Fund Management</li>
                <li>🎯 Customized Strategies</li>
                <li>📊 Detailed Performance Reports</li>
                <li>🏆 Consistent Returns</li>
              </ul>
              <button className="service-main-btn">Start Now</button>
            </div>
          </div>
        </div>
      </section>

      {/* Supporting Services */}
      <section className="support-services-section scroll-animate">
        <div className="container-custom">
          <h2 className="section-title text-center">Additional Support</h2>
          <p className="section-subtitle text-center">Extra services to enhance your trading experience</p>
          
          <div className="services-support-grid">
            {/* Support Service 1 */}
            <div className="service-support-card scroll-animate stagger-1">
              <div className="service-support-badge">⚡ WE SUPPORT</div>
              <div className="service-support-icon">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="service-support-title">Market Analysis</h3>
              <p className="service-support-text">
                Daily market insights, trend analysis, and expert commentary to keep you informed.
              </p>
            </div>

            {/* Support Service 2 */}
            <div className="service-support-card scroll-animate stagger-2">
              <div className="service-support-badge">⚡ WE SUPPORT</div>
              <div className="service-support-icon">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="service-support-title">Live Workshops</h3>
              <p className="service-support-text">
                Interactive webinars and live trading sessions with experienced professionals.
              </p>
            </div>

            {/* Support Service 3 */}
            <div className="service-support-card scroll-animate stagger-3">
              <div className="service-support-badge">⚡ WE SUPPORT</div>
              <div className="service-support-icon">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="service-support-title">Trading Tools</h3>
              <p className="service-support-text">
                Access to premium trading tools, calculators, and mobile applications.
              </p>
            </div>

            {/* Support Service 4 */}
            <div className="service-support-card scroll-animate stagger-4">
              <div className="service-support-badge">⚡ WE SUPPORT</div>
              <div className="service-support-icon">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="service-support-title">Community Access</h3>
              <p className="service-support-text">
                Join our exclusive trader community for networking and knowledge sharing.
              </p>
            </div>

            {/* Support Service 5 */}
            <div className="service-support-card scroll-animate stagger-5">
              <div className="service-support-badge">⚡ WE SUPPORT</div>
              <div className="service-support-icon">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="service-support-title">24/7 Support</h3>
              <p className="service-support-text">
                Round-the-clock customer support to assist you whenever you need help.
              </p>
            </div>

            {/* Support Service 6 */}
            <div className="service-support-card scroll-animate stagger-6">
              <div className="service-support-badge">⚡ WE SUPPORT</div>
              <div className="service-support-icon">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="service-support-title">Resources Library</h3>
              <p className="service-support-text">
                Extensive library of e-books, guides, and trading resources for continuous learning.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="services-pricing-section scroll-animate">
        <div className="container-custom">
          <h2 className="section-title text-center">Choose Your Plan</h2>
          <p className="section-subtitle text-center">Flexible pricing options to suit your needs</p>
          
          <div className="pricing-grid">
            {/* Basic Plan */}
            <div className="pricing-card scroll-animate stagger-1">
              <div className="pricing-badge">Starter</div>
              <div className="pricing-header">
                <h3 className="pricing-title">Basic</h3>
                <div className="pricing-price">
                  <span className="pricing-currency">$</span>
                  <span className="pricing-amount">49</span>
                  <span className="pricing-period">/month</span>
                </div>
              </div>
              <ul className="pricing-features">
                <li>✓ Market Education Access</li>
                <li>✓ Weekly Market Analysis</li>
                <li>✓ Basic Trading Tools</li>
                <li>✓ Community Access</li>
                <li>✓ Email Support</li>
              </ul>
              <button className="pricing-btn" onClick={() => openModal('general')}>Get Started</button>
            </div>

            {/* Professional Plan */}
            <div className="pricing-card pricing-featured scroll-animate stagger-2">
              <div className="pricing-badge pricing-badge-featured">Most Popular</div>
              <div className="pricing-header">
                <h3 className="pricing-title">Professional</h3>
                <div className="pricing-price">
                  <span className="pricing-currency">$</span>
                  <span className="pricing-amount">99</span>
                  <span className="pricing-period">/month</span>
                </div>
              </div>
              <ul className="pricing-features">
                <li>✓ Everything in Basic</li>
                <li>✓ Forex Signals (Daily)</li>
                <li>✓ Live Workshops</li>
                <li>✓ Advanced Tools</li>
                <li>✓ Priority Support</li>
                <li>✓ Mobile App Access</li>
              </ul>
              <button className="pricing-btn pricing-btn-featured" onClick={() => openModal('general')}>Get Started</button>
            </div>

            {/* Premium Plan */}
            <div className="pricing-card scroll-animate stagger-3">
              <div className="pricing-badge">Enterprise</div>
              <div className="pricing-header">
                <h3 className="pricing-title">Premium</h3>
                <div className="pricing-price">
                  <span className="pricing-currency">$</span>
                  <span className="pricing-amount">199</span>
                  <span className="pricing-period">/month</span>
                </div>
              </div>
              <ul className="pricing-features">
                <li>✓ Everything in Professional</li>
                <li>✓ Portfolio Management</li>
                <li>✓ Personal Account Manager</li>
                <li>✓ Custom Strategies</li>
                <li>✓ 24/7 Dedicated Support</li>
                <li>✓ VIP Community Access</li>
              </ul>
              <button className="pricing-btn" onClick={() => openModal('general')}>Get Started</button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="services-cta-section scroll-animate">
        <div className="container-custom">
          <div className="services-cta-content">
            <h2 className="services-cta-title">Ready to Transform Your Trading?</h2>
            <p className="services-cta-text">Start your journey with WaveTrendZ today and unlock your trading potential</p>
            <div className="services-cta-buttons">
              <button className="cta-button cta-primary" onClick={() => openModal('general')}>Start Free Trial</button>
              <button className="cta-button cta-secondary" onClick={() => openModal('demo')}>Schedule a Demo</button>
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

export default Services;
