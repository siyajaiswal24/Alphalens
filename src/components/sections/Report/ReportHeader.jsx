import React from 'react';
import { motion } from 'framer-motion';
import { FileDown, CheckCircle2, Zap } from 'lucide-react';

const ReportHeader = ({ company, confidence }) => (
    <>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
            <div className="flex items-center gap-5">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg border border-white/10 shrink-0">
                    <span className="text-white text-xl font-bold tracking-wider">{company ? company.substring(0, 1).toUpperCase() : 'C'}</span>
                </div>
                <div>
                    <div className="flex flex-wrap items-center gap-3 mb-1">
                        <h1 className="text-3xl font-bold text-white tracking-tight">{company}</h1>
                    </div>
                </div>
            </div>
            <button
                onClick={() => window.print()}
                className="no-print px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-semibold text-gray-300 hover:text-white transition-colors flex items-center gap-2 self-start md:self-auto"
            >
                <FileDown size={16} /> Export as PDF
            </button>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="flex flex-wrap gap-4 text-xs font-medium text-gray-400 uppercase tracking-wide">
            <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-green-400" /> Analysis Complete</span>
            <span className="px-2 border-l border-white/10">Report Generated: AI Agent</span>
            {confidence && (
                <span className="px-2 border-l border-white/10 text-blue-300 flex items-center gap-1"><Zap size={14} /> {confidence}% Confidence</span>
            )}
        </motion.div>
    </>
);

export default ReportHeader;
