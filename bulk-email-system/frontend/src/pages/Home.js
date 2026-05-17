import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Home.css';

function Home() {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: 'Travel Across India',
      subtitle: 'Book bus tickets to 500+ destinations',
      icon: '🚌',
      color: '#2563eb'
    },
    {
      title: 'Fly to Your Dreams',
      subtitle: 'Best flight deals and instant booking',
      icon: '✈️',
      color: '#10b981'
    },
    {
      title: 'Entertainment Awaits',
      subtitle: 'Movies, concerts, and live events',
      icon: '🎬',
      color: '#f59e0b'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const handleStartBooking = (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    } else {
      navigate('/bus');
    }
  };

  const categories = [
    {
      id: 1,
      title: 'Bus Booking',
      icon: '🚌',
      description: 'Travel comfortably across 500+ cities with premium bus services',
      link: '/bus',
      color: '#6366f1'
    },
    {
      id: 2,
      title: 'Train Booking',
      icon: '🚆',
      description: 'Reserve train tickets with instant confirmation and seat selection',
      link: '/train',
      color: '#ec4899'
    },
    {
      id: 3,
      title: 'Flight Booking',
      icon: '✈️',
      description: 'Fly to your dream destination with best flight deals',
      link: '/flight',
      color: '#10b981'
    },
    {
      id: 4,
      title: 'Movie Tickets',
      icon: '🎬',
      description: 'Book movie tickets online and skip the queue at theaters',
      link: '/movie',
      color: '#f59e0b'
    },
    {
      id: 5,
      title: 'Event Tickets',
      icon: '🎉',
      description: 'Get exclusive access to concerts, sports & live events',
      link: '/event',
      color: '#8b5cf6'
    }
  ];

  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-content">
          {/* Image Slider */}
          <div className="hero-slider">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`slide ${index === currentSlide ? 'active' : ''}`}
              >
                <div className="slide-icon" style={{ color: slide.color }}>
                  {slide.icon}
                </div>
                <h2 className="slide-title">{slide.title}</h2>
                <p className="slide-subtitle">{slide.subtitle}</p>
              </div>
            ))}
            
            {/* Slider Dots */}
            <div className="slider-dots">
              {slides.map((_, index) => (
                <button
                  key={index}
                  className={`dot ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          <h1 className="hero-title">Book Your Journey with Ease</h1>
          <p className="hero-subtitle">
            Your trusted platform for seamless travel and entertainment bookings.<br/>
            Fast, secure, and reliable service across India.
          </p>
          
          <div className="hero-cta">
            <button onClick={handleStartBooking} className="btn btn-hero-primary">
              Start Booking Now
            </button>
            <Link to="/register" className="btn btn-hero-secondary">
              Create Account
            </Link>
            <Link to="/admin/login" className="btn btn-hero-admin">
              Admin
            </Link>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <div className="stat-number">10M+</div>
              <div className="stat-label">Happy Customers</div>
            </div>
            <div className="stat">
              <div className="stat-number">50K+</div>
              <div className="stat-label">Daily Bookings</div>
            </div>
            <div className="stat">
              <div className="stat-number">500+</div>
              <div className="stat-label">Cities Covered</div>
            </div>
          </div>
        </div>
      </div>

      {/* Services section removed from landing page */}
    </div>
  );
}

export default Home;
