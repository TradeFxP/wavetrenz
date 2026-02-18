import { useState, useEffect } from 'react'

function Modal({ isOpen, onClose, type = 'general' }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    experience: '',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  // Reset form when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setFormData({
        name: '',
        email: '',
        phone: '',
        experience: '',
        message: ''
      })
      setIsSubmitted(false)
    }
  }, [isOpen])

  // Close modal on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))

    console.log('Form submitted:', { ...formData, type })
    setIsSubmitting(false)
    setIsSubmitted(true)

    // Close modal after 2 seconds
    setTimeout(() => {
      onClose()
    }, 2000)
  }

  const getModalContent = () => {
    switch (type) {
      case 'demo':
        return {
          title: 'Join Demo Trading',
          subtitle: 'Start your trading journey with our free demo account',
          buttonText: 'Join Demo Now'
        }
      case 'call':
        return {
          title: 'Book Expert Call',
          subtitle: 'Schedule a call with our trading experts',
          buttonText: 'Book My Call'
        }
      case 'contest':
        return {
          title: 'Join Trading Contest',
          subtitle: 'Participate in our live trading contest and win prizes',
          buttonText: 'Join Contest'
        }
      default:
        return {
          title: 'Get Started with WaveTrendZ',
          subtitle: 'Join thousands of successful traders',
          buttonText: 'Get Started'
        }
    }
  }

  const { title, subtitle, buttonText } = getModalContent()

  if (!isOpen) return null

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <div className="modal-content">
          {/* Close Button */}
          <button className="modal-close" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>

          {/* Modal Header */}
          <div className="modal-header">
            <div className="modal-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h2 className="modal-title">{title}</h2>
            <p className="modal-subtitle">{subtitle}</p>
          </div>

          {/* Success State */}
          {isSubmitted ? (
            <div className="success-state">
              <div className="success-icon">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                  <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3>Thank You!</h3>
              <p>We've received your information. Our team will contact you soon.</p>
            </div>
          ) : (
            /* Form */
            <form className="modal-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your full name"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your email"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your phone number"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="experience">Trading Experience</label>
                  <select
                    id="experience"
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                  >
                    <option value="">Select your experience level</option>
                    <option value="beginner">Beginner (0-1 year)</option>
                    <option value="intermediate">Intermediate (1-3 years)</option>
                    <option value="advanced">Advanced (3+ years)</option>
                  </select>
                </div>
              </div>

              {type === 'call' && (
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="message">What would you like to discuss?</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us about your trading goals..."
                      rows="3"
                    ></textarea>
                  </div>
                </div>
              )}

              <button 
                type="submit" 
                className="submit-button"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <div className="loading-spinner"></div>
                    Processing...
                  </>
                ) : (
                  buttonText
                )}
              </button>

              <p className="privacy-text">
                By submitting this form, you agree to our Terms of Service and Privacy Policy.
              </p>
            </form>
          )}
        </div>

        {/* Background Elements */}
        <div className="modal-bg-elements">
          <div className="floating-element element-1">₹</div>
          <div className="floating-element element-2">📈</div>
          <div className="floating-element element-3">💰</div>
          <div className="floating-element element-4">🎯</div>
        </div>
      </div>
    </div>
  )
}

export default Modal