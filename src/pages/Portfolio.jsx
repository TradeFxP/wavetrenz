import { useEffect, useState } from 'react';
import FooterSection from '../components/FooterSection';
import Modal from '../components/Modal';

function Portfolio() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('');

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

    document.querySelectorAll('.scroll-animate').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const openModal = (title) => {
    setModalTitle(title);
    setIsModalOpen(true);
  };

  return (
    <div className="portfolio-page">
      {/* Portfolio Hero Section */}
      <section className="services-hero-section">
        {/* Trading Chart Background */}
        <div className="trading-chart-bg"></div>
        
        {/* Animated Candlesticks */}
        <div className="section-candles">
          <div className="section-candle" style={{left: '12%', animationDelay: '0s', height: '180px'}}></div>
          <div className="section-candle" style={{left: '24%', animationDelay: '0.5s', height: '240px'}}></div>
          <div className="section-candle" style={{left: '36%', animationDelay: '1s', height: '200px'}}></div>
          <div className="section-candle" style={{left: '48%', animationDelay: '1.5s', height: '160px'}}></div>
          <div className="section-candle" style={{left: '60%', animationDelay: '2s', height: '220px'}}></div>
          <div className="section-candle" style={{left: '72%', animationDelay: '2.5s', height: '190px'}}></div>
          <div className="section-candle" style={{left: '84%', animationDelay: '3s', height: '210px'}}></div>
        </div>

        {/* Floating Price Tags */}
        <div className="section-price-tags">
          <span className="section-price-tag up" style={{top: '12%', left: '8%', animationDelay: '0.5s'}}>+5.2%</span>
          <span className="section-price-tag down" style={{top: '20%', right: '15%', animationDelay: '1.5s'}}>-1.8%</span>
          <span className="section-price-tag neutral" style={{bottom: '25%', left: '10%', animationDelay: '2.5s'}}>+0.7%</span>
          <span className="section-price-tag up" style={{bottom: '15%', right: '12%', animationDelay: '3.5s'}}>+8.3%</span>
          <span className="section-price-tag down" style={{top: '35%', left: '45%', animationDelay: '4.5s'}}>-2.1%</span>
          <span className="section-price-tag up" style={{bottom: '35%', right: '40%', animationDelay: '5.5s'}}>+3.9%</span>
        </div>

        {/* Glowing Orbs */}
        <div className="services-glow-orbs">
          <div className="services-glow-orb orb-1"></div>
          <div className="services-glow-orb orb-2"></div>
          <div className="services-glow-orb orb-3"></div>
        </div>

        <div className="services-hero-overlay"></div>
        <div className="container-custom">
          <div className="services-hero-content scroll-animate">
            <div className="services-badges">
              <span className="service-badge">Portfolio Management</span>
            </div>
            <h1 className="services-hero-title">Portfolio</h1>
            <p className="services-hero-subtitle">Choose a portfolio strategy that matches your risk profile and growth goals</p>
            <div className="services-hero-line"></div>
          </div>
        </div>
      </section>

      {/* Portfolio Options Section */}
      <section className="main-services-section" style={{marginBottom: '4rem', paddingBottom: '4rem'}}>
        <div className="container-custom">
          <div className="section-header text-center scroll-animate">
            <h2 className="section-title">Portfolio Management</h2>
            <p className="section-description">Choose a portfolio strategy that matches your risk profile and growth goals</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '2.5rem',
            marginTop: '3rem'
          }} className="scroll-animate">
            {/* Conservative Portfolio */}
            <div className="service-main-card scroll-animate stagger-3" style={{
              background: 'linear-gradient(135deg, #ffffff, rgba(27, 33, 89, 0.02))',
              border: '2px solid rgba(203, 19, 55, 0.15)',
              boxShadow: '0 15px 50px rgba(203, 19, 55, 0.12)'
            }}>
              <span className="service-main-badge" style={{
                background: 'linear-gradient(135deg, #1b2159, #0f1338)',
                color: '#ffffff',
                padding: '0.6rem 1.5rem',
                fontSize: '0.85rem',
                letterSpacing: '1px'
              }}>✓ CONSERVATIVE</span>
              <div className="service-main-icon" style={{
                background: 'linear-gradient(135deg, #1b2159, #0f1338)',
                boxShadow: '0 15px 40px rgba(27, 33, 89, 0.4)'
              }}>
                <svg width="3rem" height="3rem" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="service-main-title" style={{fontSize: '2rem', marginBottom: '1rem'}}>Conservative Portfolio</h3>
              <p className="service-main-desc" style={{fontSize: '1.1rem', marginBottom: '2rem', color: '#4b5563'}}>Steady growth, capital protection first</p>
              <ul className="service-features" style={{marginBottom: '2rem', textAlign: 'left'}}>
                <li style={{padding: '0.85rem 0', fontSize: '1rem'}}>Max drawdown target: 30%</li>
                <li style={{padding: '0.85rem 0', fontSize: '1rem'}}>Fewer trades, high-quality setups only</li>
                <li style={{padding: '0.85rem 0', fontSize: '1rem'}}>Best for investors who want lower volatility</li>
                <li style={{padding: '0.85rem 0', fontSize: '1rem'}}>Focus on capital preservation</li>
                <li style={{padding: '0.85rem 0', fontSize: '1rem'}}>Risk-first trading approach</li>
              </ul>
              <button 
                onClick={() => openModal('Conservative Portfolio')}
                className="services-cta-btn primary"
                style={{
                  width: '100%',
                  padding: '1.2rem 2rem',
                  fontSize: '1.1rem',
                  fontWeight: '700',
                  background: 'linear-gradient(135deg, #1b2159, #0f1338)',
                  borderRadius: '0.75rem',
                  boxShadow: '0 10px 30px rgba(27, 33, 89, 0.4)',
                  transition: 'all 0.3s ease'
                }}
              >
                Select Conservative
              </button>
            </div>

            {/* Growth Portfolio */}
            <div className="service-main-card scroll-animate stagger-4" style={{
              background: 'linear-gradient(135deg, #ffffff, rgba(203, 19, 55, 0.03))',
              border: '2px solid rgba(203, 19, 55, 0.2)',
              boxShadow: '0 20px 60px rgba(203, 19, 55, 0.2)',
              transform: 'scale(1.02)'
            }}>
              <span className="service-main-badge" style={{
                background: 'linear-gradient(135deg, #cb1337, #a00f2b)',
                color: '#ffffff',
                padding: '0.6rem 1.5rem',
                fontSize: '0.85rem',
                letterSpacing: '1px',
                boxShadow: '0 6px 20px rgba(203, 19, 55, 0.4)'
              }}>✓ GROWTH</span>
              <div className="service-main-icon" style={{
                background: 'linear-gradient(135deg, #cb1337, #a00f2b)',
                boxShadow: '0 15px 40px rgba(203, 19, 55, 0.5)'
              }}>
                <svg width="3rem" height="3rem" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/>
                </svg>
              </div>
              <h3 className="service-main-title" style={{fontSize: '2rem', marginBottom: '1rem', color: '#cb1337'}}>Growth Portfolio</h3>
              <p className="service-main-desc" style={{fontSize: '1.1rem', marginBottom: '2rem', color: '#4b5563'}}>Faster growth with controlled risk</p>
              <ul className="service-features" style={{marginBottom: '2rem', textAlign: 'left'}}>
                <li style={{padding: '0.85rem 0', fontSize: '1rem'}}>Max drawdown target: 30%</li>
                <li style={{padding: '0.85rem 0', fontSize: '1rem'}}>More opportunities, active sessions (London/NY)</li>
                <li style={{padding: '0.85rem 0', fontSize: '1rem'}}>Best for investors comfortable with moderate volatility</li>
                <li style={{padding: '0.85rem 0', fontSize: '1rem'}}>Higher potential returns</li>
                <li style={{padding: '0.85rem 0', fontSize: '1rem'}}>Active trading approach</li>
              </ul>
              <button 
                onClick={() => openModal('Growth Portfolio')}
                className="services-cta-btn primary"
                style={{
                  width: '100%',
                  padding: '1.2rem 2rem',
                  fontSize: '1.1rem',
                  fontWeight: '700',
                  background: 'linear-gradient(135deg, #cb1337, #a00f2b)',
                  borderRadius: '0.75rem',
                  boxShadow: '0 12px 35px rgba(203, 19, 55, 0.5)',
                  transition: 'all 0.3s ease'
                }}
              >
                Select Growth
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Profit Sharing Section */}
      <section className="pricing-section">
        <div className="container-custom">
          <div className="section-header text-center scroll-animate">
            <h2 className="section-title">Profit Sharing Structure</h2>
            <p className="section-description">Based on your capital investment</p>
          </div>

          <div className="pricing-table scroll-animate" style={{marginTop: '3rem'}}>
            <div className="pricing-table-wrapper" style={{background: '#ffffff', borderRadius: '1.5rem', boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1)', overflow: 'hidden'}}>
              <div className="pricing-table-header" style={{display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', padding: '1.5rem 2rem', background: 'linear-gradient(135deg, #1b2159, #0f1338)', color: '#ffffff', fontWeight: '700'}}>
                <div>Investor Capital (USD)</div>
                <div style={{textAlign: 'center'}}>Investor Share</div>
                <div style={{textAlign: 'center'}}>Manager Share</div>
              </div>
              
              <div className="pricing-table-row" style={{display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', padding: '1.5rem 2rem', borderBottom: '1px solid rgba(27, 33, 89, 0.1)', transition: 'all 0.3s ease'}}>
                <div style={{fontWeight: '600', color: '#1b2159'}}>Below $10,000</div>
                <div style={{textAlign: 'center', fontSize: '1.5rem', fontWeight: '700', color: '#cb1337'}}>50%</div>
                <div style={{textAlign: 'center', fontSize: '1.5rem', fontWeight: '700', color: '#1b2159'}}>50%</div>
              </div>
              
              <div className="pricing-table-row" style={{display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', padding: '1.5rem 2rem', borderBottom: '1px solid rgba(27, 33, 89, 0.1)', transition: 'all 0.3s ease'}}>
                <div style={{fontWeight: '600', color: '#1b2159'}}>$10,000 – $25,000</div>
                <div style={{textAlign: 'center', fontSize: '1.5rem', fontWeight: '700', color: '#cb1337'}}>60%</div>
                <div style={{textAlign: 'center', fontSize: '1.5rem', fontWeight: '700', color: '#1b2159'}}>40%</div>
              </div>
              
              <div className="pricing-table-row" style={{display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', padding: '1.5rem 2rem', transition: 'all 0.3s ease'}}>
                <div style={{fontWeight: '600', color: '#1b2159'}}>Above $25,000</div>
                <div style={{textAlign: 'center', fontSize: '1.5rem', fontWeight: '700', color: '#cb1337'}}>70%</div>
                <div style={{textAlign: 'center', fontSize: '1.5rem', fontWeight: '700', color: '#1b2159'}}>30%</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Risk Disclosure Section */}
      <section className="py-20 bg-overlay-light scroll-animate testimonial-section">
        {/* Animated Trading Candlesticks */}
        <div className="section-candles">
          <div className="section-candle" style={{left: '15%', animationDelay: '0.4s', height: '105px'}}></div>
          <div className="section-candle" style={{left: '30%', animationDelay: '1s', height: '95px'}}></div>
          <div className="section-candle" style={{left: '45%', animationDelay: '1.6s', height: '122px'}}></div>
          <div className="section-candle" style={{left: '60%', animationDelay: '2.2s', height: '90px'}}></div>
          <div className="section-candle" style={{left: '75%', animationDelay: '2.8s', height: '115px'}}></div>
          <div className="section-candle" style={{left: '90%', animationDelay: '3.4s', height: '102px'}}></div>
        </div>
        
        {/* Floating Price Tags */}
        <div className="section-price-tags">
          <span className="section-price-tag down" style={{top: '8%', left: '10%', animationDelay: '0.8s'}}>-2.3%</span>
          <span className="section-price-tag up" style={{top: '15%', right: '18%', animationDelay: '1.8s'}}>+6.1%</span>
          <span className="section-price-tag neutral" style={{bottom: '22%', left: '12%', animationDelay: '2.8s'}}>+1.1%</span>
          <span className="section-price-tag up" style={{bottom: '12%', right: '14%', animationDelay: '3.8s'}}>+4.7%</span>
        </div>
        
        {/* Animated Stars Background */}
        <div className="stars-background">
          {[...Array(50)].map((_, i) => (
            <div 
              key={i} 
              className="star-particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            ></div>
          ))}
        </div>
        
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title text-center scroll-animate stagger-1">Risk Disclosure</h2>
            <p className="section-description text-center scroll-animate stagger-2">Transparency and clear risk management</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            <div className="testimonial-card scroll-animate stagger-3">
              <div className="testimonial-author mb-4">
                <div className="author-avatar">⚠️</div>
                <div>
                  <h4 className="author-name">Maximum Drawdown</h4>
                  <p className="author-role">Risk Cap</p>
                </div>
              </div>
              <p className="testimonial-text">Risk Cap: 30%. If equity drawdown reaches 30%, trading will be paused/stopped and a recovery plan will be shared before restarting.</p>
            </div>

            <div className="testimonial-card scroll-animate stagger-4">
              <div className="testimonial-author mb-4">
                <div className="author-avatar">📊</div>
                <div>
                  <h4 className="author-name">Clear Conditions</h4>
                  <p className="author-role">Transparency</p>
                </div>
              </div>
              <p className="testimonial-text">Profit share calculated only on NET profits. High-Water Mark applies: performance fee only on new profits above previous peak.</p>
            </div>

            <div className="testimonial-card scroll-animate stagger-5">
              <div className="testimonial-author mb-4">
                <div className="author-avatar">📈</div>
                <div>
                  <h4 className="author-name">Regular Updates</h4>
                  <p className="author-role">Reporting</p>
                </div>
              </div>
              <p className="testimonial-text">Weekly summary + monthly statement (P&L, drawdown, trade stats). Full transparency on all trading activity.</p>
            </div>

            <div className="testimonial-card scroll-animate stagger-6">
              <div className="testimonial-author mb-4">
                <div className="author-avatar">🛡️</div>
                <div>
                  <h4 className="author-name">Strict Guidelines</h4>
                  <p className="author-role">Rules</p>
                </div>
              </div>
              <p className="testimonial-text">No martingale, no revenge trading. Strict daily/weekly loss limits with controlled lot sizing rules.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Terms Section */}
      <section className="py-20 bg-white scroll-animate">
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title text-center scroll-animate stagger-1">Clear Conditions</h2>
            <p className="section-description text-center scroll-animate stagger-2">Transparency and trust are non-negotiable</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            <div className="testimonial-card scroll-animate stagger-3">
              <div className="testimonial-author mb-4">
                <div className="author-avatar">💰</div>
                <div>
                  <h4 className="author-name">Profit Calculation</h4>
                  <p className="author-role">NET profits only</p>
                </div>
              </div>
              <p className="testimonial-text">Profit share is calculated only on NET profits (after spread/commission). High-Water Mark applies: performance fee only on new profits above the previous peak.</p>
            </div>

            <div className="testimonial-card scroll-animate stagger-4">
              <div className="testimonial-author mb-4">
                <div className="author-avatar">📉</div>
                <div>
                  <h4 className="author-name">Loss Handling</h4>
                  <p className="author-role">Fair distribution</p>
                </div>
              </div>
              <p className="testimonial-text">Losses are borne by the investor capital; manager earns zero performance fee during loss/recovery periods.</p>
            </div>

            <div className="testimonial-card scroll-animate stagger-5">
              <div className="testimonial-author mb-4">
                <div className="author-avatar">📅</div>
                <div>
                  <h4 className="author-name">Payout Cycle</h4>
                  <p className="author-role">Monthly settlements</p>
                </div>
              </div>
              <p className="testimonial-text">Profit share settled monthly (or as per agreement). Minimum lock period: 30 days (recommended) to avoid early withdrawal impact.</p>
            </div>

            <div className="testimonial-card scroll-animate stagger-6">
              <div className="testimonial-author mb-4">
                <div className="author-avatar">🏦</div>
                <div>
                  <h4 className="author-name">Withdrawals</h4>
                  <p className="author-role">Flexible access</p>
                </div>
              </div>
              <p className="testimonial-text">Allowed with 3–5 business days notice; open trades may be closed or reduced to manage risk appropriately.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="services-cta-section">
        <div className="services-cta-content">
          <h2 className="services-cta-title">Ready to get started?</h2>
          <p className="services-cta-text">Book a consultation to discuss your investment goals</p>
          <div className="services-cta-buttons">
            <button 
              onClick={() => openModal('Book Consultation')}
              className="services-cta-btn primary"
            >
              Book a Consultation
            </button>
            <button 
              onClick={() => openModal('Request Fund Review')}
              className="services-cta-btn secondary"
            >
              Request a Fund Review
            </button>
          </div>
          <p style={{marginTop: '2rem', fontSize: '0.9rem', opacity: '0.8'}}>
            <strong>Disclaimer:</strong> Trading involves risk; returns are not guaranteed.
          </p>
        </div>
      </section>

      <FooterSection />

      {/* Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={modalTitle}
      />
    </div>
  );
}

export default Portfolio;