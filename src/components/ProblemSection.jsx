import { motion } from 'framer-motion';
import featurePhone from '../assets/images/feature-phone.png';

const ProblemSection = () => {
  return (
    <section className="problem-section section-padding">
      <div className="container">
        <motion.div
          className="text-center mb-5"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">
            Only <span className="highlight">2%</span> of high schoolers<br />
            complete internships.
          </h2>
          <p className="section-subtitle">
            That's <span className="bold">15.2 million students</span> locked out of opportunities.
          </p>
        </motion.div>

        <div className="problem-content">
          {/* Visual Card (Left) */}
          <motion.div
            className="problem-visual"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="visual-card-bg">
              <img src={featurePhone} alt="Feature Phone Interface" className="visual-image" />
            </div>
          </motion.div>

          {/* Text Content (Right) */}
          <div className="problem-text">
            <motion.div
              className="problem-item"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h3>No Connections</h3>
              <p>Students without family networks are completely locked out of career-building opportunities. It's not about what you know, but who you know—and that's unfair.</p>
            </motion.div>

            <motion.div
              className="problem-item"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <h3>Wrong Platforms</h3>
              <p>LinkedIn, Indeed, and ZipRecruiter exclude under-18s or show irrelevant full-time job listings meant for college grads.</p>
            </motion.div>
          </div>
        </div>
      </div>

      <style>{`
        .problem-section {
          background-color: #F8F9FA; /* Light background */
          color: var(--color-primary-dark);
          overflow: hidden; /* Prevent horizontal scroll from animations */
        }

        .mb-5 { margin-bottom: 3rem; }

        .section-title {
          font-size: 3rem;
          font-weight: 700;
          margin-bottom: 16px;
          color: var(--color-primary-dark);
          line-height: 1.1;
        }

        .highlight {
          color: var(--color-accent-blue);
        }

        .section-subtitle {
          font-size: 1.25rem;
          color: #6B7280;
        }

        .bold {
          font-weight: 700;
          color: var(--color-primary-dark);
        }

        .problem-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
          margin-top: 60px;
        }

        .visual-card-bg {
          background-color: transparent; /* Remove loose background for image */
          border-radius: 20px;
          height: auto; /* Allow height to adapt */
          min-height: 300px;
          width: 100%;
          position: relative;
          overflow: visible; /* Allow image to pop out if needed */
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .visual-image {
            width: 100%;
            height: auto;
            max-width: 400px; /* Constrain max width */
            border-radius: 12px;
            filter: drop-shadow(0 20px 30px rgba(0,0,0,0.15));
        }

        .problem-text {
          display: flex;
          flex-direction: column;
          gap: 40px;
        }

        .problem-item h3 {
          font-size: 1.5rem;
          margin-bottom: 12px;
          font-weight: 700;
        }

        .problem-item p {
            font-size: 1.1rem;
            color: #4B5563;
            line-height: 1.6;
        }

        @media (max-width: 768px) {
            .section-title { font-size: 2rem; }
            .problem-content { grid-template-columns: 1fr; }
            .visual-image { max-width: 100%; }
        }
      `}</style>
    </section>
  );
};

export default ProblemSection;
