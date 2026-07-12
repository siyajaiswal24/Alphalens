import React from 'react';
import { motion } from 'framer-motion';

const HeroCTA = ({ onAnalyze }) => {
    return (
        <section className="py-32 relative z-10 border-t border-white/5 bg-gradient-to-t from-blue-900/10 to-transparent">
            <div className="container mx-auto px-6 max-w-4xl text-center">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to see it in action?</h2>
                    <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">Try AlphaLens right now on any public company.</p>
                    <button
                        onClick={() => {
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="shimmer-button px-10 py-4 text-lg font-bold text-white bg-blue-600 hover:bg-blue-500 transition-all rounded-full shadow-[0_0_20px_rgba(59,130,246,0.4)]"
                    >
                        Start Researching
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default HeroCTA;
