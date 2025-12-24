import React from 'react';
import { MapPin, Target, Globe, Check } from 'lucide-react';
import { motion } from 'framer-motion';

const SolutionSection = () => {
    const cardVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * 0.2,
                duration: 0.6,
                ease: "easeOut"
            }
        })
    };

    const listVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: (i) => ({
            opacity: 1,
            x: 0,
            transition: {
                delay: 0.4 + (i * 0.1),
                duration: 0.5
            }
        })
    };

    return (
        <section className="solution-section section-padding">
            <div className="container">
                <motion.div
                    className="text-center mb-5"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="section-title">InternSync Fixes That</h2>
                    <p className="section-subtitle">
                        Think LinkedIn + Indeed + Tinder-style matching... for high school students.
                        We connect ambitious youth with real opportunities.
                    </p>
                </motion.div>

                {/* 3 cards grid */}
                <div className="cards-grid">
                    {[
                        { icon: <MapPin size={24} color="white" />, color: "blue", title: "Smart Matching", desc: "AI-powered algorithm that understands your preferences and suggests the most relevant opportunities based on your interests and goals." },
                        { icon: <Target size={24} color="white" />, color: "purple", title: "Goal Tracking", desc: "Set and track your career milestones with personalized roadmaps and progress insights that keep you on the path to success." },
                        { icon: <Globe size={24} color="white" />, color: "orange", title: "Universal Access", desc: "Access opportunities across all industries without needing existing connections or networks. We level the playing field for everyone." }
                    ].map((card, i) => (
                        <motion.div
                            className="feature-card"
                            key={i}
                            custom={i}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={cardVariants}
                            whileHover={{ y: -10, transition: { duration: 0.2 } }}
                        >
                            <div className={`icon-wrapper ${card.color}`}>
                                {card.icon}
                            </div>
                            <h3>{card.title}</h3>
                            <p>{card.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* List of features below */}
                <div className="features-list-grid">
                    {[
                        { title: "Swipe to Apply", desc: "Apply to 50+ internships with the swipe of your fingers. Fast, intuitive, and built for mobile." },
                        { title: "Essay Database", desc: "Access 200+ Ivy League and T20 student essays. Get AI-powered feedback by cross-analyzing your work." },
                        { title: "AI-Powered Matching", desc: "Get personalized roadmaps and career analysis. Our AI filter finds opportunities that match your goals." },
                        { title: "All Opportunities", desc: "Scholarships, internships, competitions, volunteering—all in one place. No more searching across dozens of platforms." }
                    ].map((item, i) => (
                        <motion.div
                            className="feature-item"
                            key={i}
                            custom={i}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={listVariants}
                        >
                            <h4>{item.title}</h4>
                            <p>{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            <style>{`
        .solution-section {
          background-color: #F9FAFB;
          padding-bottom: 60px;
        }

        .cards-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 30px;
            margin-bottom: 80px;
        }

        .feature-card {
            background: white;
            padding: 30px;
            border-radius: 16px;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
            transition: box-shadow 0.3s ease;
        }

        .feature-card:hover {
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }

        .icon-wrapper {
            width: 50px;
            height: 50px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 20px;
        }

        .blue { background-color: #3B82F6; }
        .purple { background-color: #8B5CF6; }
        .orange { background-color: #F97316; }

        .feature-card h3 {
            font-size: 1.25rem;
            margin-bottom: 12px;
            color: var(--color-primary-dark);
            font-weight: 700;
        }
        
        .feature-card p {
            font-size: 0.95rem;
            color: #6B7280;
            line-height: 1.5;
        }

        .features-list-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 40px;
        }

        .feature-item h4 {
            font-size: 1.1rem;
            font-weight: 700;
            color: var(--color-primary-dark);
            margin-bottom: 8px;
            display: flex; /* could add small dot icon */
        }
        
        .feature-item h4::before {
            content: '•';
            color: var(--color-primary-dark);
            margin-right: 10px;
        }

        .feature-item p {
            font-size: 0.95rem;
            color: #6B7280;
            padding-left: 20px;
        }

        @media (max-width: 900px) {
            .cards-grid { grid-template-columns: 1fr; }
            .features-list-grid { grid-template-columns: 1fr; }
        }
      `}</style>
        </section>
    );
};

export default SolutionSection;
