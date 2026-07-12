import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, AlertCircle, CheckCircle2, Code2, ShieldAlert, Zap, Brain, Sparkles, Server, Database, Globe, MessageSquare, Cpu } from 'lucide-react';

const technologies = [
  { name: "React", desc: "Interactive UI", icon: Globe, color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20" },
  { name: "Tailwind CSS", desc: "Premium Styling", icon: Sparkles, color: "text-teal-400 bg-teal-500/10 border-teal-500/20" },
  { name: "Framer Motion", desc: "Fluid Animations", icon: Zap, color: "text-purple-400 bg-purple-500/10 border-purple-500/20" },
  { name: "Node.js", desc: "Runtime Environment", icon: Server, color: "text-green-400 bg-green-500/10 border-green-500/20" },
  { name: "Express", desc: "Backend Framework", icon: Code2, color: "text-gray-400 bg-gray-500/10 border-gray-500/20" },
  { name: "LangGraph", desc: "Agent Orchestration", icon: Brain, color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20" },
  { name: "Yahoo Finance API", desc: "Real-time Market Data", icon: Database, color: "text-blue-400 bg-blue-500/10 border-blue-500/20" },
  { name: "SQLite", desc: "Analysis History", icon: Cpu, color: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
  { name: "Multi-LLM", desc: "OpenRouter / OpenAI / Gemini", icon: MessageSquare, color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" }
];

const problems = [
  "Information overload from scattered financial data and news.",
  "Complex financial jargon that is hard to decode.",
  "Time-consuming manual financial modeling.",
  "Decision uncertainty and emotional investing."
];

const solutions = [
  "AI summarizes and extracts only the vital signals.",
  "Complex metrics explained in plain English.",
  "Instant, automated comprehensive research reports.",
  "Purely data-driven, logical investment recommendations."
];

const About = ({ onAnalyze }) => {
  return (
    <div className="min-h-screen pt-28 pb-0 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.25] z-0 pointer-events-none"></div>
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full mix-blend-screen filter blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-1/3 left-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full mix-blend-screen filter blur-[150px] pointer-events-none"></div>
      
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        
        {/* HERO SECTION */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">About AlphaLens</h1>
            <p className="text-xl text-gray-400 leading-relaxed">Helping everyday investors make informed, institutional-grade decisions using AI-powered research.</p>
          </motion.div>
        </div>

        {/* MISSION & VISION */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="glass-card rounded-[2rem] border border-white/10 p-10 relative overflow-hidden group hover:border-blue-500/30 transition-all"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 blur-[60px] group-hover:bg-blue-500/20 transition-colors"></div>
            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-6 relative z-10">
              <Target size={28} />
            </div>
            <h2 className="text-2xl font-bold text-white mb-4 relative z-10">Our Mission</h2>
            <p className="text-gray-400 leading-relaxed relative z-10">
              To democratize access to elite financial research. We believe that professional-grade financial analysis shouldn't be restricted to Wall Street hedge funds. AlphaLens puts an expert autonomous AI analyst directly into the hands of every retail investor.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
            className="glass-card rounded-[2rem] border border-white/10 p-10 relative overflow-hidden group hover:border-indigo-500/30 transition-all"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 blur-[60px] group-hover:bg-indigo-500/20 transition-colors"></div>
            <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6 relative z-10">
              <Eye size={28} />
            </div>
            <h2 className="text-2xl font-bold text-white mb-4 relative z-10">Our Vision</h2>
            <p className="text-gray-400 leading-relaxed relative z-10">
              To become the global standard for autonomous investment research. We envision a future where investing is driven purely by transparent data and logical reasoning, completely eliminating emotional bias and information asymmetry in the financial markets.
            </p>
          </motion.div>
        </div>

        {/* WHY ALPHALENS */}
        <section className="mb-32">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Why AlphaLens?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">The modern stock market is overwhelmingly complex. We built AlphaLens to bridge the gap.</p>
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-12">
            <div className="flex-1 space-y-4">
              <div className="inline-flex items-center gap-2 text-rose-400 mb-2">
                <AlertCircle size={18} />
                <span className="font-bold uppercase tracking-wider text-sm">The Problem</span>
              </div>
              {problems.map((prob, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5">
                  <span className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-400 shrink-0 mt-0.5 text-xs font-bold">{i+1}</span>
                  <p className="text-gray-300">{prob}</p>
                </motion.div>
              ))}
            </div>
            
            <div className="flex-1 space-y-4">
              <div className="inline-flex items-center gap-2 text-emerald-400 mb-2">
                <CheckCircle2 size={18} />
                <span className="font-bold uppercase tracking-wider text-sm">The AlphaLens Solution</span>
              </div>
              {solutions.map((sol, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex items-start gap-3 p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
                  <CheckCircle2 size={20} className="text-emerald-400 shrink-0 mt-0.5" />
                  <p className="text-gray-300">{sol}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* TECHNOLOGY STACK */}
        <section className="mb-32">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Built with Modern Technology</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">AlphaLens is powered by a robust, cutting-edge technology stack designed for performance and precision.</p>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {technologies.map((tech, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="glass-card rounded-2xl border border-white/10 p-5 flex flex-col items-center text-center hover:bg-white/[0.03] transition-colors"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${tech.color} mb-4`}>
                  <tech.icon size={24} />
                </div>
                <h3 className="font-bold text-white text-sm mb-1">{tech.name}</h3>
                <p className="text-xs text-gray-500">{tech.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* DISCLAIMER CARD */}
        <section className="mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="max-w-4xl mx-auto glass-card rounded-[2rem] border border-orange-500/20 p-10 text-center relative overflow-hidden bg-gradient-to-b from-orange-500/5 to-transparent"
          >
            <ShieldAlert size={36} className="text-orange-400 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-white mb-4">Important Disclaimer</h2>
            <p className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto">
              AlphaLens provides AI-assisted investment research. The generated reports and recommendations are for <span className="text-white font-semibold">educational and informational purposes only</span> and should not be considered professional financial, legal, or tax advice.
            </p>
          </motion.div>
        </section>
      </div>

      {/* FOOTER CTA */}
      <div className="border-t border-white/10 bg-[#050a14] py-24 relative overflow-hidden text-center z-10">
        <div className="absolute inset-0 bg-blue-600/5 pointer-events-none"></div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 tracking-tight">Start Your First Analysis</h2>
          <button onClick={onAnalyze} className="shimmer-button relative px-10 py-4 text-lg font-bold text-white bg-blue-600 hover:bg-blue-500 transition-all rounded-full shadow-[0_0_30px_rgba(59,130,246,0.5)] hover:shadow-[0_0_50px_rgba(59,130,246,0.8)] hover:-translate-y-1 inline-flex items-center gap-3">
            <Zap size={20} />
            Analyze Company
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
