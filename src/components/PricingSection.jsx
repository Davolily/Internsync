import React from 'react';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

const PricingSection = () => {
    const checkIcon = <Check size={16} color="currentColor" />;

    return (
        <section className="pricing-section section-padding" id="pricing">
            <div className="container">
                <motion.div
                    className="text-center mb-5"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="section-title">Simple, transparent pricing</h2>
                    <p className="section-subtitle">
                        Whether you're a student looking to jumpstart your career or a business seeking ambitious talent, we have a plan for you.
                    </p>
                </motion.div>

                <div className="pricing-grid">
                    {/* Students Plan */}
                    <motion.div
                        className="pricing-card"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        whileHover={{ y: -10 }}
                    >
                        <div className="card-header">
                            <h3>For Students</h3>
                            <p className="price-label">SUBSCRIPTION AVAILABLE</p>
                        </div>
                        <div className="card-features">
                            <ul>
                                <li><span className="check-green">{checkIcon}</span> Access to 5,000+ opportunities</li>
                                <li><span className="check-green">{checkIcon}</span> Updated and expanded database monthly</li>
                                <li><span className="check-green">{checkIcon}</span> Swipe-to-apply mobile interface</li>
                                <li><span className="check-green">{checkIcon}</span> Personalized dashboard</li>
                            </ul>
                        </div>
                        <div className="card-footer">
                            <motion.button
                                className="btn btn-outline-dark w-full"
                                whileHover={{ scale: 1.05, backgroundColor: "#f3f4f6" }}
                                whileTap={{ scale: 0.95 }}
                            >Join Waitlist</motion.button>
                        </div>
                    </motion.div>

                    {/* Pro Plan */}
                    <motion.div
                        className="pricing-card"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        whileHover={{ y: -10 }}
                    >
                        <div className="card-header">
                            <h3>Pro Plan</h3>
                            <p className="price-label">CONTACT FOR PRICING</p>
                        </div>
                        <div className="card-features">
                            <ul>
                                <li><span className="check-purple">{checkIcon}</span> Everything in General Plan</li>
                                <li><span className="check-purple">{checkIcon}</span> AI-powered career matching</li>
                                <li><span className="check-purple">{checkIcon}</span> 200+ essay examples from Ivy League students</li>
                                <li><span className="check-purple">{checkIcon}</span> Personalized roadmap guidance</li>
                            </ul>
                        </div>
                        <div className="card-footer">
                            <motion.button
                                className="btn btn-outline-dark w-full"
                                whileHover={{ scale: 1.05, backgroundColor: "#f3f4f6" }}
                                whileTap={{ scale: 0.95 }}
                            >Learn More</motion.button>
                        </div>
                    </motion.div>

                    {/* Businesses Plan (Dark) */}
                    <motion.div
                        className="pricing-card dark-card"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        whileHover={{ y: -10 }}
                    >
                        <div className="card-header">
                            <h3>For Businesses</h3>
                            <p className="price-label light-text">$50 per internship type + $5/month per active intern</p>
                        </div>
                        <div className="card-features">
                            <ul className="light-text">
                                <li><span className="check-white">{checkIcon}</span> Access to highly motivated interns</li>
                                <li><span className="check-white">{checkIcon}</span> Curated candidate matching</li>
                                <li><span className="check-white">{checkIcon}</span> Communication and support tools</li>
                                <li><span className="check-white">{checkIcon}</span> Cost-effective talent pipeline</li>
                            </ul>
                        </div>
                        <div className="card-footer">
                            <motion.button
                                className="btn btn-primary w-full"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >Partner With Us</motion.button>
                        </div>
                    </motion.div>
                </div>
            </div>

            <style>{`
        .pricing-section {
          background-color: #F9FAFB;
        }

        .pricing-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 30px;
        }

        .pricing-card {
            background: white;
            border-radius: 20px;
            padding: 40px 30px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.05);
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            height: 100%;
            transition: box-shadow 0.3s;
        }
        
        .pricing-card:hover {
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }

        .card-header h3 {
            font-size: 1.75rem;
            margin-bottom: 8px;
            font-weight: 700;
        }

        .price-label {
            font-size: 0.8rem;
            color: #6B7280;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 30px;
        }

        .card-features ul {
            list-style: none;
            padding: 0;
            margin: 0;
            display: flex;
            flex-direction: column;
            gap: 16px;
            margin-bottom: 40px;
        }

        .card-features li {
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 0.95rem;
            color: #4B5563;
        }

        .check-green { color: #10B981; display:flex; }
        .check-purple { color: #8B5CF6; display:flex; }
        .check-white { color: #fff; display:flex; }

        .btn-outline-dark {
            border: 1px solid #E5E7EB;
            color: var(--color-primary-dark);
            background: white;
            padding: 14px;
            width: 100%;
            border-radius: 8px;
            cursor: pointer;
        }
        
        .btn-primary {
            width: 100%;
            padding: 14px;
            border-radius: 8px;
            cursor: pointer;
        }

        /* Dark Card Variant */
        .dark-card {
            background-color: #000000;
            color: white;
        }

        .dark-card h3 { color: white; }
        
        .light-text { color: rgba(255,255,255,0.7) !important; }
        .card-features li.light-text, .card-features .light-text li { color: rgba(255,255,255,0.8); }

        @media (max-width: 900px) {
            .pricing-grid { grid-template-columns: 1fr; max-width: 500px; margin: 0 auto; }
        }
      `}</style>
        </section>
    );
};

export default PricingSection;
