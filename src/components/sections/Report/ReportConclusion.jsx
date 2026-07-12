import React from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck } from 'lucide-react';
import Card from '../../ui/Card';
import SectionHeading from '../../ui/SectionHeading';

const ReportConclusion = ({ recommendation, confidence, summary }) => (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
        <Card className="border-blue-500/40 bg-gradient-to-br from-[#0b172a] to-[#0f2346] shadow-[0_0_40px_rgba(59,130,246,0.15)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 blur-[100px] pointer-events-none"></div>
            <SectionHeading icon={BadgeCheck} title="Final AI Investment Conclusion" subtitle="Synthesized comprehensive analysis" />
            <div className="flex flex-wrap gap-4 mb-6">
                {recommendation && (
                    <div className="px-4 py-2 rounded-xl bg-green-500/20 border border-green-500/30 flex items-center gap-2">
                        <span className="text-xs text-green-400 uppercase font-bold">Overall:</span>
                        <span className="text-sm font-bold text-white">{recommendation}</span>
                    </div>
                )}
                {confidence && (
                    <div className="px-4 py-2 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center gap-2">
                        <span className="text-xs text-blue-400 uppercase font-bold">Confidence:</span>
                        <span className="text-sm font-bold text-white">{confidence}%</span>
                    </div>
                )}
            </div>
            <div className="p-5 rounded-xl bg-black/30 border border-white/10 backdrop-blur-md">
                <p className="text-sm text-gray-300 leading-relaxed">
                    Based on the analysis, the AI recommends a <strong>{recommendation}</strong> action with <strong>{confidence}%</strong> confidence. {summary}
                </p>
            </div>
        </Card>
    </motion.div>
);

export default ReportConclusion;
