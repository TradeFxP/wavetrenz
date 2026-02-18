import { useEffect, useState } from 'react';
import FooterSection from '../components/FooterSection';
import Modal from '../components/Modal';

function Pricing() {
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
    <div className="pricing-page">
      {/* Pricing Hero Section */}
      <section className="services-hero-section">
        {/* Trading Chart Background */}
        <div className="trading-chart-bg"></div>
        
        {/* Animated Candlesticks */}
        <div className="section-candles">
          <div className="section-candle" style={{left: '10%', animationDelay: '0s', height: '190px'}}></div>
          <div className="section-candle" style={{left: '22%', animationDelay: '0.5s', height: '250px'}}></div>
          <div className="section-candle" style={{left: '34%', animationDelay: '1s', height: '170px'}}></div>
          <div className="section-candle" style={{left: '46%', animationDelay: '1.5s', height: '220px'}}></div>
          <div className="section-candle" style={{left: '58%', animationDelay: '2s', height: '200px'}}></div>
          <div className="section-candle" style={{left: '70%', animationDelay: '2.5s', height: '180px'}}></div>
          <div className="section-candle" style={{left: '82%', animationDelay: '3s', height: '230px'}}></div>
        </div>

        {/* Floating Price Tags */}
        <div className="section-price-tags">
          <span className="section-price-tag up" style={{top: '15%', left: '12%', animationDelay: '0.8s'}}>+7.4%</span>
          <span className="section-price-tag down" style={{top: '25%', right: '18%', animationDelay: '1.8s'}}>-3.2%</span>
          <span className="section-price-tag neutral" style={{bottom: '30%', left: '15%', animationDelay: '2.8s'}}>+1.8%</span>
          <span className="section-price-tag up" style={{bottom: '20%', right: '20%', animationDelay: '3.8s'}}>+5.6%</span>
          <span className="section-price-tag down" style={{top: '40%', left: '50%', animationDelay: '4.8s'}}>-1.5%</span>
          <span className="section-price-tag up" style={{bottom: '40%', right: '45%', animationDelay: '5.8s'}}>+9.1%</span>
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
              <span className="service-badge">Flexible Plans</span>
            </div>
            <h1 className="services-hero-title">Pricing</h1>
            <p className="services-hero-subtitle">Choose a plan that matches your trading stage</p>
            <div className="services-hero-line"></div>
          </div>
        </div>
      </section>

      {/* Pricing Plans Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title text-center scroll-animate stagger-1">Choose Your Plan</h2>
            <p className="section-description text-center scroll-animate stagger-2">Select the perfect plan for your trading journey</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {/* Starter Plan */}
            <div className="pricing-card scroll-animate stagger-3" style={{background: 'linear-gradient(135deg, #ffffff, rgba(27, 33, 89, 0.02))', padding: '2.5rem', borderRadius: '1.5rem', boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)', textAlign: 'center', transition: 'all 0.4s ease', border: '2px solid rgba(203, 19, 55, 0.1)', position: 'relative', overflow: 'hidden'}}>
              <div style={{fontSize: '0.85rem', fontWeight: '700', color: '#1b2159', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem'}}>Starter</div>
              <div style={{fontSize: '3rem', fontWeight: '900', color: '#cb1337', marginBottom: '0.5rem'}}>$99</div>
              <div style={{fontSize: '0.95rem', color: '#6b7280', marginBottom: '1.5rem'}}>per month</div>
              <p style={{fontSize: '0.9rem', color: '#4b5563', marginBottom: '2rem', fontStyle: 'italic', lineHeight: '1.6'}}>
                Best for beginners and rebuilding fundamentals.
              </p>
              <ul style={{listStyle: 'none', padding: 0, marginBottom: '2rem', textAlign: 'left'}}>
                <li style={{padding: '0.75rem 0', color: '#4b5563', display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                  <span style={{color: '#cb1337', fontWeight: '700', fontSize: '1.25rem'}}>✓</span>
                  Market fundamentals education
                </li>
                <li style={{padding: '0.75rem 0', color: '#4b5563', display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                  <span style={{color: '#cb1337', fontWeight: '700', fontSize: '1.25rem'}}>✓</span>
                  Technical analysis basics
                </li>
                <li style={{padding: '0.75rem 0', color: '#4b5563', display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                  <span style={{color: '#cb1337', fontWeight: '700', fontSize: '1.25rem'}}>✓</span>
                  Risk management training
                </li>
                <li style={{padding: '0.75rem 0', color: '#4b5563', display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                  <span style={{color: '#cb1337', fontWeight: '700', fontSize: '1.25rem'}}>✓</span>
                  Trading routine templates
                </li>
                <li style={{padding: '0.75rem 0', color: '#4b5563', display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                  <span style={{color: '#cb1337', fontWeight: '700', fontSize: '1.25rem'}}>✓</span>
                  Community access
                </li>
              </ul>
              <button 
                onClick={() => openModal('Start Starter Plan')}
                style={{width: '100%', padding: '1rem 2rem', fontSize: '1.1rem', fontWeight: '700', color: '#ffffff', background: 'linear-gradient(135deg, #1b2159, #0f1338)', border: 'none', borderRadius: '0.75rem', cursor: 'pointer', transition: 'all 0.3s ease', boxShadow: '0 8px 25px rgba(27, 33, 89, 0.3)'}}
              >
                Start Starter
              </button>
            </div>

            {/* Pro Plan - Featured */}
            <div className="pricing-card scroll-animate stagger-4" style={{background: 'linear-gradient(135deg, #ffffff, rgba(203, 19, 55, 0.05))', padding: '2.5rem', borderRadius: '1.5rem', boxShadow: '0 20px 60px rgba(203, 19, 55, 0.3)', textAlign: 'center', transition: 'all 0.4s ease', border: '3px solid #cb1337', position: 'relative', overflow: 'hidden', transform: 'translateY(-10px) scale(1.05)'}}>
              <div style={{position: 'absolute', top: '20px', right: '-35px', background: 'linear-gradient(135deg, #cb1337, #a00f2b)', color: '#ffffff', fontSize: '0.7rem', fontWeight: '700', padding: '0.5rem 3rem', transform: 'rotate(45deg)', boxShadow: '0 4px 15px rgba(203, 19, 55, 0.4)', zIndex: 10}}>MOST POPULAR</div>
              <div style={{fontSize: '0.85rem', fontWeight: '700', color: '#cb1337', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem'}}>Professional</div>
              <div style={{fontSize: '3.5rem', fontWeight: '900', color: '#cb1337', marginBottom: '0.5rem'}}>$199</div>
              <div style={{fontSize: '0.95rem', color: '#6b7280', marginBottom: '1.5rem'}}>per month</div>
              <p style={{fontSize: '0.9rem', color: '#4b5563', marginBottom: '2rem', fontStyle: 'italic', lineHeight: '1.6'}}>
                For traders who want routine + structured trade ideas.
              </p>
              <ul style={{listStyle: 'none', padding: 0, marginBottom: '2rem', textAlign: 'left'}}>
                <li style={{padding: '0.75rem 0', color: '#4b5563', display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                  <span style={{color: '#cb1337', fontWeight: '700', fontSize: '1.25rem'}}>✓</span>
                  Everything in Starter
                </li>
                <li style={{padding: '0.75rem 0', color: '#4b5563', display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                  <span style={{color: '#cb1337', fontWeight: '700', fontSize: '1.25rem'}}>✓</span>
                  Weekly trade signals
                </li>
                <li style={{padding: '0.75rem 0', color: '#4b5563', display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                  <span style={{color: '#cb1337', fontWeight: '700', fontSize: '1.25rem'}}>✓</span>
                  Market analysis reports
                </li>
                <li style={{padding: '0.75rem 0', color: '#4b5563', display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                  <span style={{color: '#cb1337', fontWeight: '700', fontSize: '1.25rem'}}>✓</span>
                  Setup explanations
                </li>
                <li style={{padding: '0.75rem 0', color: '#4b5563', display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                  <span style={{color: '#cb1337', fontWeight: '700', fontSize: '1.25rem'}}>✓</span>
                  Risk management notes
                </li>
                <li style={{padding: '0.75rem 0', color: '#4b5563', display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                  <span style={{color: '#cb1337', fontWeight: '700', fontSize: '1.25rem'}}>✓</span>
                  Priority support
                </li>
              </ul>
              <button 
                onClick={() => openModal('Go Pro Plan')}
                style={{width: '100%', padding: '1rem 2rem', fontSize: '1.1rem', fontWeight: '700', color: '#ffffff', background: 'linear-gradient(135deg, #cb1337, #a00f2b)', border: 'none', borderRadius: '0.75rem', cursor: 'pointer', transition: 'all 0.3s ease', boxShadow: '0 10px 30px rgba(203, 19, 55, 0.4)'}}
              >
                Go Pro
              </button>
            </div>

            {/* Premium Plan */}
            <div className="pricing-card scroll-animate stagger-5" style={{background: 'linear-gradient(135deg, #ffffff, rgba(27, 33, 89, 0.02))', padding: '2.5rem', borderRadius: '1.5rem', boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)', textAlign: 'center', transition: 'all 0.4s ease', border: '2px solid rgba(203, 19, 55, 0.1)', position: 'relative', overflow: 'hidden'}}>
              <div style={{fontSize: '0.85rem', fontWeight: '700', color: '#1b2159', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem'}}>Premium</div>
              <div style={{fontSize: '3rem', fontWeight: '900', color: '#cb1337', marginBottom: '0.5rem'}}>$399</div>
              <div style={{fontSize: '0.95rem', color: '#6b7280', marginBottom: '1.5rem'}}>per month</div>
              <p style={{fontSize: '0.9rem', color: '#4b5563', marginBottom: '2rem', fontStyle: 'italic', lineHeight: '1.6'}}>
                For traders who want direct support and deeper review.
              </p>
              <ul style={{listStyle: 'none', padding: 0, marginBottom: '2rem', textAlign: 'left'}}>
                <li style={{padding: '0.75rem 0', color: '#4b5563', display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                  <span style={{color: '#cb1337', fontWeight: '700', fontSize: '1.25rem'}}>✓</span>
                  Everything in Pro
                </li>
                <li style={{padding: '0.75rem 0', color: '#4b5563', display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                  <span style={{color: '#cb1337', fontWeight: '700', fontSize: '1.25rem'}}>✓</span>
                  Portfolio guidance
                </li>
                <li style={{padding: '0.75rem 0', color: '#4b5563', display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                  <span style={{color: '#cb1337', fontWeight: '700', fontSize: '1.25rem'}}>✓</span>
                  Personal consultation calls
                </li>
                <li style={{padding: '0.75rem 0', color: '#4b5563', display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                  <span style={{color: '#cb1337', fontWeight: '700', fontSize: '1.25rem'}}>✓</span>
                  Custom trading plan
                </li>
                <li style={{padding: '0.75rem 0', color: '#4b5563', display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                  <span style={{color: '#cb1337', fontWeight: '700', fontSize: '1.25rem'}}>✓</span>
                  Trade review sessions
                </li>
                <li style={{padding: '0.75rem 0', color: '#4b5563', display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                  <span style={{color: '#cb1337', fontWeight: '700', fontSize: '1.25rem'}}>✓</span>
                  Direct expert access
                </li>
              </ul>
              <button 
                onClick={() => openModal('Talk to Us Premium')}
                style={{width: '100%', padding: '1rem 2rem', fontSize: '1.1rem', fontWeight: '700', color: '#ffffff', background: 'linear-gradient(135deg, #1b2159, #0f1338)', border: 'none', borderRadius: '0.75rem', cursor: 'pointer', transition: 'all 0.3s ease', boxShadow: '0 8px 25px rgba(27, 33, 89, 0.3)'}}
              >
                Talk to Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Plan Comparison Section */}
      <section className="main-services-section">
        <div className="container-custom">
          <div className="section-header text-center scroll-animate">
            <h2 className="section-title">Plan Comparison</h2>
            <p className="section-description">See what's included in each plan</p>
          </div>

          <div className="comparison-table scroll-animate" style={{marginTop: '3rem'}}>
            <div className="comparison-wrapper" style={{background: '#ffffff', borderRadius: '1.5rem', boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1)', overflow: 'hidden'}}>
              <div className="comparison-header" style={{display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', padding: '1.5rem 2rem', background: 'linear-gradient(135deg, #1b2159, #0f1338)', color: '#ffffff', fontWeight: '700'}}>
                <div>Features</div>
                <div style={{textAlign: 'center'}}>Starter</div>
                <div style={{textAlign: 'center'}}>Pro</div>
                <div style={{textAlign: 'center'}}>Premium</div>
              </div>
              
              <div className="comparison-row" style={{display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', padding: '1rem 2rem', borderBottom: '1px solid rgba(27, 33, 89, 0.1)'}}>
                <div style={{fontWeight: '600', color: '#1b2159'}}>Market Education</div>
                <div style={{textAlign: 'center', color: '#22c55e'}}>✓</div>
                <div style={{textAlign: 'center', color: '#22c55e'}}>✓</div>
                <div style={{textAlign: 'center', color: '#22c55e'}}>✓</div>
              </div>
              
              <div className="comparison-row" style={{display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', padding: '1rem 2rem', borderBottom: '1px solid rgba(27, 33, 89, 0.1)'}}>
                <div style={{fontWeight: '600', color: '#1b2159'}}>Trade Signals</div>
                <div style={{textAlign: 'center', color: '#ef4444'}}>✗</div>
                <div style={{textAlign: 'center', color: '#22c55e'}}>✓</div>
                <div style={{textAlign: 'center', color: '#22c55e'}}>✓</div>
              </div>
              
              <div className="comparison-row" style={{display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', padding: '1rem 2rem', borderBottom: '1px solid rgba(27, 33, 89, 0.1)'}}>
                <div style={{fontWeight: '600', color: '#1b2159'}}>Personal Consultation</div>
                <div style={{textAlign: 'center', color: '#ef4444'}}>✗</div>
                <div style={{textAlign: 'center', color: '#ef4444'}}>✗</div>
                <div style={{textAlign: 'center', color: '#22c55e'}}>✓</div>
              </div>
              
              <div className="comparison-row" style={{display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', padding: '1rem 2rem', borderBottom: '1px solid rgba(27, 33, 89, 0.1)'}}>
                <div style={{fontWeight: '600', color: '#1b2159'}}>Priority Support</div>
                <div style={{textAlign: 'center', color: '#ef4444'}}>✗</div>
                <div style={{textAlign: 'center', color: '#22c55e'}}>✓</div>
                <div style={{textAlign: 'center', color: '#22c55e'}}>✓</div>
              </div>
              
              <div className="comparison-row" style={{display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', padding: '1rem 2rem'}}>
                <div style={{fontWeight: '600', color: '#1b2159'}}>Direct Expert Access</div>
                <div style={{textAlign: 'center', color: '#ef4444'}}>✗</div>
                <div style={{textAlign: 'center', color: '#ef4444'}}>✗</div>
                <div style={{textAlign: 'center', color: '#22c55e'}}>✓</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Breakdown */}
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
            <h2 className="section-title text-center scroll-animate stagger-1">What You Get</h2>
            <p className="section-description text-center scroll-animate stagger-2">Comprehensive trading education and support</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            <div className="testimonial-card scroll-animate stagger-3">
              <div className="testimonial-author mb-4">
                <div className="author-avatar">📚</div>
                <div>
                  <h4 className="author-name">Market Fundamentals</h4>
                  <p className="author-role">Education</p>
                </div>
              </div>
              <p className="testimonial-text">Learn forex basics, technical analysis, and risk management through structured courses and templates.</p>
            </div>

            <div className="testimonial-card scroll-animate stagger-4">
              <div className="testimonial-author mb-4">
                <div className="author-avatar">📈</div>
                <div>
                  <h4 className="author-name">Trade Insights</h4>
                  <p className="author-role">Signals</p>
                </div>
              </div>
              <p className="testimonial-text">Weekly trade signals with detailed setup explanations and risk management notes for better execution.</p>
            </div>

            <div className="testimonial-card scroll-animate stagger-5">
              <div className="testimonial-author mb-4">
                <div className="author-avatar">🎯</div>
                <div>
                  <h4 className="author-name">Personal Support</h4>
                  <p className="author-role">Guidance</p>
                </div>
              </div>
              <p className="testimonial-text">One-on-one consultation calls, custom trading plans, and direct access to trading experts.</p>
            </div>

            <div className="testimonial-card scroll-animate stagger-6">
              <div className="testimonial-author mb-4">
                <div className="author-avatar">👥</div>
                <div>
                  <h4 className="author-name">Trader Network</h4>
                  <p className="author-role">Community</p>
                </div>
              </div>
              <p className="testimonial-text">Join a community of like-minded traders sharing experiences, strategies, and market insights.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white scroll-animate">
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title text-center scroll-animate stagger-1">Frequently Asked Questions</h2>
            <p className="section-description text-center scroll-animate stagger-2">Everything you need to know about our pricing</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            <div className="testimonial-card scroll-animate stagger-3">
              <div className="testimonial-author mb-4">
                <div className="author-avatar">❓</div>
                <div>
                  <h4 className="author-name">Can I change plans later?</h4>
                  <p className="author-role">Plan Flexibility</p>
                </div>
              </div>
              <p className="testimonial-text">Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the next billing cycle.</p>
            </div>

            <div className="testimonial-card scroll-animate stagger-4">
              <div className="testimonial-author mb-4">
                <div className="author-avatar">💳</div>
                <div>
                  <h4 className="author-name">Payment methods accepted?</h4>
                  <p className="author-role">Payment Options</p>
                </div>
              </div>
              <p className="testimonial-text">We accept all major credit cards, PayPal, and bank transfers for annual subscriptions.</p>
            </div>

            <div className="testimonial-card scroll-animate stagger-5">
              <div className="testimonial-author mb-4">
                <div className="author-avatar">🔄</div>
                <div>
                  <h4 className="author-name">Is there a free trial?</h4>
                  <p className="author-role">Trial Period</p>
                </div>
              </div>
              <p className="testimonial-text">Yes, we offer a 7-day free trial for the Pro plan so you can experience our trade signals and analysis.</p>
            </div>

            <div className="testimonial-card scroll-animate stagger-6">
              <div className="testimonial-author mb-4">
                <div className="author-avatar">📞</div>
                <div>
                  <h4 className="author-name">How does support work?</h4>
                  <p className="author-role">Support Levels</p>
                </div>
              </div>
              <p className="testimonial-text">Starter gets community support, Pro gets priority email support, Premium gets direct expert access.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="services-cta-section">
        <div className="services-cta-content">
          <h2 className="services-cta-title">Not sure which plan is right for you?</h2>
          <p className="services-cta-text">Talk to our experts to find the perfect plan for your trading goals</p>
          <div className="services-cta-buttons">
            <button 
              onClick={() => openModal('Talk to Expert')}
              className="services-cta-btn primary"
            >
              Talk to an Expert
            </button>
            <button 
              onClick={() => openModal('Start Free Trial')}
              className="services-cta-btn secondary"
            >
              Start Free Trial
            </button>
          </div>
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

export default Pricing;