import React from 'react';
import { Rocket, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';
import logo from '../assets/images/logo.png';

const Hero = () => {
  return (
    <section className="hero">
      {/* Background Effects */}
      <div className="nebula-bg"></div>
      <div className="stars"></div>

      {/* Floating Icons with Motion */}
      <motion.div
        className="floating-icon rocket"
        animate={{
          y: [0, -30, 0],
          rotate: [15, 25, 15],
          scale: [1, 1.1, 1]
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <Rocket size={48} color="rgba(255,255,255,0.6)" />
      </motion.div>

      <motion.div
        className="floating-icon cap"
        animate={{
          y: [0, 30, 0],
          rotate: [-10, -20, -10],
          scale: [1, 1.1, 1]
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      >
        <GraduationCap size={56} color="rgba(255,255,255,0.5)" />
      </motion.div>

      <div className="container hero-content">
        {/* Logo Badge Animation */}
        <motion.div
          className="logo-badge"
          initial={{ scale: 0, opacity: 0, rotate: -180 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20,
            delay: 0.2
          }}
        >
          <img src={logo} alt="InternSync" className="hero-logo-img" />
        </motion.div>

        {/* Massive Animated Title */}
        <h1 className="hero-title">
          <motion.span
            initial={{ opacity: 0, y: 100, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
            className="title-text"
          >
            InternSync
          </motion.span>
        </h1>

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
        >
          Bridging ambition for the next generation.
        </motion.p>

        <motion.p
          className="hero-desc"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
        >
          The first platform designed by high schoolers, for high schoolers.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <motion.button
            className="btn btn-primary join-btn"
            whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(255,255,255,0.4)" }}
            whileTap={{ scale: 0.95 }}
          >
            Join InternSync
          </motion.button>

          <motion.button
            className="btn btn-outline pitch-btn"
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
            whileTap={{ scale: 0.95 }}
          >
            View Pitch Deck
          </motion.button>
        </motion.div>

        <motion.div
          className="built-with-badge"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.8, ease: "backOut" }}
        >
          Built by students for students
        </motion.div>
      </div>

      <style>{`
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          overflow: hidden;
          background-color: var(--color-primary-dark);
          color: white;
          padding-top: 80px;
        }

        .nebula-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: 
            radial-gradient(circle at 50% 50%, rgba(60, 20, 20, 0) 0%, rgba(10, 15, 28, 1) 70%),
            linear-gradient(45deg, rgba(10, 15, 28, 1) 0%, rgba(255, 77, 77, 0.15) 50%, rgba(10, 15, 28, 1) 100%);
          z-index: 1;
        }

        .nebula-bg::after {
          content: '';
          position: absolute;
          top: 30%;
          left: -10%;
          width: 120%;
          height: 60%;
          background: radial-gradient(ellipse at center, rgba(255, 77, 77, 0.15), transparent 70%);
          transform: rotate(-15deg);
          filter: blur(60px);
          animation: pulseNebula 8s ease-in-out infinite alternate;
        }
        
        @keyframes pulseNebula {
            0% { opacity: 0.4; transform: rotate(-15deg) scale(1); }
            100% { opacity: 0.7; transform: rotate(-15deg) scale(1.1); }
        }

        .hero-content {
          position: relative;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          max-width: 1000px;
        }

        .logo-badge {
          width: 70px;
          height: 70px;
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-heading);
          font-size: 1.8rem;
          margin-bottom: 32px;
          background: rgba(255,255,255,0.03);
          backdrop-filter: blur(5px);
          box-shadow: 0 0 30px rgba(255,255,255,0.1);
        }

        .hero-logo-img {
            width: 70%;
            height: 70%;
            object-fit: contain;
        }

        .hero-title {
          margin-bottom: 24px;
        }

        .title-text {
          font-size: 9rem; /* MASSIVE Typography */
          font-weight: 800;
          display: block;
          background: linear-gradient(180deg, #FFFFFF 0%, #A0A0A0 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          letter-spacing: -6px;
          line-height: 0.85;
          filter: drop-shadow(0 10px 30px rgba(255,255,255,0.2));
        }

        .hero-subtitle {
          font-size: 2rem;
          font-weight: 600;
          margin-bottom: 16px;
          color: rgba(255,255,255,0.95);
          letter-spacing: -0.5px;
        }

        .hero-desc {
          font-size: 1.3rem;
          color: rgba(255,255,255,0.7);
          margin-bottom: 60px;
          max-width: 600px;
        }

        .hero-actions {
          display: flex;
          gap: 24px;
          margin-bottom: 80px;
        }

        .join-btn {
          background: white;
          color: black;
          padding: 16px 40px;
          font-size: 1.1rem;
          border-radius: 50px;
          font-weight: 700;
          border: none;
          cursor: pointer;
          white-space: nowrap;
          min-width: 200px;
        }

        .pitch-btn {
          padding: 16px 40px;
          font-size: 1.1rem;
          border-radius: 50px;
          border: 1px solid rgba(255,255,255,0.5); /* Thinner, cleaner border */
          font-weight: 600;
          background: transparent;
          color: white;
          cursor: pointer;
          white-space: nowrap;
          min-width: 200px;
        }

        .built-with-badge {
          padding: 10px 24px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 9999px;
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.6);
          backdrop-filter: blur(10px);
        }

        .floating-icon {
          position: absolute;
          z-index: 5;
          filter: drop-shadow(0 0 20px rgba(255,255,255,0.4));
        }

        .rocket {
          top: 15%;
          left: 10%;
        }

        .cap {
          bottom: 25%;
          right: 10%;
        }

        @media (max-width: 1200px) {
            .title-text { font-size: 7rem; }
        }

        @media (max-width: 900px) {
            .title-text { font-size: 5rem; letter-spacing: -3px; }
            .hero-subtitle { font-size: 1.5rem; }
        }

        @media (max-width: 600px) {
            .title-text { font-size: 3.5rem; letter-spacing: -2px; }
            .hero-subtitle { font-size: 1.2rem; }
            .hero-actions { flex-direction: column; width: 100%; padding: 0 20px; gap: 16px; }
            .join-btn, .pitch-btn { width: 100%; padding: 14px 24px; font-size: 1.1rem; }
            .floating-icon { display: none; } /* Hide floating icons on mobile for cleaner look */
        }
      `}</style>
    </section>
  );
};

export default Hero;
