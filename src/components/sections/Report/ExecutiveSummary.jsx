import React from 'react';
import { motion } from 'framer-motion';
import { Target, Briefcase } from 'lucide-react';
import Card from '../../ui/Card';
import SectionHeading from '../../ui/SectionHeading';

const ExecutiveSummary = ({ businessModel, summary, recommendation, confidence }) => (
    <>
        {businessModel && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                <Card className="bg-gradient-to-br from-[#0b172a] to-[#08111F] border-blue-500/20">
                    <SectionHeading icon={Briefcase} title="Business Model" />
                    <p className="text-gray-300 text-sm leading-relaxed">{businessModel}</p>
                </Card>
            </motion.div>
        )}

        {(summary || recommendation) && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <Card className="relative overflow-hidden border-blue-500/30">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
                    <SectionHeading icon={Target} title="Executive Summary" subtitle="AI-Generated Investment Thesis" />
                    <div className="flex flex-col sm:flex-row gap-6 mb-6">
                        {recommendation && (() => {
                            const isInvest = recommendation.toUpperCase() === "INVEST";
                            return (
                                <div className={`${isInvest ? 'bg-green-500/10 border-green-500/20' : 'bg-red-500/10 border-red-500/20'} border rounded-xl p-4 flex-1 text-center`}>
                                    <p className={`text-xs ${isInvest ? 'text-green-400/80' : 'text-red-400/80'} uppercase tracking-widest font-bold mb-1`}>Recommendation</p>
                                    <p className={`text-2xl font-bold ${isInvest ? 'text-green-400' : 'text-red-400'} flex items-center justify-center gap-2`}>
                                        <span className="relative flex h-3 w-3">
                                            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${isInvest ? 'bg-green-400' : 'bg-red-400'} opacity-75`}></span>
                                            <span className={`relative inline-flex rounded-full h-3 w-3 ${isInvest ? 'bg-green-500' : 'bg-red-500'}`}></span>
                                        </span>
                                        {recommendation.toUpperCase()}
                                    </p>
                                </div>
                            );
                        })()}
                        {confidence && (
                            <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex-1 text-center">
                                <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-1">AI Confidence</p>
                                <p className="text-2xl font-bold text-white">{confidence}%</p>
                            </div>
                        )}
                    </div>
                    {summary && (
                        <p className="text-gray-300 leading-relaxed text-sm">
                            {summary}
                        </p>
                    )}
                </Card>
            </motion.div>
        )}
    </>
);

export default ExecutiveSummary;
