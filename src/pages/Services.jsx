import { useEffect, useState } from 'react';
import Modal from '../components/Modal';
import FooterSection from '../components/FooterSection';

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
        
        {/* Background Glowing Orbs */}
        <div className="services-glow-orbs">
          <div className="services-glow-orb orb-1"></div>
          <div className="services-glow-orb orb-2"></div>
          <div className="services-glow-orb orb-3"></div>
        </div>
        
        {/* Animated Trading Candlesticks */}
        <div className="section-candles">
          <div className="section-candle" style={{left: '8%', height: '120px', animationDelay: '0s'}}></div>
          <div className="section-candle" style={{left: '18%', height: '90px', animationDelay: '0.5s'}}></div>
          <div className="section-candle" style={{left: '28%', height: '140px', animationDelay: '1s'}}></div>
          <div className="section-candle" style={{left: '38%', height: '110px', animationDelay: '1.5s'}}></div>
          <div className="section-candle" style={{left: '48%', height: '130px', animationDelay: '2s'}}></div>
          <div className="section-candle" style={{left: '58%', height: '95px', animationDelay: '2.5s'}}></div>
          <div className="section-candle" style={{left: '68%', height: '125px', animationDelay: '3s'}}></div>
          <div className="section-candle" style={{left: '78%', height: '105px', animationDelay: '3.5s'}}></div>
          <div className="section-candle" style={{left: '88%', height: '115px', animationDelay: '4s'}}></div>
        </div>
        
        {/* Floating Price Tags */}
        <div className="section-price-tags" style={{zIndex: 3}}>
          <span className="section-price-tag up" style={{top: '20%', left: '12%', animationDelay: '0s'}}>+2.8%</span>
          <span className="section-price-tag down" style={{top: '35%', right: '15%', animationDelay: '1.8s'}}>-1.5%</span>
          <span className="section-price-tag up" style={{top: '50%', left: '25%', animationDelay: '3.6s'}}>+4.2%</span>
          <span className="section-price-tag neutral" style={{top: '25%', left: '8%', animationDelay: '5.4s'}}>LIVE</span>
          <span className="section-price-tag up" style={{bottom: '40%', right: '25%', animationDelay: '4.2s'}}>+15%</span>
          <span className="section-price-tag down" style={{bottom: '10%', left: '2%', animationDelay: '6s'}}>SERVICES</span>
        </div>
        
        <div className="container-custom">
          <div className="services-hero-content scroll-animate">
            <div className="services-badges">
              <span className="service-badge">Disciplined</span>
              <span className="service-badge">Trading</span>
              <span className="service-badge">Solutions</span>
            </div>
            <h1 className="services-hero-title">Our Services</h1>
            <p className="services-hero-subtitle">Services built around one goal: disciplined trading</p>
            <div className="services-hero-line"></div>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="main-services-section scroll-animate">
        <div className="container-custom">
          <div className="services-main-grid">
            {/* Service 1 - Forex Education */}
            <div className="service-main-card scroll-animate stagger-1">
              <div className="service-main-badge">✓ EDUCATION</div>
              <div className="service-main-icon">
                <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="service-main-title">Forex Education</h3>
              <p className="service-main-desc">
                Learn Forex the right way—simple, practical, repeatable. Structured training for beginners to advanced traders with real market examples.
              </p>
              <ul className="service-features">
                <li>Market basics: pairs, sessions, liquidity, spreads, leverage, margin</li>
                <li>Price action + structure (trend, range, break & retest)</li>
                <li>Risk management (R:R, position sizing, psychology, journaling)</li>
                <li>Trade planning: setup selection, execution rules, avoiding overtrading</li>
              </ul>
              <div className="mt-4 p-3 bg-gray-50 rounded">
                <p className="text-sm font-semibold text-gray-700 mb-2">Who it's for:</p>
                <p className="text-sm text-gray-600">Beginners who want strong fundamentals • Intermediate traders stuck in inconsistency • Working professionals needing a clear routine</p>
              </div>
              <button 
                onClick={() => openModal('courses')}
                className="pricing-btn mt-6"
              >
                View Courses
              </button>
            </div>

            {/* Service 2 - Trading Tips */}
            <div className="service-main-card scroll-animate stagger-2">
              <div className="service-main-badge">✓ DAILY TIPS</div>
              <div className="service-main-icon">
                <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="service-main-title">Trading Tips</h3>
              <p className="service-main-desc">
                Daily insights that keep you aligned with the market. Quick, actionable tips—focused on risk, timing, and execution.
              </p>
              <ul className="service-features">
                <li>Key levels + session bias (London/NY focus)</li>
                <li>High-probability setups (with invalidation points)</li>
                <li>Risk reminders (when NOT to trade, news caution)</li>
                <li>Weekly review: what worked, what didn't, what's next</li>
              </ul>
              <button 
                onClick={() => openModal('plans')}
                className="pricing-btn mt-6"
              >
                See Plans
              </button>
            </div>

            {/* Service 3 - Fund Management */}
            <div className="service-main-card scroll-animate stagger-3">
              <div className="service-main-badge">✓ FUND MGMT</div>
              <div className="service-main-icon">
                <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="service-main-title">Fund Management</h3>
              <p className="service-main-desc">
                Professional trading support with disciplined risk management. Transparent process, clear reporting, and capital protection-first approach.
              </p>
              <ul className="service-features">
                <li>Risk-first model (capital preservation + controlled exposure)</li>
                <li>Strategy-based execution (no gambling, no emotional trades)</li>
                <li>Consistent reporting (weekly/monthly performance + drawdown)</li>
                <li>Maximum drawdown cap: 30%</li>
              </ul>
              <div className="mt-4 p-3 bg-red-50 rounded border border-red-200">
                <p className="text-xs text-red-700"><strong>Risk Disclosure:</strong> Maximum planned drawdown is 30%. Trading may be paused if 30% drawdown is reached. Trading involves risk; returns are not guaranteed.</p>
              </div>
              <button 
                onClick={() => openModal('fund-management')}
                className="pricing-btn mt-4"
              >
                Explore Fund Management
              </button>
            </div>

            {/* Service 4 - Strategy Building */}
            <div className="service-main-card scroll-animate stagger-4">
              <div className="service-main-badge">✓ AUTOMATION</div>
              <div className="service-main-icon">
                <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="service-main-title">Strategy Building (EA / Automation)</h3>
              <p className="service-main-desc">
                Turn your trading idea into a rule-based system. We help you design, validate, and automate strategies with clear risk controls.
              </p>
              <ul className="service-features">
                <li>Convert manual strategy into step-by-step rules (entry, exit, SL/TP)</li>
                <li>Build EA/Algo logic (alerts → semi-auto → full automation)</li>
                <li>Add risk engine (lot sizing, drawdown limits, daily loss cap)</li>
                <li>Backtest + forward-test plan, then optimize safely</li>
              </ul>
              <div className="mt-4 p-3 bg-blue-50 rounded border border-blue-200">
                <p className="text-sm font-semibold text-blue-700 mb-2">Deliverables:</p>
                <ul className="text-xs text-blue-600 space-y-1">
                  <li>• Strategy document (rules + parameters)</li>
                  <li>• EA/automation build (as per agreed platform)</li>
                  <li>• Test report (backtest + forward test summary)</li>
                  <li>• Deployment + monitoring checklist</li>
                </ul>
              </div>
              <button 
                onClick={() => openModal('automation')}
                className="pricing-btn mt-4"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="support-services-section scroll-animate">
        <div className="container-custom">
          <h2 className="section-title text-center">Why Choose Us</h2>
          
          <div className="support-services-grid">
            <div className="support-service-card scroll-animate stagger-1">
              <div className="support-badge">✓ APPROACH</div>
              <div className="support-service-icon">📊</div>
              <h3 className="support-service-title">Rule-based trading approach</h3>
              <p className="support-service-desc">
                Everything we do is based on clear, tested rules—not emotions or guesswork.
              </p>
            </div>

            <div className="support-service-card scroll-animate stagger-2">
              <div className="support-badge">✓ PRIORITY</div>
              <div className="support-service-icon">🛡️</div>
              <h3 className="support-service-title">Risk management is non-negotiable</h3>
              <p className="support-service-desc">
                Capital protection comes first. Always. No exceptions.
              </p>
            </div>

            <div className="support-service-card scroll-animate stagger-3">
              <div className="support-badge">✓ PROCESS</div>
              <div className="support-service-icon">🔍</div>
              <h3 className="support-service-title">Clear process + transparent reporting</h3>
              <p className="support-service-desc">
                You'll know exactly what we're doing and why we're doing it.
              </p>
            </div>

            <div className="support-service-card scroll-animate stagger-4">
              <div className="support-badge">✓ TRAINING</div>
              <div className="support-service-icon">⚡</div>
              <h3 className="support-service-title">Practical training (not theory-only)</h3>
              <p className="support-service-desc">
                Real market examples, real scenarios, real solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="services-cta-section scroll-animate">
        <div className="container-custom">
          <div className="services-cta-content">
            <h2 className="services-cta-title">Ready to Start Your Trading Journey?</h2>
            <p className="services-cta-text">Choose disciplined trading. Choose WaveTrendZ.</p>
            <div className="services-cta-buttons">
              <button 
                className="services-cta-btn primary" 
                onClick={() => openModal('general')}
              >
                Talk to an Expert
              </button>
              <button 
                className="services-cta-btn secondary" 
                onClick={() => openModal('services')}
              >
                Explore Services
              </button>
            </div>
          </div>
        </div>
      </section>

      <FooterSection />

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