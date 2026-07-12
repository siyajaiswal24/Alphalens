import React from 'react';
import HeroHeader from './sections/Hero/HeroHeader';
import HeroFeatures from './sections/Hero/HeroFeatures';
import HeroJourney from './sections/Hero/HeroJourney';
import HeroWhyUs from './sections/Hero/HeroWhyUs';
import HeroCTA from './sections/Hero/HeroCTA';

const Hero = ({ onAnalyze, reportData }) => {
    return (
        <div className="bg-[#050B14] min-h-screen text-white font-sans selection:bg-blue-500/30">
            <HeroHeader onAnalyze={onAnalyze} reportData={reportData} />
            <HeroFeatures />
            <HeroJourney />
            <HeroWhyUs />
            <HeroCTA onAnalyze={onAnalyze} />
        </div>
    );
};

export default Hero;
