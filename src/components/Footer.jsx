import React from 'react';
import { Twitter, Instagram, Linkedin, Github } from 'lucide-react';
import logo from '../assets/images/footer-logo.png';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand">
            <div className="logo">
              <img src={logo} alt="InternSync" className="footer-logo-img" />
              InternSync
            </div>
            <p className="footer-desc">
              Bridging ambition for the next generation. The first platform designed by high schoolers, for high schoolers.
            </p>
            <div className="social-links">
              <a href="#" className="social-icon"><Twitter size={20} /></a>
              <a href="#" className="social-icon"><Instagram size={20} /></a>
              <a href="#" className="social-icon"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Links Columns */}
          <div className="footer-links">
            <h4>Product</h4>
            <a href="#">Features</a>
            <a href="#">Pricing</a>
            <a href="#">Demo</a>
            <a href="#">Success Stories</a>
          </div>

          <div className="footer-links">
            <h4>Company</h4>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Blog</a>
            <a href="#">Contact</a>
          </div>

          <div className="footer-links">
            <h4>Legal</h4>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} InternSync Inc. All rights reserved.</p>
        </div>
      </div>

      <style>{`
        .footer {
          background-color: #f8f9fa; /* Light footer as seen in bottom of image 1, or can be dark based on prefs. Image 1 shows light footer background at very bottom? Wait, Image 1 bottom is actually white background with dark text. */
          background-color: #F3F4F6;
          color: var(--color-text-dark); /* Dark text for light background */
          padding: 80px 0 20px;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 40px;
          margin-bottom: 60px;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 1.25rem;
          color: var(--color-primary-dark);
          margin-bottom: 20px;
        }
        
        .logo-icon {
            display: none; /* Removed */
        }
        
        .footer-logo-img {
            height: 32px;
            width: auto;
            object-fit: contain;
            filter: invert(1); /* Invert white logo to black for light footer */
        }

        .footer-desc {
          color: var(--color-text-muted); /* Actually want dark muted here since bg is light */
          color: #6B7280;
          line-height: 1.6;
          margin-bottom: 24px;
          max-width: 300px;
        }

        .social-links {
          display: flex;
          gap: 16px;
        }

        .social-icon {
          color: #4B5563;
          transition: color 0.2s;
        }

        .social-icon:hover {
          color: var(--color-primary-dark);
        }

        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .footer-links h4 {
          font-size: 1rem;
          font-weight: 600;
          color: var(--color-primary-dark);
          margin-bottom: 8px;
        }

        .footer-links a {
          color: #6B7280;
          font-size: 0.95rem;
          transition: color 0.2s;
        }

        .footer-links a:hover {
          color: var(--color-primary-dark);
        }

        .footer-bottom {
          border-top: 1px solid #E5E7EB;
          padding-top: 30px;
          text-align: center; /* Actually usually left aligned with links on right, but center works for simple */
          display: flex;
          justify-content: space-between;
          color: #9CA3AF;
          font-size: 0.875rem;
        }

        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
