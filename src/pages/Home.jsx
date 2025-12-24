import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Footer from '../components/Footer';
import ProblemSection from '../components/ProblemSection';
import SolutionSection from '../components/SolutionSection';
import TractionSection from '../components/TractionSection';
import DemoSection from '../components/DemoSection';
import PricingSection from '../components/PricingSection';

const Home = () => {
    return (
        <div className="home-page">
            <Hero />
            <ProblemSection />
            <SolutionSection />
            <TractionSection />
            <PricingSection />
            <DemoSection />
        </div>
    );
};

export default Home;
