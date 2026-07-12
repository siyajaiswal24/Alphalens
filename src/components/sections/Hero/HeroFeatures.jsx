import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Newspaper, Building2, ShieldAlert, Zap, BarChart3 } from 'lucide-react';

const HeroFeatures = () => {
    return (
        <section className="py-32 relative z-10">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="text-center mb-20">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Institutional-Grade Analysis</h2>
                        <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">Experience a platform engineered for deep fundamental research, delivering clarity out of complex financial ecosystems.</p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[250px]">
                    {/* Feature 1 - Large spanning col-2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
                        whileHover={{ y: -5 }}
                        className="glass-card md:col-span-2 rounded-[2rem] border border-white/10 p-8 flex flex-col justify-between group overflow-hidden relative"
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-blue-500/20 transition-colors duration-500"></div>
                        <div className="relative z-10">
                            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 text-blue-400 mb-6">
                                <Activity size={24} />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-3">Financial Health Analysis</h3>
                            <p className="text-gray-400 max-w-sm">Deep dive into revenue, margins, and cash flow with beautiful, interactive visual charts.</p>
                        </div>
                        <div className="absolute -bottom-12 -right-12 w-64 h-48 bg-white/[0.02] border border-white/10 rounded-2xl rotate-[-5deg] group-hover:rotate-0 group-hover:-translate-y-4 transition-all duration-500 flex items-start p-4">
                            <BarChart3 className="text-blue-500/30 w-full h-full" />
                        </div>
                    </motion.div>

                    {/* Feature 2 - Standard */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
                        whileHover={{ y: -5 }}
                        className="glass-card rounded-[2rem] border border-white/10 p-8 flex flex-col group relative overflow-hidden"
                    >
                        <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20 text-purple-400 mb-6">
                            <Newspaper size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">Market Sentiment</h3>
                        <p className="text-gray-400 text-sm">Real-time news aggregation with AI sentiment analysis.</p>
                    </motion.div>

                    {/* Feature 3 - Tall spanning row-2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
                        whileHover={{ y: -5 }}
                        className="glass-card md:col-span-1 lg:row-span-2 rounded-[2rem] border border-white/10 p-8 flex flex-col group relative overflow-hidden bg-gradient-to-b from-white/[0.05] to-transparent"
                    >
                        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
                        <div className="w-12 h-12 rounded-2xl bg-green-500/10 flex items-center justify-center border border-green-500/20 text-green-400 mb-6 relative z-10">
                            <Building2 size={24} />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-3 relative z-10">Competitor Benchmarking</h3>
                        <p className="text-gray-400 mb-8 relative z-10">Compare any company against its top industry peers instantly across key valuation metrics.</p>
                        <div className="flex-1 w-full bg-black/20 rounded-xl border border-white/5 relative z-10 p-4 space-y-3 flex flex-col justify-end">
                            <div className="w-full h-2 bg-green-500/20 rounded-full overflow-hidden"><div className="w-[80%] h-full bg-green-500"></div></div>
                            <div className="w-full h-2 bg-blue-500/20 rounded-full overflow-hidden"><div className="w-[45%] h-full bg-blue-500"></div></div>
                            <div className="w-full h-2 bg-orange-500/20 rounded-full overflow-hidden"><div className="w-[60%] h-full bg-orange-500"></div></div>
                        </div>
                    </motion.div>

                    {/* Feature 4 - Standard */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
                        whileHover={{ y: -5 }}
                        className="glass-card rounded-[2rem] border border-white/10 p-8 flex flex-col group"
                    >
                        <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center border border-orange-500/20 text-orange-400 mb-6">
                            <ShieldAlert size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">Risk Assessment</h3>
                        <p className="text-gray-400 text-sm">AI-written risk analysis grounded in real financials and news sentiment.</p>
                    </motion.div>

                    {/* Feature 5 - Large spanning col-2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 }}
                        whileHover={{ y: -5 }}
                        className="glass-card md:col-span-2 rounded-[2rem] border border-blue-500/30 p-8 flex flex-col justify-center items-center text-center group relative overflow-hidden bg-gradient-to-r from-blue-900/20 to-indigo-900/20"
                    >
                        <div className="absolute inset-0 bg-blue-500/5 group-hover:bg-blue-500/10 transition-colors duration-500"></div>
                        <div className="relative z-10">
                            <div className="w-16 h-16 mx-auto rounded-full bg-blue-500 flex items-center justify-center text-white mb-4 shadow-[0_0_30px_rgba(59,130,246,0.5)] group-hover:scale-110 transition-transform">
                                <Zap size={32} />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">AI Investment Recommendation</h3>
                            <p className="text-blue-200">Get a synthesized INVEST/DONT INVEST verdict backed by deep AI reasoning.</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default HeroFeatures;
