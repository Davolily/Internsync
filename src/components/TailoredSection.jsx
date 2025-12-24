import React from 'react';
import phoneImg from '../assets/images/feature-phone.png';

const TailoredSection = () => {
    return (
        <section className="tailored-section section-padding">
            <div className="container">
                <div className="tailored-grid">
                    {/* Left Text */}
                    <div className="tailored-text text-left">
                        <h2>Tailored to<br />your<br />interests</h2>
                    </div>

                    {/* Center Image */}
                    <div className="tailored-image">
                        <img src={phoneImg} alt="Tailored to your interests phone interface" />
                    </div>

                    {/* Right Text */}
                    <div className="tailored-text text-right">
                        <h2>Built around<br />your goals</h2>
                    </div>
                </div>
            </div>

            <style>{`
        .tailored-section {
          background-color: #F3F4F6; /* Light gray background matching image */
          overflow: hidden;
        }

        .tailored-grid {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 40px;
            position: relative;
        }

        .tailored-text h2 {
            font-size: 4rem;
            font-weight: 400; /* Thinner font as seen in image */
            line-height: 1.1;
            color: var(--color-primary-dark);
            font-family: var(--font-heading);
        }

        .text-left {
            text-align: right; /* Text aligns towards image */
            flex: 1;
        }

        .text-right {
            text-align: left; /* Text aligns towards image */
            flex: 1;
        }

        .tailored-image {
            flex: 0 0 auto;
            width: 300px; /* Adjust based on image aspect ratio */
            z-index: 10;
        }

        .tailored-image img {
            width: 100%;
            height: auto;
            display: block;
            filter: drop-shadow(0 20px 40px rgba(0,0,0,0.2)); /* Shadow for float effect */
        }

        @media (max-width: 900px) {
            .tailored-grid {
                flex-direction: column;
                gap: 60px;
                text-align: center;
            }
            .text-left, .text-right {
                text-align: center;
            }
            .tailored-text h2 {
                font-size: 3rem;
            }
            .tailored-text br {
                display: none; /* Unwrap lines on mobile */
            }
        }
      `}</style>
        </section>
    );
};

export default TailoredSection;
