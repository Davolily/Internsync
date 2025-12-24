import React from 'react';
import { Play, Rocket, Wand2, Target } from 'lucide-react';
import { motion } from 'framer-motion';

const DemoSection = () => {
    return (
        <section className="demo-section section-padding">
            <div className="container">
                <motion.div
                    className="text-center mb-5"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="eyebrow">PLATFORM WALKTHROUGH</div>
                    <h2 className="section-title">See InternSync in <span className="highlight-blue">Action</span></h2>
                    <p className="section-subtitle">
                        Experience how our AI-powered platform connects ambitious high school students with world-class opportunities in seconds.
                    </p>
                </motion.div>

                {/* Video Player Container */}
                <motion.div
                    className="video-player-container"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="video-wrapper">
                        <video
                            className="real-video-player"
                            controls
                            poster="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
                        >
                            <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Video%202025-10-14%20at%2016.03.01-4vnI1DhrjjK4qaIeTQWgmMLf7eKzOi.mp4" type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    </div>
                </motion.div>

                {/* Features Row */}
                <div className="demo-features-grid">
                    {[
                        { icon: <Rocket size={24} color="#3B82F6" />, title: "Instant Matching", desc: "Watch how our AI analyzes your profile to find internships that align perfectly with your career goals and current skill set." },
                        { icon: <Wand2 size={24} color="#8B5CF6" />, title: "Essay Assistant", desc: "See the 'Essay Database' in action. Get inspiration from T20 student essays and receive real-time AI feedback on your drafts." },
                        { icon: <Target size={24} color="#10B981" />, title: "Application Tracker", desc: "Never miss a deadline. Visualize your application pipeline with our Kanban-style board designed specifically for students." }
                    ].map((feature, i) => (
                        <motion.div
                            className="demo-feature"
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2, duration: 0.6 }}
                            whileHover={{ y: -5 }}
                        >
                            <div className="icon-circle">
                                {feature.icon}
                            </div>
                            <h3>{feature.title}</h3>
                            <p>{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* CTA Block */}
                <motion.div
                    className="cta-block"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2>Ready to start your journey?</h2>
                    <p>Join over 15,000 students finding their dream internships.</p>
                    <div className="cta-actions">
                        <motion.button
                            className="btn btn-light"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >Get Started Free</motion.button>
                        <motion.button
                            className="btn btn-outline-light"
                            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
                            whileTap={{ scale: 0.95 }}
                        >View Pricing</motion.button>
                    </div>
                </motion.div>
            </div>

            <style>{`
        .demo-section {
          background-color: #ffffff;
        }

        .eyebrow {
            font-size: 0.8rem;
            letter-spacing: 2px;
            color: #6B7280;
            margin-bottom: 12px;
            text-transform: uppercase;
            font-weight: 600;
        }

        .highlight-blue {
            color: #6366F1; /* Bluish purple */
        }

        .video-player-container {
            max-width: 900px;
            margin: 0 auto 80px;
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 20px 40px -10px rgba(0,0,0,0.15);
            background: #000;
            aspect-ratio: 16/9;
            position: relative;
        }

        .real-video-player {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .video-wrapper {
            width: 100%;
            height: 100%;
            background: #000;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
        }

        .demo-features-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 40px;
            margin-bottom: 100px;
        }

        .demo-feature {
            background: white;
            padding: 30px;
            border-radius: 16px;
            border: 1px solid #F3F4F6;
        }

        .icon-circle {
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: #F9FAFB;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 20px;
        }

        .demo-feature h3 {
            font-size: 1.25rem;
            margin-bottom: 12px;
            color: var(--color-primary-dark);
        }
        
        .demo-feature p {
            color: #6B7280;
            line-height: 1.6;
            font-size: 0.95rem;
        }

        /* CTA Block */
        .cta-block {
            background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
            border-radius: 24px;
            padding: 60px 20px;
            text-align: center;
            color: white;
            position: relative;
            overflow: hidden;
        }
        
        .cta-block h2 {
            font-size: 2.5rem;
            margin-bottom: 16px;
            font-weight: 700;
        }
        
        .cta-block p {
            font-size: 1.1rem;
            color: rgba(255,255,255,0.8);
            margin-bottom: 32px;
        }

        .cta-actions {
            display: flex;
            justify-content: center;
            gap: 16px;
        }

        .btn-light {
            background: white;
            color: #0f172a;
            padding: 12px 32px;
            border: none;
            border-radius: 8px; /* Added basic rounding */
        }

        .btn-outline-light {
            border: 1px solid rgba(255,255,255,0.3);
            color: white;
            padding: 12px 32px;
            background: transparent;
            border-radius: 8px;
        }

        @media (max-width: 900px) {
            .demo-features-grid { grid-template-columns: 1fr; }
            .cta-block h2 { font-size: 1.8rem; }
            .cta-actions { flex-direction: column; width: 100%; max-width: 300px; margin: 0 auto; }
            .btn { width: 100%; }
        }
      `}</style>
        </section>
    );
};

export default DemoSection;
