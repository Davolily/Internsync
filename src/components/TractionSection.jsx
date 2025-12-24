import React from 'react';
import { motion } from 'framer-motion';

const TractionSection = () => {
    return (
        <section className="traction-section section-padding">
            <div className="container">
                <motion.h2
                    className="title-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    Real traction, real results
                </motion.h2>

                <div className="stats-grid">
                    {[
                        { number: "4,500+", label: "EARNED INTERNSHIPS, GRANTS & SCHOLARSHIPS" },
                        { number: "AI", label: "MATCHING & ROADMAP CREATION" },
                        { number: "All-in-One", label: "PLATFORM FOR EVERY OPPORTUNITY TYPE" }
                    ].map((stat, i) => (
                        <motion.div
                            className="stat-item"
                            key={i}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2, duration: 0.6, type: "spring", bounce: 0.4 }}
                        >
                            <div className="stat-number">{stat.number}</div>
                            <div className="stat-label">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <style>{`
        .traction-section {
          background-color: #F3F4F6;
          text-align: center;
          border-top: 1px solid #E5E7EB;
        }

        .title-center {
            font-size: 2.5rem;
            color: #4B5563; /* Grayish title as seen in image */
            margin-bottom: 60px;
            font-weight: 400; /* Looks slightly thinner */
        }

        .stats-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 40px;
            align-items: center;
        }

        .stat-number {
            font-size: 3.5rem;
            font-weight: 700;
            color: var(--color-primary-dark);
            margin-bottom: 10px;
            font-family: var(--font-heading);
        }

        .stat-label {
            font-size: 0.8rem;
            letter-spacing: 1px;
            color: #6B7280;
            text-transform: uppercase;
            max-width: 200px;
            margin: 0 auto;
        }

        @media (max-width: 768px) {
            .stats-grid { grid-template-columns: 1fr; gap: 60px; }
        }
      `}</style>
        </section>
    );
};

export default TractionSection;
