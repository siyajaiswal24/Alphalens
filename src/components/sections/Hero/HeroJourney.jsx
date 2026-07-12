import React from 'react';
import { motion } from 'framer-motion';
import { Search, LineChart, Newspaper, Building2, ShieldAlert, Zap } from 'lucide-react';

const steps = [
    { step: "01", title: "Search Company", icon: Search, desc: "Input any public ticker symbol to initiate the autonomous research protocol." },
    { step: "02", title: "Collect Financial Data", icon: LineChart, desc: "Pulls live financials, valuation multiples, and margins straight from Yahoo Finance." },
    { step: "03", title: "Analyze News", icon: Newspaper, desc: "Reads real recent headlines and scores market sentiment with AI." },
    { step: "04", title: "Compare Competitors", icon: Building2, desc: "Benchmarks valuation multiples against real industry peers." },
    { step: "05", title: "Evaluate Risks", icon: ShieldAlert, desc: "AI writes a risk analysis grounded in the real financials and sentiment gathered above." },
    { step: "06", title: "Generate AI Recommendation", icon: Zap, desc: "Synthesizes real financials, peer data, and news sentiment into one conclusive thesis." }
];

const HeroJourney = () => {
    return (
        <section className="py-32 relative z-10 bg-gradient-to-b from-transparent via-[#0a1122] to-transparent border-y border-white/5 overflow-hidden">
            <div className="absolute top-0 right-0 w-full h-full bg-grid-pattern opacity-10 pointer-events-none"></div>
            <div className="container mx-auto px-6 max-w-4xl relative">
                <div className="text-center mb-24">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">The AlphaLens Journey</h2>
                        <p className="text-gray-400 max-w-2xl mx-auto text-lg">Watch how our autonomous agent synthesizes data in seconds.</p>
                    </motion.div>
                </div>

                <div className="relative">
                    {/* Glowing Vertical Line */}
                    <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-1 bg-white/5 md:-translate-x-1/2 rounded-full">
                        <motion.div
                            className="absolute top-0 left-0 w-full bg-gradient-to-b from-blue-500 to-indigo-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.6)]"
                            initial={{ height: "0%" }}
                            whileInView={{ height: "100%" }}
                            viewport={{ once: true }}
                            transition={{ duration: 2, ease: "easeInOut" }}
                        ></motion.div>
                    </div>

                    <div className="space-y-12 relative z-10">
                        {steps.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                                className={`flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                            >
                                <div className={`flex-1 w-full md:text-${i % 2 === 0 ? 'left' : 'right'}`}>
                                    <div className="glass-card p-6 rounded-2xl border border-white/10 hover:border-blue-500/30 transition-all hover:bg-white/[0.03]">
                                        <p className="text-blue-400 font-bold mb-1 tracking-widest text-xs uppercase">Step {item.step}</p>
                                        <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                                        <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>

                                {/* Center Node */}
                                <div className="w-16 h-16 rounded-full bg-[#08111F] border-4 border-[#08111F] flex items-center justify-center shrink-0 relative z-10 ml-1 md:ml-0 shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                                    <div className="w-full h-full rounded-full bg-blue-500/10 border border-blue-500 flex items-center justify-center text-blue-400">
                                        <item.icon size={20} />
                                    </div>
                                </div>

                                <div className="flex-1 hidden md:block"></div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroJourney;
