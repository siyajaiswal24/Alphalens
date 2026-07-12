import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const HeroWhyUs = () => {
    return (
        <section className="py-32 relative z-10">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                    <div className="flex-1">
                        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight tracking-tight">Depth Without <br />The Complexity.</h2>
                            <p className="text-gray-400 text-lg mb-8 leading-relaxed max-w-lg">
                                Stop wasting hours digging through earnings reports, SEC filings, and conflicting analyst notes. AlphaLens synthesizes everything you need into one clear thesis.
                            </p>
                            <ul className="space-y-4">
                                {["Save 90% of your research time", "No more conflicting analyst targets", "Direct integration with Yahoo Finance", "100% transparent AI reasoning"].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <div className="w-6 h-6 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400">
                                            <CheckCircle2 size={14} />
                                        </div>
                                        <span className="text-gray-300">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>

                    {/* Stacked Cards Layout */}
                    <div className="flex-1 relative w-full h-[500px]">
                        <motion.div
                            initial={{ opacity: 0, y: 50, rotate: -5 }}
                            whileInView={{ opacity: 1, y: 0, rotate: -5 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="absolute top-10 left-0 w-3/4 glass-card p-6 rounded-2xl border border-white/10 z-10 backdrop-blur-xl"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h4 className="text-white font-bold mb-1">Tesla (TSLA)</h4>
                                    <p className="text-xs text-red-400 font-semibold bg-red-500/10 px-2 py-1 rounded w-max border border-red-500/20">DO NOT INVEST</p>
                                </div>
                                <span className="text-xs text-gray-500">2 mins ago</span>
                            </div>
                            <p className="text-sm text-gray-400 line-clamp-2">High PE ratio combined with slowing automotive margins and intensifying EV competition in China.</p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 50, rotate: 5 }}
                            whileInView={{ opacity: 1, y: 0, rotate: 5 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="absolute top-40 right-0 w-3/4 glass-card p-6 rounded-2xl border border-white/10 z-20 backdrop-blur-xl bg-[#0a1122]/90"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h4 className="text-white font-bold mb-1">NVIDIA (NVDA)</h4>
                                    <p className="text-xs text-green-400 font-semibold bg-green-500/10 px-2 py-1 rounded w-max border border-green-500/20">INVEST</p>
                                </div>
                                <span className="text-xs text-gray-500">1 hr ago</span>
                            </div>
                            <p className="text-sm text-gray-400 line-clamp-2">Unmatched pricing power in datacenter GPUs with accelerating revenue growth and exceptional operating margins.</p>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroWhyUs;
