import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

function Navbar({ isAuthenticated, setIsAuthenticated }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
    navigate('/');
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="navbar-logo-icon">🎫</span>
          <span>BookEase</span>
        </Link>

        <button 
          className={`navbar-toggle ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`navbar-menu ${menuOpen ? 'active' : ''}`}>
          {isAuthenticated && (
            <>
              <li><Link to="/bus" className="navbar-link">🚌 Bus</Link></li>
              <li><Link to="/train" className="navbar-link">🚆 Train</Link></li>
              <li><Link to="/flight" className="navbar-link">✈️ Flights</Link></li>
              <li><Link to="/event" className="navbar-link">🎉 Events</Link></li>
              <li><Link to="/my-bookings" className="navbar-link">📋 Bookings</Link></li>
              <li><Link to="/profile" className="navbar-link">👤 Profile</Link></li>
              <li><Link to="/feedback" className="navbar-link">💬 Feedback</Link></li>
              <li className="navbar-auth">
                <button onClick={handleLogout} className="btn btn-nav btn-nav-login">
                  Logout
                </button>
              </li>
            </>
          )}
          
          {!isAuthenticated && (
            <li className="navbar-auth">
              <Link to="/login" className="btn btn-nav btn-nav-login">Login</Link>
              <Link to="/register" className="btn btn-nav btn-nav-register">Register</Link>
              <Link to="/admin/login" className="btn btn-nav btn-nav-admin">
                Admin
              </Link>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
