import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, ArrowLeft, RotateCcw } from 'lucide-react';
import { PIPELINE_STEPS } from '../constants';
import { useResearchStream } from '../hooks/useResearchStream';

const ProgressRow = ({ step, status }) => {
  const Icon = step.icon;
  return (
    <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center border shrink-0 ${status === 'done'
        ? 'bg-green-500/10 border-green-500/20 text-green-400'
        : status === 'active'
          ? 'bg-blue-500/10 border-blue-500/20 text-blue-400'
          : 'bg-gray-500/10 border-gray-500/20 text-gray-500'
        }`}>
        {status === 'done' ? <CheckCircle2 size={18} /> : <Icon size={18} />}
      </div>
      <div>
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-1">Step</p>
        <div className={`text-sm font-bold ${status === 'done' ? 'text-green-400' : status === 'active' ? 'text-blue-400' : 'text-gray-500'}`}>
          {step.label}
        </div>
      </div>
    </div>
  );
};

const ResearchProgress = ({ companyName, onComplete, onCancel }) => {
  const [attempt, setAttempt] = useState(0);
  const { completedKeys, log, error } = useResearchStream(companyName, attempt, onComplete);

  const progress = (completedKeys.length / PIPELINE_STEPS.length) * 100;
  const activeIndex = completedKeys.length;

  return (
    <section className="relative min-h-screen pt-32 pb-16 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.25] z-0 pointer-events-none"></div>
      <div className="absolute inset-0 flex justify-center items-center overflow-hidden pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full mix-blend-screen filter blur-[120px] animate-blob"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-indigo-600/10 rounded-full mix-blend-screen filter blur-[120px] animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 max-w-6xl">
        <div className="flex flex-col items-center mb-12 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400"
          >
            {error ? 'Research Failed' : `Researching ${companyName || 'Company'}...`}
          </motion.h1>
        </div>

        {error ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="max-w-xl mx-auto glass-card rounded-3xl border border-red-500/20 p-10 text-center"
          >
            <XCircle size={40} className="text-red-400 mx-auto mb-4" />
            <p className="text-gray-300 mb-8">{error}</p>
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={onCancel}
                className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-semibold text-gray-300 flex items-center gap-2 transition-colors"
              >
                <ArrowLeft size={16} /> Go Back
              </button>
              <button
                onClick={() => setAttempt((a) => a + 1)}
                className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-sm font-semibold text-white flex items-center gap-2 transition-colors"
              >
                <RotateCcw size={16} /> Try Again
              </button>
            </div>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, type: 'spring' }}
              className="lg:col-span-2 glass-card rounded-3xl border border-white/10 p-8 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
                <motion.div
                  className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>

              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-semibold text-white">AI Investment Analysis</h3>
                <span className="text-blue-400 font-mono font-medium">{Math.round(progress)}%</span>
              </div>

              <div className="space-y-4">
                <AnimatePresence>
                  {PIPELINE_STEPS.map((step, index) => {
                    const status = completedKeys.includes(step.key) ? 'done' : index === activeIndex ? 'active' : 'pending';
                    return (
                      <motion.div
                        key={step.key}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                      >
                        <ProgressRow step={step} status={status} />
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, type: 'spring', delay: 0.2 }}
              className="glass-card rounded-3xl border border-white/10 p-8 shadow-2xl flex flex-col"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.8)]"></div>
                <h3 className="text-lg font-semibold text-white">Live Research Feed</h3>
              </div>

              <div className="flex-1 space-y-2 font-mono text-xs text-gray-400 overflow-y-auto max-h-[420px]">
                <AnimatePresence>
                  {log.map((line, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={line.startsWith('✓') ? 'text-green-400/90' : 'text-gray-500'}
                    >
                      {line}
                    </motion.p>
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ResearchProgress;
