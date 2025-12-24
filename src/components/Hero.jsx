import React, { useEffect, useRef } from 'react';
import { Rocket, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';
import logo from '../assets/images/logo.png';

const Hero = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Particle Config
    const particles = [];
    const particleCount = 100;
    const connectionDistance = 150;
    const mouseParams = { x: null, y: null, radius: 200 };

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 1.5; // Faster movement
        this.vy = (Math.random() - 0.5) * 1.5;
        this.size = Math.random() * 3 + 1; // Varied sizes
        this.color = `rgba(${Math.random() * 50 + 200}, ${Math.random() * 50 + 200}, 255, ${Math.random() * 0.5 + 0.3})`; // Blue/White tints
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off edges
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

        // Mouse interaction (flee)
        if (mouseParams.x) {
          const dx = mouseParams.x - this.x;
          const dy = mouseParams.y - this.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < mouseParams.radius) {
            const forceDirectionX = dx / distance;
            const forceDirectionY = dy / distance;
            const force = (mouseParams.radius - distance) / mouseParams.radius;
            const directionX = forceDirectionX * force * 5;
            const directionY = forceDirectionY * force * 5;

            this.x -= directionX;
            this.y -= directionY;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    }

    // Init Particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and Draw Particles
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      // Draw Connections
      for (let a = 0; a < particles.length; a++) {
        for (let b = a; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(100, 150, 255, ${1 - distance / connectionDistance})`; // Fading blue lines
            ctx.lineWidth = 1;
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseParams.x = e.clientX - rect.left;
      mouseParams.y = e.clientY - rect.top;
    };

    // Track mouse over hero section, not just canvas, if possible, but canvas is absolute full
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="hero">
      <canvas ref={canvasRef} className="hero-canvas"></canvas>

      {/* Back layer deep nebula gradient for depth behind particles */}
      <div className="deep-space-overlay"></div>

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
            className="join-btn"
            whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(255,255,255,0.4)" }}
            whileTap={{ scale: 0.95 }}
          >
            Join InternSync
          </motion.button>

          <motion.button
            className="pitch-btn"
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

        .hero-canvas {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 1;
        }

        .deep-space-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 0;
            background: radial-gradient(circle at center, rgba(10, 15, 28, 0.4), #0A0F1C 90%);
        }

        .hero-content {
          position: relative;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          max-width: 1000px;
          pointer-events: none; /* Let clicks pass through to canvas if needed, but buttons need pointer-events auto */
        }
        
        .hero-content > * {
            pointer-events: auto; /* Re-enable pointer events for content */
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
          font-family: var(--font-official); /* UPDATED FONT */
          font-size: 9rem; 
          font-weight: 800; /* Extra bold for impact */
          display: block;
          background: linear-gradient(180deg, #FFFFFF 0%, #A0A0A0 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          letter-spacing: -4px; /* Tight spacing for robust display look */
          font-style: normal; /* Ensure upright Roman style */
          line-height: 1.1;
          padding-bottom: 20px;
          padding-right: 20px; /* Kept for safety even with Sans */
          filter: drop-shadow(0 10px 30px rgba(255,255,255,0.2));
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
          border: 1px solid rgba(255,255,255,0.5); 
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
          pointer-events: none;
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
            .title-text { font-size: 5rem; letter-spacing: -2px; }
            .hero-subtitle { font-size: 1.5rem; }
        }

        @media (max-width: 600px) {
            .title-text { font-size: 3.5rem; letter-spacing: -1px; }
            .hero-subtitle { font-size: 1.2rem; }
            .hero-actions { flex-direction: column; width: 100%; padding: 0 20px; gap: 16px; }
            .join-btn, .pitch-btn { width: 100%; padding: 14px 24px; font-size: 1.1rem; }
            .floating-icon { display: none; } 
        }
      `}</style>
    </section>
  );
};

export default Hero;
