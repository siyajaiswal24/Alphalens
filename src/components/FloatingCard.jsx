import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, AlertTriangle } from 'lucide-react';

const FloatingCard = ({ company, isExample = false }) => {
  if (!company) return null;
  return (
    <motion.div
      initial={{ opacity: 0, x: 50, rotateY: 20 }}
      animate={{ opacity: 1, x: 0, rotateY: 0, y: [-10, 10, -10] }}
      transition={{
        y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
        opacity: { duration: 1, ease: "easeOut" },
        x: { duration: 1, ease: "easeOut", type: "spring" },
        rotateY: { duration: 1, ease: "easeOut" }
      }}
      className="hidden xl:block w-[340px] rounded-3xl glass-card border border-white/10 p-7 shadow-2xl z-20 overflow-hidden group"
      style={{ perspective: "1000px" }}
    >
      {/* Glow effect on hover inside the card */}
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/0 via-blue-500/5 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

      {isExample && (
        <div className="absolute top-4 right-4 z-20 px-2.5 py-1 rounded-full bg-white/10 border border-white/10 text-[10px] font-bold uppercase tracking-widest text-gray-300">
          Example
        </div>
      )}

      <div className="flex items-center justify-between mb-7 pb-5 border-b border-white/10 relative z-10">
        <div className="flex items-center gap-3">
          <div className={`h-10 min-w-[40px] px-2 rounded-full bg-gradient-to-br ${company.logoColor} flex items-center justify-center border ${company.logoBorder} shadow-[0_0_15px_rgba(255,255,255,0.05)] shrink-0`}>
            <span className={`text-white font-bold tracking-wider whitespace-nowrap ${company.ticker?.length > 5 ? 'text-[10px]' : 'text-sm'}`}>{company.ticker}</span>
          </div>
          <div>
            <h3 className="text-base font-semibold text-white tracking-tight">{company.name}</h3>
            <p className="text-xs text-gray-400 font-medium mt-0.5">{company.sector}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1 font-semibold">Confidence</p>
          <p className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400 drop-shadow-sm">{company.confidence}</p>
        </div>
      </div>

      <div className="mb-7 relative z-10">
        <p className="text-xs text-gray-400 mb-3 font-medium">AI Recommendation</p>
        <div className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full border text-sm font-semibold shadow-lg ${company.recColor}`}>
          <span className="relative flex h-2.5 w-2.5">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${company.recDot}`}></span>
            <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${company.recDot}`}></span>
          </span>
          {company.recommendation}
        </div>
      </div>

      <div className="space-y-5 relative z-10">
        <div className="bg-white/[0.02] rounded-xl p-3 border border-white/5">
          <p className="text-xs font-semibold text-gray-300 mb-3 flex items-center gap-1.5 uppercase tracking-wide">
            <TrendingUp size={14} className="text-green-400" />
            Strengths
          </p>
          <div className="flex flex-wrap gap-2">
            {company.strengths.map((strength, i) => (
              <span key={i} className="px-2.5 py-1 rounded-md bg-white/5 text-[11px] font-medium text-gray-300 border border-white/5 hover:border-white/20 hover:bg-white/10 transition-colors">{strength}</span>
            ))}
          </div>
        </div>
        
        <div className="bg-white/[0.02] rounded-xl p-3 border border-white/5">
          <p className="text-xs font-semibold text-gray-300 mb-3 flex items-center gap-1.5 uppercase tracking-wide">
            <AlertTriangle size={14} className="text-red-400" />
            Risks
          </p>
          <div className="flex flex-wrap gap-2">
            {company.risks.map((risk, i) => (
              <span key={i} className="px-2.5 py-1 rounded-md bg-white/5 text-[11px] font-medium text-gray-300 border border-white/5 hover:border-white/20 hover:bg-white/10 transition-colors">{risk}</span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default FloatingCard;
