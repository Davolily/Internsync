import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/images/logo.png';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-content">
        {/* Logo */}
        <Link to="/" className="logo">
          <img src={logo} alt="InternSync" className="logo-img" />
          <span className="logo-text">InternSync</span>
        </Link>

        {/* Desktop Links */}
        <div className="nav-links desktop-only">
          <Link to="/" className="nav-link">Home</Link>
          <a href="#about" className="nav-link">About</a>
          <a href="#features" className="nav-link">Features</a>
          <a href="#pricing" className="nav-link">Pricing</a>
        </div>

        {/* CTA Button */}
        <div className="nav-actions desktop-only">
          <a href="#get-started" className="btn btn-primary" style={{ padding: '8px 20px', fontSize: '0.9rem' }}>Get Started</a>
        </div>

        {/* Mobile Toggle */}
        <button className="mobile-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} color="white" /> : <Menu size={24} color="white" />}
        </button>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="mobile-menu">
            <Link to="/" className="mobile-link" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
            <a href="#about" className="mobile-link" onClick={() => setIsMobileMenuOpen(false)}>About</a>
            <a href="#features" className="mobile-link" onClick={() => setIsMobileMenuOpen(false)}>Features</a>
            <a href="#pricing" className="mobile-link" onClick={() => setIsMobileMenuOpen(false)}>Pricing</a>
            <a href="#get-started" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} onClick={() => setIsMobileMenuOpen(false)}>Get Started</a>
          </div>
        )}
      </div>

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          padding: 20px 0;
          transition: all 0.3s ease;
          background: transparent;
        }

        .navbar.scrolled {
          background: rgba(10, 15, 28, 0.85);
          backdrop-filter: blur(12px);
          padding: 15px 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .navbar-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          max-width: 100%; /* Full width */
          padding: 0 40px; /* Add horizontal padding */
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 12px;
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 1.5rem;
          color: white;
        }

        .logo-img {
          height: 48px; /* High enough to be visible */
          width: auto;
          object-fit: contain;
        }

        .nav-links {
          display: flex;
          gap: 32px;
        }

        .nav-link {
          color: rgba(255, 255, 255, 0.7);
          font-size: 0.95rem;
          transition: color 0.3s;
        }

        .nav-link:hover {
          color: white;
        }

        .mobile-toggle {
          display: none;
          background: none;
        }

        .mobile-menu {
          position: absolute;
          top: 100%;
          left: 0;
          width: 100%;
          background: var(--color-primary-dark);
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          border-bottom: 1px solid rgba(255,255,255,0.1);
          animation: slideDown 0.3s ease-out;
        }

        .mobile-link {
          color: rgba(255,255,255,0.8);
          font-size: 1.1rem;
          padding: 10px 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }

        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 768px) {
          .desktop-only { display: none; }
          .mobile-toggle { display: block; }
          .navbar-content { padding: 0 20px; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
