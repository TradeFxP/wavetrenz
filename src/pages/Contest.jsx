import { useEffect, useState } from 'react';
import FooterSection from '../components/FooterSection';
import Modal from '../components/Modal';

function Contest() {
  const [timeLeft, setTimeLeft] = useState({
    days: 15,
    hours: 8,
    minutes: 42,
    seconds: 30
  });

  const [modalState, setModalState] = useState({
    isOpen: false,
    type: 'contest'
  });

  const openModal = (type) => {
    setModalState({ isOpen: true, type });
  };

  const closeModal = () => {
    setModalState({ isOpen: false, type: 'contest' });
  };

  useEffect(() => {
    // Countdown timer
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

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

    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="contest-page">
      {/* Hero Section */}
      <section className="contest-hero-section">
        <div className="trading-chart-bg"></div>
        <div className="contest-hero-overlay"></div>
        
        {/* Animated Elements */}
        <div className="hero-candle hero-candle-1"></div>
        <div className="hero-candle hero-candle-2"></div>
        <div className="hero-candle hero-candle-3"></div>
        <div className="hero-candle hero-candle-4"></div>
        
        <div className="hero-price-tag hero-price-1">+15.8%</div>
        <div className="hero-price-tag hero-price-2">-4.2%</div>
        <div className="hero-price-tag hero-price-3">+22.5%</div>
        
        <div className="hero-glow hero-glow-1"></div>
        <div className="hero-glow hero-glow-2"></div>
        
        <div className="container-custom">
          <div className="contest-hero-content scroll-animate">
            <div className="contest-hero-badge">🏆 LIVE TRADING CONTEST</div>
            <h1 className="contest-hero-title">Win Big with WaveTrendZ</h1>
            <p className="contest-hero-subtitle">Trade, Compete & Win Amazing Prizes Worth $50,000</p>
            
            {/* Quick Info Stats */}
            <div className="contest-quick-stats">
              <div className="quick-stat-item">
                <div className="quick-stat-value">$50,000</div>
                <div className="quick-stat-label">Prize Pool</div>
              </div>
              <div className="quick-stat-divider"></div>
              <div className="quick-stat-item">
                <div className="quick-stat-value">30 Days</div>
                <div className="quick-stat-label">Duration</div>
              </div>
              <div className="quick-stat-divider"></div>
              <div className="quick-stat-item">
                <div className="quick-stat-value">2,847+</div>
                <div className="quick-stat-label">Participants</div>
              </div>
            </div>
            
            {/* Countdown Timer */}
            <div className="contest-countdown">
              <div className="countdown-item">
                <div className="countdown-number">{timeLeft.days}</div>
                <div className="countdown-label">Days</div>
              </div>
              <div className="countdown-separator">:</div>
              <div className="countdown-item">
                <div className="countdown-number">{String(timeLeft.hours).padStart(2, '0')}</div>
                <div className="countdown-label">Hours</div>
              </div>
              <div className="countdown-separator">:</div>
              <div className="countdown-item">
                <div className="countdown-number">{String(timeLeft.minutes).padStart(2, '0')}</div>
                <div className="countdown-label">Minutes</div>
              </div>
              <div className="countdown-separator">:</div>
              <div className="countdown-item">
                <div className="countdown-number">{String(timeLeft.seconds).padStart(2, '0')}</div>
                <div className="countdown-label">Seconds</div>
              </div>
            </div>
            
            <button className="contest-hero-btn" onClick={() => openModal('contest')}>
              <span>Join Contest Now</span>
              <svg className="btn-icon" width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Contest Info */}
      <section className="contest-info-section scroll-animate">
        <div className="container-custom">
          <div className="contest-info-grid">
            <div className="contest-info-card scroll-animate stagger-1">
              <div className="contest-info-icon">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="contest-info-title">Total Prize Pool</h3>
              <p className="contest-info-value">$50,000</p>
            </div>

            <div className="contest-info-card scroll-animate stagger-2">
              <div className="contest-info-icon">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="contest-info-title">Participants</h3>
              <p className="contest-info-value">2,847</p>
            </div>

            <div className="contest-info-card scroll-animate stagger-3">
              <div className="contest-info-icon">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="contest-info-title">Duration</h3>
              <p className="contest-info-value">30 Days</p>
            </div>

            <div className="contest-info-card scroll-animate stagger-4">
              <div className="contest-info-icon">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3 className="contest-info-title">Entry Fee</h3>
              <p className="contest-info-value">FREE</p>
            </div>
          </div>
        </div>
      </section>

      {/* Prizes */}
      <section className="contest-prizes-section scroll-animate">
        <div className="container-custom">
          <h2 className="section-title text-center">Prize Distribution</h2>
          <p className="section-subtitle text-center">Top performers will receive incredible rewards</p>
          
          <div className="prizes-grid">
            {/* 1st Place */}
            <div className="prize-card prize-gold scroll-animate stagger-1">
              <div className="prize-crown">👑</div>
              <div className="prize-position">1st Place</div>
              <div className="prize-amount">$25,000</div>
              <ul className="prize-extras">
                <li>🏆 Championship Trophy</li>
                <li>🎖️ Premium Account (1 Year)</li>
                <li>📱 Latest Trading Gadgets</li>
                <li>🎓 Advanced Mentorship</li>
              </ul>
            </div>

            {/* 2nd Place */}
            <div className="prize-card prize-silver scroll-animate stagger-2">
              <div className="prize-crown">🥈</div>
              <div className="prize-position">2nd Place</div>
              <div className="prize-amount">$15,000</div>
              <ul className="prize-extras">
                <li>🏆 Runner-up Trophy</li>
                <li>🎖️ Premium Account (6 Months)</li>
                <li>💻 Trading Laptop</li>
                <li>📚 Educational Resources</li>
              </ul>
            </div>

            {/* 3rd Place */}
            <div className="prize-card prize-bronze scroll-animate stagger-3">
              <div className="prize-crown">🥉</div>
              <div className="prize-position">3rd Place</div>
              <div className="prize-amount">$10,000</div>
              <ul className="prize-extras">
                <li>🏆 Third Place Trophy</li>
                <li>🎖️ Premium Account (3 Months)</li>
                <li>📱 Smart Watch</li>
                <li>📖 Trading Books Bundle</li>
              </ul>
            </div>
          </div>

          {/* Additional Prizes */}
          <div className="additional-prizes scroll-animate stagger-4">
            <h3 className="additional-title">4th - 10th Place Prizes</h3>
            <div className="additional-grid">
              <div className="additional-item">4th: $3,000 + Premium (2 Months)</div>
              <div className="additional-item">5th: $2,500 + Premium (1 Month)</div>
              <div className="additional-item">6th: $2,000 + Pro Tools</div>
              <div className="additional-item">7th: $1,500 + Trading Bundle</div>
              <div className="additional-item">8th: $1,000 + Course Access</div>
              <div className="additional-item">9th: $750 + Signals (3 Months)</div>
              <div className="additional-item">10th: $500 + Community VIP</div>
            </div>
          </div>
        </div>
      </section>

      {/* Leaderboard */}
      <section className="contest-leaderboard-section scroll-animate">
        <div className="container-custom">
          <h2 className="section-title text-center">Live Leaderboard</h2>
          <p className="section-subtitle text-center">Real-time rankings of top traders</p>
          
          <div className="leaderboard-container">
            <div className="leaderboard-table">
              <div className="leaderboard-header">
                <div className="lb-col-rank">Rank</div>
                <div className="lb-col-trader">Trader</div>
                <div className="lb-col-profit">Profit</div>
                <div className="lb-col-trades">Trades</div>
                <div className="lb-col-winrate">Win Rate</div>
              </div>
              
              {[
                { rank: 1, name: "TradeKing_77", profit: "+$12,450", trades: 156, winRate: "87.5%" },
                { rank: 2, name: "ForexMaster", profit: "+$11,200", trades: 142, winRate: "85.2%" },
                { rank: 3, name: "PipHunter", profit: "+$10,800", trades: 138, winRate: "84.1%" },
                { rank: 4, name: "TrendFollower", profit: "+$9,650", trades: 124, winRate: "82.8%" },
                { rank: 5, name: "ScalpPro", profit: "+$8,900", trades: 198, winRate: "79.3%" },
                { rank: 6, name: "SwingKing", profit: "+$8,500", trades: 115, winRate: "81.7%" },
                { rank: 7, name: "ChartMaster", profit: "+$7,850", trades: 132, winRate: "78.9%" },
                { rank: 8, name: "RiskManager", profit: "+$7,200", trades: 108, winRate: "80.5%" },
                { rank: 9, name: "BullTrader", profit: "+$6,800", trades: 145, winRate: "77.2%" },
                { rank: 10, name: "StrategyX", profit: "+$6,450", trades: 126, winRate: "76.8%" }
              ].map((trader, index) => (
                <div key={index} className={`leaderboard-row ${index < 3 ? 'top-three' : ''} scroll-animate stagger-${index + 1}`}>
                  <div className="lb-col-rank">
                    {trader.rank <= 3 ? (
                      <span className={`rank-badge rank-${trader.rank}`}>
                        {trader.rank === 1 ? '🥇' : trader.rank === 2 ? '🥈' : '🥉'}
                      </span>
                    ) : (
                      <span className="rank-number">#{trader.rank}</span>
                    )}
                  </div>
                  <div className="lb-col-trader">
                    <div className="trader-avatar">{trader.name.charAt(0)}</div>
                    <span className="trader-name">{trader.name}</span>
                  </div>
                  <div className="lb-col-profit profit-positive">{trader.profit}</div>
                  <div className="lb-col-trades">{trader.trades}</div>
                  <div className="lb-col-winrate">{trader.winRate}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How to Participate */}
      <section className="contest-steps-section scroll-animate">
        <div className="container-custom">
          <h2 className="section-title text-center">How to Participate</h2>
          <p className="section-subtitle text-center">Simple steps to join the contest</p>
          
          <div className="contest-steps-grid">
            <div className="contest-step scroll-animate stagger-1">
              <div className="step-number">1</div>
              <div className="step-icon">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
              </div>
              <h3 className="step-title">Register Account</h3>
              <p className="step-description">Create your free WaveTrendZ account in less than 2 minutes</p>
            </div>

            <div className="contest-step scroll-animate stagger-2">
              <div className="step-number">2</div>
              <div className="step-icon">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="step-title">Join Contest</h3>
              <p className="step-description">Click the "Join Contest" button and accept the terms</p>
            </div>

            <div className="contest-step scroll-animate stagger-3">
              <div className="step-number">3</div>
              <div className="step-icon">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="step-title">Start Trading</h3>
              <p className="step-description">Trade with your demo account and climb the leaderboard</p>
            </div>

            <div className="contest-step scroll-animate stagger-4">
              <div className="step-number">4</div>
              <div className="step-icon">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="step-title">Win Prizes</h3>
              <p className="step-description">Top 10 traders win amazing cash prizes and rewards</p>
            </div>
          </div>
        </div>
      </section>

      {/* Rules */}
      <section className="contest-rules-section scroll-animate">
        <div className="container-custom">
          <h2 className="section-title text-center">Contest Rules</h2>
          <div className="rules-content">
            <div className="rules-grid">
              <div className="rule-item scroll-animate stagger-1">
                <div className="rule-icon">✓</div>
                <p>Contest runs for 30 days from the start date</p>
              </div>
              <div className="rule-item scroll-animate stagger-2">
                <div className="rule-icon">✓</div>
                <p>All participants start with $10,000 virtual capital</p>
              </div>
              <div className="rule-item scroll-animate stagger-3">
                <div className="rule-icon">✓</div>
                <p>Maximum leverage allowed is 1:100</p>
              </div>
              <div className="rule-item scroll-animate stagger-4">
                <div className="rule-icon">✓</div>
                <p>Winners determined by highest profit percentage</p>
              </div>
              <div className="rule-item scroll-animate stagger-5">
                <div className="rule-icon">✓</div>
                <p>Minimum 50 trades required for eligibility</p>
              </div>
              <div className="rule-item scroll-animate stagger-6">
                <div className="rule-icon">✓</div>
                <p>Fair trading practices must be followed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="contest-cta-section scroll-animate">
        <div className="container-custom">
          <div className="contest-cta-content">
            <h2 className="contest-cta-title">Don't Miss This Opportunity!</h2>
            <p className="contest-cta-text">Join thousands of traders competing for $50,000 in prizes</p>
            <button className="cta-button cta-primary cta-large" onClick={() => openModal('contest')}>Join Contest Now</button>
            <p className="contest-cta-note">No entry fee • No hidden costs • 100% Free to participate</p>
          </div>
        </div>
      </section>

      {/* Footer */}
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

export default Contest;
