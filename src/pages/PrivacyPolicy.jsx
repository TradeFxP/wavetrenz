import { useEffect } from 'react';
import FooterSection from '../components/FooterSection';

function PrivacyPolicy() {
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

  return (
    <div className="privacy-page">
      <section className="about-hero-section">
        <div className="trading-chart-bg"></div>
        <div className="about-hero-overlay"></div>
        
        <div className="hero-candle hero-candle-1"></div>
        <div className="hero-candle hero-candle-2"></div>
        <div className="hero-candle hero-candle-3"></div>
        <div className="hero-candle hero-candle-4"></div>
        
        <div className="hero-price-tag hero-price-1">₹2,450.50</div>
        <div className="hero-price-tag hero-price-2">₹1,890.25</div>
        <div className="hero-price-tag hero-price-3">₹3,120.75</div>
        
        <div className="hero-glow hero-glow-1"></div>
        <div className="hero-glow hero-glow-2"></div>
        
        <div className="container-custom">
          <div className="about-hero-content scroll-animate">
            <h1 className="about-hero-title">Privacy Policy</h1>
            <p className="about-hero-subtitle">Your privacy and data protection are our top priorities</p>
            <div className="about-hero-line"></div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-2xl font-semibold mb-4 text-gray-900">1. Information We Collect</h2>
              <p className="mb-6 text-gray-700">
                At WaveTrendz, we collect information that you provide directly to us, such as when you create an account, enroll in our forex education programs, or contact us for support.
              </p>

              <h2 className="text-2xl font-semibold mb-4 text-gray-900">2. How We Use Your Information</h2>
              <p className="mb-6 text-gray-700">
                We use the information we collect to provide, maintain, and improve our forex education services, process transactions, and provide customer support.
              </p>

              <h2 className="text-2xl font-semibold mb-4 text-gray-900">3. Data Security</h2>
              <p className="mb-6 text-gray-700">
                We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access.
              </p>

              <h2 className="text-2xl font-semibold mb-4 text-gray-900">4. Cookies and Tracking</h2>
              <p className="mb-6 text-gray-700">
                Our website uses cookies and similar tracking technologies to enhance your browsing experience and provide personalized content.
              </p>

              <h2 className="text-2xl font-semibold mb-4 text-gray-900">5. Your Rights</h2>
              <p className="mb-6 text-gray-700">
                You have the right to access, update, delete, and port your personal information. You can also opt out of marketing communications.
              </p>

              <h2 className="text-2xl font-semibold mb-4 text-gray-900">6. Contact Information</h2>
              <div className="bg-gray-50 p-4 rounded mb-6">
                <p className="mb-2"><strong>Email:</strong> privacy@wavetrendz.com</p>
                <p className="mb-2"><strong>Support:</strong> support@wavetrendz.com</p>
                <p className="mb-2"><strong>Phone:</strong> +971 50 290 5860</p>
                <p><strong>Address:</strong> UAE</p>
              </div>

              <div className="mt-8 pt-6 border-t text-center text-gray-600">
                <p><strong>Last updated:</strong> January 12, 2026</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <FooterSection />
    </div>
  );
}

export default PrivacyPolicy;
