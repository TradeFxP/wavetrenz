import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Modal from '../components/Modal'

function Home() {
  const [currentVideo, setCurrentVideo] = useState(0)
  const [modalState, setModalState] = useState({
    isOpen: false,
    type: 'general'
  })

  const openModal = (type) => {
    setModalState({ isOpen: true, type })
  }

  const closeModal = () => {
    setModalState({ isOpen: false, type: 'general' })
  }
  
  // Intersection Observer for scroll animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    }
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in')
        }
      })
    }, observerOptions)
    
    // Observe all elements with scroll-animate class
    const elements = document.querySelectorAll('.scroll-animate')
    elements.forEach(el => observer.observe(el))
    
    return () => observer.disconnect()
  }, [])
  
  // 3D Tilt effect for game cards
  useEffect(() => {
    const handleMouseMove = (e) => {
      const cards = document.querySelectorAll('.game-card')
      cards.forEach(card => {
        const rect = card.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        
        const centerX = rect.width / 2
        const centerY = rect.height / 2
        
        const rotateX = (y - centerY) / 10
        const rotateY = (centerX - x) / 10
        
        const inner = card.querySelector('.game-card-inner')
        if (inner && card.matches(':hover')) {
          inner.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
        }
      })
    }
    
    const handleMouseLeave = (e) => {
      const card = e.currentTarget
      const inner = card.querySelector('.game-card-inner')
      if (inner) {
        inner.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)'
      }
    }
    
    const cards = document.querySelectorAll('.game-card')
    cards.forEach(card => {
      card.addEventListener('mousemove', handleMouseMove)
      card.addEventListener('mouseleave', handleMouseLeave)
    })
    
    return () => {
      cards.forEach(card => {
        card.removeEventListener('mousemove', handleMouseMove)
        card.removeEventListener('mouseleave', handleMouseLeave)
      })
    }
  }, [])
  
  // FAQ Toggle functionality
  const handleFAQToggle = (index) => {
    const faqItems = document.querySelectorAll('.faq-item')
    const currentItem = faqItems[index]
    
    // Close all other FAQ items
    faqItems.forEach((item, i) => {
      if (i !== index) {
        item.classList.remove('active')
      }
    })
    
    // Toggle current item
    currentItem.classList.toggle('active')
  }
  
  // Trading related videos array
  const videos = [
    {
      url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      title: "Learn. Understand. Grow.",
      subtitle: "Financial Markets With WaveTrendZ",
      description: "WaveTrendZ helps you understand forex and financial markets with simple learning, practical insights, and market awareness."
    },
    {
      url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
      title: "Build Skills. Trade Smarter.",
      subtitle: "Master Trading With WaveTrendZ",
      description: "Where market knowledge comes first - develop confidence, understand market behavior, and make informed decisions."
    },
    {
      url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
      title: "Learning Markets the Right Way",
      subtitle: "Your Journey With WaveTrendZ",
      description: "Practical learning, real insights, and comprehensive tools to support your trading education journey."
    }
  ]
  
  // Change video every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentVideo((prev) => (prev + 1) % videos.length)
    }, 10000) // 10 seconds
    
    return () => clearInterval(interval)
  }, [videos.length])
  
  return (
    <div className="bg-white">
      {/* Hero Section with Video Background */}
      <section className="hero-video-section">
        <div className="hero-video-container">
          {/* Multiple Videos with Transitions */}
          {videos.map((video, index) => (
            <video 
              key={index}
              className={`hero-video ${currentVideo === index ? 'active' : ''}`}
              autoPlay 
              loop 
              muted 
              playsInline
              preload="auto"
              webkit-playsinline="true"
            >
              <source src={video.url} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          ))}
          
          {/* Overlay */}
          <div className="hero-overlay"></div>
          
          {/* Content with Dynamic Text */}
          <div className="hero-content">
            <div className="container-custom">
              <div className="hero-text-content">
                {/* Animated Particles Background */}
                <div className="particles-container">
                  {[...Array(20)].map((_, i) => (
                    <div key={i} className="particle" style={{
                      left: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 3}s`,
                      animationDuration: `${3 + Math.random() * 4}s`
                    }}></div>
                  ))}
                </div>
                
                <p className="hero-subtitle animate-slideInLeft">
                  <span className="glitch-text">WaveTrendZ</span> TRADING EDUCATION
                </p>
                
                <h1 className="hero-main-title animate-bounceIn animation-delay-200">
                  {videos[currentVideo].title.split(' ').map((word, i) => (
                    <span key={i} className="word-reveal" style={{animationDelay: `${0.2 + i * 0.1}s`}}>
                      {word}{' '}
                    </span>
                  ))}
                </h1>
                
                <h2 className="hero-secondary-title animate-fadeInScale animation-delay-400">
                  {videos[currentVideo].subtitle.split('WaveTrendZ').map((part, i, arr) => (
                    <span key={i}>
                      {part}
                      {i < arr.length - 1 && <span className="text-highlight-red pulse-text">WaveTrendZ</span>}
                    </span>
                  ))}
                </h2>
                
                <p className="hero-description animate-slideInRight animation-delay-600">
                  {videos[currentVideo].description}
                </p>
                
                {/* Animated CTA Buttons */}
                <div className="hero-buttons animate-fadeInUp animation-delay-800">
                  <button className="btn-primary btn-3d">
                    <span>Start Learning</span>
                    <div className="btn-shine"></div>
                  </button>
                  <button className="btn-outline btn-magnetic">
                    <span>Explore More</span>
                    <svg className="btn-arrow" width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M10 4L16 10L10 16M4 10H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
                
                {/* Video Indicators with Animation */}
                <div className="video-indicators">
                  {videos.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentVideo(index)}
                      className={`indicator ${currentVideo === index ? 'active' : ''}`}
                      aria-label={`Switch to video ${index + 1}`}
                    >
                      <div className="indicator-progress"></div>
                      <div className="indicator-glow"></div>
                    </button>
                  ))}
                </div>
                
                {/* Floating Stats */}
                <div className="floating-stats">
                  <div className="stat-card animate-float" style={{animationDelay: '0s'}}>
                    <div className="stat-number">10K+</div>
                    <div className="stat-label text-white">Active Traders</div>
                  </div>
                  <div className="stat-card animate-float" style={{animationDelay: '0.3s'}}>
                    <div className="stat-number">50K+</div>
                    <div className="stat-label text-white">Training Hours Delivered</div>
                  </div>
                  <div className="stat-card animate-float" style={{animationDelay: '0.6s'}}>
                    <div className="stat-number">24/7</div>
                    <div className="stat-label text-white">Trading Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learn Trade Earn Hero Section */}
      <section className="learn-trade-earn-section">
        <div className="trading-chart-bg"></div>
        <div className="learn-trade-overlay"></div>
        
        {/* Background Glowing Orbs - Same as Footer */}
        <div className="learn-glow-orbs">
          <div className="learn-glow-orb orb-1"></div>
          <div className="learn-glow-orb orb-2"></div>
          <div className="learn-glow-orb orb-3"></div>
        </div>
        
        {/* Animated Trading Candlesticks - Same as Footer */}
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
        
        {/* Floating Price Tags - Same as Footer */}
        <div className="section-price-tags" style={{zIndex: 3}}>
          <span className="section-price-tag up" style={{top: '20%', left: '12%', animationDelay: '0s'}}>+2.8%</span>
          <span className="section-price-tag down" style={{top: '35%', right: '15%', animationDelay: '1.8s'}}>-1.5%</span>
          <span className="section-price-tag up" style={{top: '50%', left: '25%', animationDelay: '3.6s'}}>+4.2%</span>
          <span className="section-price-tag neutral" style={{top: '25%', left: '8%', animationDelay: '5.4s'}}>LIVE</span>
          <span className="section-price-tag up" style={{bottom: '40%', right: '25%', animationDelay: '4.2s'}}>+15%</span>
          <span className="section-price-tag down" style={{bottom: '10%', left: '2%', animationDelay: '6s'}}>JOIN NOW</span>
        </div>
        
        {/* Animated elements */}
        <div className="learn-floating-elements">
          <div className="float-element element-1">+2.45%</div>
          <div className="float-element element-2">$1,245</div>
          <div className="float-element element-3">EUR/USD</div>
          <div className="float-element element-4">BUY</div>
        </div>
        
        <div className="container mx-auto px-6">
          <div className="learn-content-wrapper">
            <div className="learn-content">
              <div className="learn-badges">
                <span className="learn-badge">Learn</span>
                <span className="learn-badge">Trade</span>
                <span className="learn-badge">Earn</span>
              </div>
              
              <h1 className="learn-main-title scroll-animate stagger-1">
                Trade smarter with <span className="text-highlight">structure</span>—not noise.
              </h1>
              
              <p className="learn-subtitle scroll-animate stagger-2">
                Learn the market, build a plan, and stay consistent with WaveTrendZ.
              </p>
              
              <div className="learn-cta-buttons scroll-animate stagger-3">
                <button className="learn-btn primary" onClick={() => openModal('general')}>
                  <span>Get Started</span>
                  <div className="btn-glow"></div>
                </button>
                <button className="learn-btn secondary" onClick={() => openModal('call')}>
                  <span>Talk to an Expert</span>
                  <svg className="btn-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 4L16 10L10 16M4 10H16" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </button>
              </div>
              
              <div className="learn-features scroll-animate stagger-4">
                <div className="feature-item">
                  <div className="feature-icon-wrapper">
                    <div className="feature-icon">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                        <path d="M9 7h6M9 11h6M9 15h4"/>
                      </svg>
                    </div>
                    <div className="feature-icon-glow"></div>
                  </div>
                  <span className="feature-label">Education</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon-wrapper">
                    <div className="feature-icon">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 3v18h18"/>
                        <path d="M18 17V9"/>
                        <path d="M13 17V5"/>
                        <path d="M8 17v-3"/>
                      </svg>
                    </div>
                    <div className="feature-icon-glow"></div>
                  </div>
                  <span className="feature-label">Market Insights</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon-wrapper">
                    <div className="feature-icon">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                        <circle cx="12" cy="14" r="2"/>
                      </svg>
                    </div>
                    <div className="feature-icon-glow"></div>
                  </div>
                  <span className="feature-label">Portfolio Guidance</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon-wrapper">
                    <div className="feature-icon">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
                      </svg>
                    </div>
                    <div className="feature-icon-glow"></div>
                  </div>
                  <span className="feature-label">Trading Tools</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why WaveTrendZ Section */}
      <section className="why-wavetrendz-section scroll-animate">
        <div className="container mx-auto px-6">
          <div className="section-header text-center">
            <h2 className="section-title">Why WaveTrendZ</h2>
            <p className="section-subtitle">A simple system for traders who want clarity</p>
            <div className="title-underline"></div>
          </div>
          
          <div className="why-grid">
            <div className="why-card scroll-animate stagger-1">
              <div className="why-icon">
                <div className="icon-glow"></div>
                📖
              </div>
              <h3 className="why-title">Learn</h3>
              <p className="why-desc">Step-by-step market education built for real trading decisions</p>
            </div>
            
            <div className="why-card scroll-animate stagger-2">
              <div className="why-icon">
                <div className="icon-glow"></div>
                📋
              </div>
              <h3 className="why-title">Plan</h3>
              <p className="why-desc">Structured analysis and trade ideas to reduce guesswork</p>
            </div>
            
            <div className="why-card scroll-animate stagger-3">
              <div className="why-icon">
                <div className="icon-glow"></div>
                ⚡
              </div>
              <h3 className="why-title">Execute</h3>
              <p className="why-desc">Tools and routines that help you stay consistent</p>
            </div>
            
            <div className="why-card scroll-animate stagger-4">
              <div className="why-icon">
                <div className="icon-glow"></div>
                📈
              </div>
              <h3 className="why-title">Improve</h3>
              <p className="why-desc">Track progress and refine your approach</p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="what-we-do-section scroll-animate">
        <div className="services-bg-elements">
          <div className="bg-candle bg-candle-1"></div>
          <div className="bg-candle bg-candle-2"></div>
          <div className="bg-candle bg-candle-3"></div>
        </div>
        
        <div className="container mx-auto px-6">
          <div className="section-header text-center">
            <h2 className="section-title">What we do</h2>
            <div className="title-underline"></div>
          </div>
          
          <div className="services-grid">
            <div className="service-card scroll-animate stagger-1">
              <div className="service-icon-wrapper">
                <div className="service-icon">💱</div>
                <div className="icon-pulse"></div>
              </div>
              <h3 className="service-title">Forex Education</h3>
              <p className="service-desc">Learn Forex the right way—simple, practical, repeatable training for all levels.</p>
            </div>
            
            <div className="service-card scroll-animate stagger-2">
              <div className="service-icon-wrapper">
                <div className="service-icon">💡</div>
                <div className="icon-pulse"></div>
              </div>
              <h3 className="service-title">Trading Tips</h3>
              <p className="service-desc">Daily insights that keep you aligned with the market—focused on risk, timing, and execution.</p>
            </div>
            
            <div className="service-card scroll-animate stagger-3">
              <div className="service-icon-wrapper">
                <div className="service-icon">💰</div>
                <div className="icon-pulse"></div>
              </div>
              <h3 className="service-title">Fund Management</h3>
              <p className="service-desc">Professional trading support with disciplined risk management and transparent reporting.</p>
            </div>
            
            <div className="service-card scroll-animate stagger-4">
              <div className="service-icon-wrapper">
                <div className="service-icon">🤖</div>
                <div className="icon-pulse"></div>
              </div>
              <h3 className="service-title">Strategy Building EA</h3>
              <p className="service-desc">Turn your trading idea into a rule-based automated system with clear risk controls.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Journey Steps Section */}
      <section className="journey-steps-section scroll-animate">
        <div className="journey-bg-overlay"></div>
        
        <div className="container mx-auto px-6">
          <div className="section-header text-center">
            <h2 className="section-title">Your journey in 3 steps</h2>
            <div className="title-underline"></div>
          </div>
          
          <div className="journey-grid">
            <div className="journey-step scroll-animate stagger-1">
              <div className="step-number">01</div>
              <div className="step-content">
                <h3 className="step-title">Start with a quick call</h3>
                <p className="step-desc">We understand your level + goals</p>
              </div>
              <div className="step-connector"></div>
            </div>
            
            <div className="journey-step scroll-animate stagger-2">
              <div className="step-number">02</div>
              <div className="step-content">
                <h3 className="step-title">Choose your path</h3>
                <p className="step-desc">Education / Insights / Portfolio guidance</p>
              </div>
              <div className="step-connector"></div>
            </div>
            
            <div className="journey-step scroll-animate stagger-3">
              <div className="step-number">03</div>
              <div className="step-content">
                <h3 className="step-title">Follow a weekly routine</h3>
                <p className="step-desc">Plan → execute → review</p>
              </div>
            </div>
          </div>
          
          <div className="journey-cta text-center scroll-animate stagger-4">
            <button className="journey-btn" onClick={() => openModal('call')}>
              <span>Book a Call</span>
              <div className="btn-ripple"></div>
            </button>
          </div>
        </div>
      </section>

      {/* Contest Teaser Section */}
      <section className="contest-teaser-section scroll-animate">
        <div className="contest-bg-effects">
          <div className="contest-orb contest-orb-1"></div>
          <div className="contest-orb contest-orb-2"></div>
        </div>
        
        <div className="container mx-auto px-6">
          <div className="contest-content text-center">
            <h2 className="contest-title scroll-animate stagger-1">
              Prove your skills in our <span className="text-highlight">Demo Trading Contest</span>
            </h2>
            <p className="contest-subtitle scroll-animate stagger-2">
              Join our contest experience and level up through structured trading challenges.
            </p>
            <button className="contest-cta-btn scroll-animate stagger-3" onClick={() => openModal('contest')}>
              <span>Join the Contest</span>
              <div className="btn-glow"></div>
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 scroll-animate trading-section">
        {/* Animated Trading Candlesticks */}
        <div className="section-candles">
          <div className="section-candle" style={{left: '10%', animationDelay: '0s', height: '100px'}}></div>
          <div className="section-candle" style={{left: '25%', animationDelay: '0.5s', height: '130px'}}></div>
          <div className="section-candle" style={{left: '40%', animationDelay: '1s', height: '90px'}}></div>
          <div className="section-candle" style={{left: '55%', animationDelay: '1.5s', height: '120px'}}></div>
          <div className="section-candle" style={{left: '70%', animationDelay: '2s', height: '110px'}}></div>
          <div className="section-candle" style={{left: '85%', animationDelay: '2.5s', height: '95px'}}></div>
        </div>
        
        {/* Floating Price Tags */}
        <div className="section-price-tags">
          <span className="section-price-tag up" style={{top: '15%', left: '15%', animationDelay: '0s'}}>+2.5%</span>
          <span className="section-price-tag down" style={{top: '25%', right: '20%', animationDelay: '1s'}}>-1.2%</span>
          <span className="section-price-tag up" style={{bottom: '20%', left: '10%', animationDelay: '2s'}}>+3.8%</span>
          <span className="section-price-tag neutral" style={{bottom: '30%', right: '12%', animationDelay: '3s'}}>0.5%</span>
        </div>
        
        {/* Animated Trading Background */}
        <div className="trading-background">
          <div className="candle-pattern"></div>
          <div className="chart-grid"></div>
          <div className="price-lines"></div>
          <div className="floating-numbers">
            <span className="price-tag up">+2.5%</span>
            <span className="price-tag down">-1.2%</span>
            <span className="price-tag up">+3.8%</span>
            <span className="price-tag neutral">0.5%</span>
          </div>
        </div>
        
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title text-center scroll-animate stagger-1">What We Offer</h2>
            <p className="section-description text-center scroll-animate stagger-2">Comprehensive learning tools and resources for your trading journey</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {/* Game-Style Card 1 */}
            <div className="game-card scroll-animate stagger-3">
              <div className="game-card-glow"></div>
              <div className="game-card-inner">
                <div className="game-card-corner top-left"></div>
                <div className="game-card-corner top-right"></div>
                <div className="game-card-corner bottom-left"></div>
                <div className="game-card-corner bottom-right"></div>
                
                <div className="game-card-badge">THE EDUCATOR</div>
                
                <div className="game-card-icon-wrapper">
                  <div className="game-card-icon">
                    <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <div className="game-card-icon-glow"></div>
                </div>
                
                <h3 className="game-card-title">MARKET EDUCATION</h3>
                <div className="service-badge">✓ WE PROVIDE</div>
                
                <div className="game-card-abilities">
                  <div className="ability-item">
                    <span className="ability-key">📚</span>
                    <span className="ability-name">Forex Basics</span>
                  </div>
                  <div className="ability-item">
                    <span className="ability-key">📊</span>
                    <span className="ability-name">Chart Reading</span>
                  </div>
                  <div className="ability-item">
                    <span className="ability-key">📈</span>
                    <span className="ability-name">Price Action</span>
                  </div>
                </div>
                
                <p className="game-card-description">Master trading fundamentals with simple, practical learning designed for all skill levels.</p>
              </div>
            </div>

            {/* Game-Style Card 2 */}
            <div className="game-card scroll-animate stagger-4">
              <div className="game-card-glow"></div>
              <div className="game-card-inner">
                <div className="game-card-corner top-left"></div>
                <div className="game-card-corner top-right"></div>
                <div className="game-card-corner bottom-left"></div>
                <div className="game-card-corner bottom-right"></div>
                
                <div className="game-card-badge">THE ANALYZER</div>
                
                <div className="game-card-icon-wrapper">
                  <div className="game-card-icon">
                    <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <div className="game-card-icon-glow"></div>
                </div>
                
                <h3 className="game-card-title">MARKET ANALYSIS</h3>
                <div className="support-badge">⚡ WE SUPPORT</div>
                
                <div className="game-card-abilities">
                  <div className="ability-item">
                    <span className="ability-key">🎯</span>
                    <span className="ability-name">Price Movement</span>
                  </div>
                  <div className="ability-item">
                    <span className="ability-key">🔍</span>
                    <span className="ability-name">Key Levels</span>
                  </div>
                  <div className="ability-item">
                    <span className="ability-key">💡</span>
                    <span className="ability-name">Market Behavior</span>
                  </div>
                </div>
                
                <p className="game-card-description">Decode market patterns and understand price movements through expert analysis.</p>
              </div>
            </div>

            {/* Game-Style Card 3 */}
            <div className="game-card scroll-animate stagger-5">
              <div className="game-card-glow"></div>
              <div className="game-card-inner">
                <div className="game-card-corner top-left"></div>
                <div className="game-card-corner top-right"></div>
                <div className="game-card-corner bottom-left"></div>
                <div className="game-card-corner bottom-right"></div>
                
                <div className="game-card-badge">THE MENTOR</div>
                
                <div className="game-card-icon-wrapper">
                  <div className="game-card-icon">
                    <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="game-card-icon-glow"></div>
                </div>
                
                <h3 className="game-card-title">LIVE WORKSHOPS</h3>
                <div className="support-badge">⚡ WE SUPPORT</div>
                
                <div className="game-card-abilities">
                  <div className="ability-item">
                    <span className="ability-key">🎥</span>
                    <span className="ability-name">Real-Time</span>
                  </div>
                  <div className="ability-item">
                    <span className="ability-key">👨‍🏫</span>
                    <span className="ability-name">Expert Led</span>
                  </div>
                  <div className="ability-item">
                    <span className="ability-key">✨</span>
                    <span className="ability-name">Interactive</span>
                  </div>
                </div>
                
                <p className="game-card-description">Learn directly from professionals in live sessions with hands-on practice.</p>
              </div>
            </div>

            {/* Game-Style Card 4 */}
            <div className="game-card scroll-animate stagger-6">
              <div className="game-card-glow"></div>
              <div className="game-card-inner">
                <div className="game-card-corner top-left"></div>
                <div className="game-card-corner top-right"></div>
                <div className="game-card-corner bottom-left"></div>
                <div className="game-card-corner bottom-right"></div>
                
                <div className="game-card-badge">THE SIGNAL</div>
                
                <div className="game-card-icon-wrapper">
                  <div className="game-card-icon">
                    <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <div className="game-card-icon-glow"></div>
                </div>
                
                <h3 className="game-card-title">FOREX SIGNALS</h3>
                <div className="service-badge">✓ WE PROVIDE</div>
                
                <div className="game-card-abilities">
                  <div className="ability-item">
                    <span className="ability-key">⚡</span>
                    <span className="ability-name">Live Signals</span>
                  </div>
                  <div className="ability-item">
                    <span className="ability-key">📡</span>
                    <span className="ability-name">Market Data</span>
                  </div>
                  <div className="ability-item">
                    <span className="ability-key">🔔</span>
                    <span className="ability-name">Alerts</span>
                  </div>
                </div>
                
                <p className="game-card-description">Stay ahead with real-time forex signals and comprehensive market insights.</p>
              </div>
            </div>

            {/* Game-Style Card 5 */}
            <div className="game-card scroll-animate stagger-7">
              <div className="game-card-glow"></div>
              <div className="game-card-inner">
                <div className="game-card-corner top-left"></div>
                <div className="game-card-corner top-right"></div>
                <div className="game-card-corner bottom-left"></div>
                <div className="game-card-corner bottom-right"></div>
                
                <div className="game-card-badge">THE TOOLKIT</div>
                
                <div className="game-card-icon-wrapper">
                  <div className="game-card-icon">
                    <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="game-card-icon-glow"></div>
                </div>
                
                <h3 className="game-card-title">TRADING TOOLS</h3>
                <div className="support-badge">⚡ WE SUPPORT</div>
                
                <div className="game-card-abilities">
                  <div className="ability-item">
                    <span className="ability-key">📱</span>
                    <span className="ability-name">Mobile App</span>
                  </div>
                  <div className="ability-item">
                    <span className="ability-key">🛠️</span>
                    <span className="ability-name">Pro Toolkit</span>
                  </div>
                  <div className="ability-item">
                    <span className="ability-key">⚙️</span>
                    <span className="ability-name">Analytics</span>
                  </div>
                </div>
                
                <p className="game-card-description">Access powerful trading tools and mobile apps for seamless market interaction.</p>
              </div>
            </div>

            {/* Game-Style Card 6 */}
            <div className="game-card scroll-animate stagger-8">
              <div className="game-card-glow"></div>
              <div className="game-card-inner">
                <div className="game-card-corner top-left"></div>
                <div className="game-card-corner top-right"></div>
                <div className="game-card-corner bottom-left"></div>
                <div className="game-card-corner bottom-right"></div>
                
                <div className="game-card-badge">THE MANAGER</div>
                
                <div className="game-card-icon-wrapper">
                  <div className="game-card-icon">
                    <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  </div>
                  <div className="game-card-icon-glow"></div>
                </div>
                
                <h3 className="game-card-title">PORTFOLIO MANAGEMENT</h3>
                <div className="service-badge">✓ WE PROVIDE</div>
                
                <div className="game-card-abilities">
                  <div className="ability-item">
                    <span className="ability-key">💼</span>
                    <span className="ability-name">Strategy</span>
                  </div>
                  <div className="ability-item">
                    <span className="ability-key">🎯</span>
                    <span className="ability-name">Precision</span>
                  </div>
                  <div className="ability-item">
                    <span className="ability-key">🏆</span>
                    <span className="ability-name">Results</span>
                  </div>
                </div>
                
                <p className="game-card-description">Expert portfolio management with proven strategies to achieve your financial goals.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Section with Animations */}
      <section className="py-20 trading-image-section scroll-animate">
        <div className="trading-image-container">
          {/* Background Image */}
          <div className="trading-image-bg" style={{
            backgroundImage: 'url(https://t3.ftcdn.net/jpg/01/78/50/18/360_F_178501801_hp5n7gjbNxofoQoqUZShyn3UKAZoqQ3N.jpg)'
          }}></div>
          
          {/* Overlay with gradient */}
          <div className="trading-image-overlay"></div>
          
          {/* Animated Elements */}
          <div className="trading-data-stream">
            <div className="data-line line-1"></div>
            <div className="data-line line-2"></div>
            <div className="data-line line-3"></div>
          </div>
          
          {/* Floating Trading Cards */}
          <div className="floating-trading-cards">
            <div className="trading-mini-card card-1">
              <div className="mini-card-icon">📈</div>
              <div className="mini-card-value up">+15.8%</div>
              <div className="mini-card-label">EUR/USD</div>
            </div>
            <div className="trading-mini-card card-2">
              <div className="mini-card-icon">💹</div>
              <div className="mini-card-value up">+8.3%</div>
              <div className="mini-card-label">GBP/JPY</div>
            </div>
            <div className="trading-mini-card card-3">
              <div className="mini-card-icon">📊</div>
              <div className="mini-card-value down">-3.2%</div>
              <div className="mini-card-label">USD/CAD</div>
            </div>
            <div className="trading-mini-card card-4">
              <div className="mini-card-icon">⚡</div>
              <div className="mini-card-value up">+12.5%</div>
              <div className="mini-card-label">AUD/NZD</div>
            </div>
          </div>
          
          {/* Content Overlay */}
          <div className="container-custom">
            <div className="trading-image-content">
              <h2 className="trading-image-title scroll-animate stagger-1">
                <span className="title-line">Real-Time Market</span>
                <span className="title-line highlight">Insights & Analytics</span>
              </h2>
              <p className="trading-image-description scroll-animate stagger-2">
                Experience the power of professional-grade trading tools with live market data, 
                advanced charting, and comprehensive analysis at your fingertips.
              </p>
              <div className="trading-image-stats scroll-animate stagger-3">
                <div className="stat-item">
                  <div className="stat-icon">🌍</div>
                  <div className="stat-info">
                    <div className="stat-number">50+</div>
                    <div className="stat-label">Currency Pairs</div>
                  </div>
                </div>
                <div className="stat-item">
                  <div className="stat-icon">⚡</div>
                  <div className="stat-info">
                    <div className="stat-number">0.01s</div>
                    <div className="stat-label">Execution Speed</div>
                  </div>
                </div>
                <div className="stat-item">
                  <div className="stat-icon">📊</div>
                  <div className="stat-info">
                    <div className="stat-number">100+</div>
                    <div className="stat-label">Indicators</div>
                  </div>
                </div>
              </div>
              <button className="btn-primary btn-3d scroll-animate stagger-4">
                <span>Explore Trading Tools</span>
                <div className="btn-shine"></div>
              </button>
            </div>
          </div>
          
          {/* Animated Pulse Rings */}
          <div className="pulse-rings">
            <div className="pulse-ring ring-1"></div>
            <div className="pulse-ring ring-2"></div>
            <div className="pulse-ring ring-3"></div>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-16 steps-section scroll-animate">
        {/* Animated Trading Candlesticks */}
        <div className="section-candles">
          <div className="section-candle" style={{left: '8%', animationDelay: '0s', height: '85px'}}></div>
          <div className="section-candle" style={{left: '22%', animationDelay: '0.6s', height: '115px'}}></div>
          <div className="section-candle" style={{left: '38%', animationDelay: '1.2s', height: '100px'}}></div>
          <div className="section-candle" style={{left: '52%', animationDelay: '1.8s', height: '125px'}}></div>
          <div className="section-candle" style={{left: '68%', animationDelay: '2.4s', height: '95px'}}></div>
          <div className="section-candle" style={{left: '82%', animationDelay: '3s', height: '105px'}}></div>
        </div>
        
        {/* Floating Price Tags */}
        <div className="section-price-tags">
          <span className="section-price-tag up" style={{top: '10%', left: '12%', animationDelay: '0.5s'}}>+4.2%</span>
          <span className="section-price-tag down" style={{top: '18%', right: '15%', animationDelay: '1.5s'}}>-0.8%</span>
          <span className="section-price-tag neutral" style={{bottom: '25%', left: '8%', animationDelay: '2.5s'}}>+1.5%</span>
          <span className="section-price-tag up" style={{bottom: '15%', right: '10%', animationDelay: '3.5s'}}>+2.9%</span>
        </div>
        
        {/* Trading Chart Background */}
        <div className="steps-trading-bg"></div>
        
        {/* Animated Grid */}
        <div className="steps-grid-overlay"></div>
        
        {/* Floating Elements */}
        <div className="steps-floating-elements">
          <div className="steps-glow-1"></div>
          <div className="steps-glow-2"></div>
        </div>
        
        {/* Price Tags */}
        <div className="steps-price-tags">
          <span className="steps-price-tag up" style={{top: '10%', left: '5%'}}>+5.2%</span>
          <span className="steps-price-tag down" style={{top: '20%', right: '8%'}}>-2.1%</span>
          <span className="steps-price-tag up" style={{bottom: '15%', left: '10%'}}>+4.5%</span>
          <span className="steps-price-tag neutral" style={{bottom: '25%', right: '6%'}}>1.3%</span>
        </div>
        
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title text-center scroll-animate stagger-1">How It Works</h2>
            <p className="section-description text-center scroll-animate stagger-2">Simple steps to start your trading education journey</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-12">
            {[
              { num: 1, title: 'Sign Up', desc: 'Create your account and join our learning community' },
              { num: 2, title: 'Learn Basics', desc: 'Start with fundamental trading concepts and market structure' },
              { num: 3, title: 'Practice', desc: 'Apply your knowledge with demo trading contests' },
              { num: 4, title: 'Grow', desc: 'Continue learning with advanced strategies and live workshops' }
            ].map((step, index) => (
              <div key={step.num} className={`text-center step-card scroll-animate stagger-${index + 3}`}>
                <div className="step-number bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                  {step.num}
                </div>
                <h3 className="advantage-text text-lg mb-2">{step.title}</h3>
                <p className="text-black text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white scroll-animate why-section">
        {/* Animated Trading Candlesticks */}
        <div className="section-candles">
          <div className="section-candle" style={{left: '12%', animationDelay: '0.2s', height: '92px'}}></div>
          <div className="section-candle" style={{left: '28%', animationDelay: '0.8s', height: '108px'}}></div>
          <div className="section-candle" style={{left: '44%', animationDelay: '1.4s', height: '118px'}}></div>
          <div className="section-candle" style={{left: '60%', animationDelay: '2s', height: '88px'}}></div>
          <div className="section-candle" style={{left: '76%', animationDelay: '2.6s', height: '112px'}}></div>
          <div className="section-candle" style={{left: '88%', animationDelay: '3.2s', height: '98px'}}></div>
        </div>
        
        {/* Floating Price Tags */}
        <div className="section-price-tags">
          <span className="section-price-tag up" style={{top: '12%', left: '18%', animationDelay: '1s'}}>+3.1%</span>
          <span className="section-price-tag down" style={{top: '22%', right: '22%', animationDelay: '2s'}}>-1.6%</span>
          <span className="section-price-tag up" style={{bottom: '18%', left: '14%', animationDelay: '3s'}}>+5.3%</span>
          <span className="section-price-tag neutral" style={{bottom: '28%', right: '16%', animationDelay: '4s'}}>+0.7%</span>
        </div>
        
        {/* Floating Geometric Shapes */}
        <div className="geometric-background">
          <div className="geo-shape circle"></div>
          <div className="geo-shape triangle"></div>
          <div className="geo-shape square"></div>
          <div className="geo-shape hexagon"></div>
          <div className="geo-shape diamond"></div>
        </div>
        
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title text-center scroll-animate stagger-1">Why Choose WaveTrendZ</h2>
            <p className="section-description text-center scroll-animate stagger-2">Your trusted partner in trading education</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[
              { 
                icon: '📚', 
                title: 'Easy Learning', 
                desc: 'Simple, practical content for all levels',
                badge: 'BEGINNER FRIENDLY',
                rating: 4.9
              },
              { 
                icon: '🎯', 
                title: 'Practical Workshops', 
                desc: 'Real-time sessions with professionals',
                badge: 'LIVE SESSIONS',
                rating: 5.0
              },
              { 
                icon: '🛠️', 
                title: 'Complete Tools', 
                desc: 'Comprehensive trading toolkit & resources',
                badge: 'PRO TOOLKIT',
                rating: 4.8
              },
              { 
                icon: '👥', 
                title: 'Supportive Community', 
                desc: 'Connect with fellow learners & traders',
                badge: 'COMMUNITY',
                rating: 4.9
              }
            ].map((item, i) => (
              <div key={i} className={`nintendo-card scroll-animate stagger-${i + 3}`}>
                <div className="nintendo-card-glow"></div>
                <div className="nintendo-card-inner">
                  {/* Glass Border */}
                  <div className="nintendo-border"></div>
                  
                  {/* Top Badge */}
                  <div className="nintendo-badge">{item.badge}</div>
                  
                  {/* Icon Container */}
                  <div className="nintendo-icon-container">
                    <div className="nintendo-icon-bg"></div>
                    <div className="nintendo-icon">{item.icon}</div>
                    <div className="nintendo-icon-shine"></div>
                  </div>
                  
                  {/* Title */}
                  <h3 className="nintendo-title">{item.title}</h3>
                  
                  {/* Rating */}
                  <div className="nintendo-rating">
                    <span className="rating-star">⭐</span>
                    <span className="rating-value">{item.rating}</span>
                  </div>
                  
                  {/* Description */}
                  <p className="nintendo-desc">{item.desc}</p>
                  
                  {/* Action Button */}
                  <button className="nintendo-btn">
                    <span>Learn More</span>
                    <svg className="btn-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M8 3L13 8L8 13M3 8H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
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
            <h2 className="section-title text-center scroll-animate stagger-1">What Our Students Say</h2>
            <p className="section-description text-center scroll-animate stagger-2">Real experiences from our learning community</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {[
              {
                name: 'Rahul Sharma',
                role: 'Beginner Trader',
                text: 'WaveTrendZ helped me understand markets in ways I couldn\'t before - now I trade with confidence.',
                rating: 5
              },
              {
                name: 'Priya Patel',
                role: 'Intermediate Learner',
                text: 'Their support and tools made complex topics easy and approachable. Best learning platform!',
                rating: 5
              },
              {
                name: 'Amit Kumar',
                role: 'Advanced Student',
                text: 'The live workshops and market analysis helped me level up my trading skills significantly.',
                rating: 5
              }
            ].map((testimonial, i) => (
              <div key={i} className={`testimonial-card scroll-animate stagger-${i + 3}`}>
                <div className="stars">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <span key={j} className="star">⭐</span>
                  ))}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{testimonial.name[0]}</div>
                  <div>
                    <h4 className="author-name">{testimonial.name}</h4>
                    <p className="author-role">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section with CTA Background */}
      <section className="ready-to-start-cta-section scroll-animate">
        {/* Animated Trading Candlesticks */}
        <div className="section-candles">
          <div className="section-candle" style={{left: '8%', height: '120px', animationDelay: '0s'}}></div>
          <div className="section-candle" style={{left: '18%', height: '160px', animationDelay: '0.3s'}}></div>
          <div className="section-candle" style={{left: '28%', height: '90px', animationDelay: '0.6s'}}></div>
          <div className="section-candle" style={{left: '38%', height: '140px', animationDelay: '0.9s'}}></div>
          <div className="section-candle" style={{left: '48%', height: '110px', animationDelay: '1.2s'}}></div>
          <div className="section-candle" style={{left: '58%', height: '130px', animationDelay: '1.5s'}}></div>
          <div className="section-candle" style={{left: '68%', height: '100px', animationDelay: '1.8s'}}></div>
          <div className="section-candle" style={{left: '78%', height: '150px', animationDelay: '2.1s'}}></div>
          <div className="section-candle" style={{left: '88%', height: '125px', animationDelay: '2.4s'}}></div>
        </div>
        
        {/* Floating Price Tags */}
        <div className="section-price-tags">
          <span className="section-price-tag up" style={{top: '20%', left: '8%', animationDelay: '0s', zIndex: '3'}}>+3.2%</span>
          <span className="section-price-tag down" style={{top: '35%', right: '20%', animationDelay: '1.8s', zIndex: '3'}}>-1.8%</span>
          <span className="section-price-tag up" style={{bottom: '40%', left: '25%', animationDelay: '3.6s', zIndex: '3'}}>+2.9%</span>
          <span className="section-price-tag neutral" style={{bottom: '25%', right: '8%', animationDelay: '5.4s', zIndex: '3'}}>$1,850</span>
          <span className="section-price-tag up" style={{top: '50%', left: '2%', animationDelay: '4.2s', zIndex: '3'}}>+5.1%</span>
          <span className="section-price-tag down" style={{bottom: '10%', right: '25%', animationDelay: '6s', zIndex: '3'}}>-0.7%</span>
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
        
        <div className="cta-bg-elements">
          <div className="cta-glow cta-glow-1"></div>
          <div className="cta-glow cta-glow-2"></div>
        </div>
        
        <div className="cta-floating-elements">
          <div className="cta-float-element cta-element-1">+15%</div>
          <div className="cta-float-element cta-element-2">LIVE</div>
          <div className="cta-float-element cta-element-3">$2,450</div>
          <div className="cta-float-element cta-element-4">JOIN NOW</div>
        </div>
        
        <div className="container mx-auto px-6">
          <div className="section-header text-center">
            <h2 className="section-title" style={{color: '#1b2159'}}>Frequently asked questions</h2>
            <div className="title-underline"></div>
          </div>
          
          <div className="faq-container">
            <div className="faq-item scroll-animate stagger-1">
              <div className="faq-question" onClick={() => handleFAQToggle(0)}>
                <h3>Is this suitable for beginners?</h3>
                <div className="faq-toggle">+</div>
              </div>
              <div className="faq-answer">
                <p>Yes. Start with education and a routine-first approach.</p>
              </div>
            </div>
            
            <div className="faq-item scroll-animate stagger-2">
              <div className="faq-question" onClick={() => handleFAQToggle(1)}>
                <h3>Do you guarantee profits?</h3>
                <div className="faq-toggle">+</div>
              </div>
              <div className="faq-answer">
                <p>No. Trading has risk; outcomes depend on markets and your execution.</p>
              </div>
            </div>
            
            <div className="faq-item scroll-animate stagger-3">
              <div className="faq-question" onClick={() => handleFAQToggle(2)}>
                <h3>How do I access education and insights?</h3>
                <div className="faq-toggle">+</div>
              </div>
              <div className="faq-answer">
                <p>Choose a plan that matches your trading stage and get immediate access.</p>
              </div>
            </div>
            
            <div className="faq-item scroll-animate stagger-4">
              <div className="faq-question" onClick={() => handleFAQToggle(3)}>
                <h3>What markets do you cover?</h3>
                <div className="faq-toggle">+</div>
              </div>
              <div className="faq-answer">
                <p>We cover major financial markets including Forex, stocks, and commodities.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 cta-section scroll-animate">
        <div className="container-custom">
          <div className="cta-content">
            <h2 className="cta-title scroll-animate stagger-1">Ready to Start Your Trading Journey?</h2>
            <p className="cta-description scroll-animate stagger-2">Join thousands of learners mastering financial markets with WaveTrendZ</p>
            <div className="cta-buttons scroll-animate stagger-3">
              <button className="btn-primary btn-3d" onClick={() => openModal('general')}>
                <span>Get Started Now</span>
                <div className="btn-shine"></div>
              </button>
              <button className="btn-outline btn-magnetic" onClick={() => openModal('demo')}>
                <span>View Demo Contest</span>
                <svg className="btn-arrow" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 4L16 10L10 16M4 10H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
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
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/terms">Terms & Condition</Link></li>
                <li><Link to="/privacy">Privacy Policy</Link></li>
                <li><Link to="/contact">Contact</Link></li>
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
  )
}

export default Home
