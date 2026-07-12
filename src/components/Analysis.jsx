import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, BarChart2, Clock, CheckCircle2, XCircle, ArrowRight, TrendingUp, Building2, Eye, Loader2, Inbox } from 'lucide-react';
import { getAnalysisById } from '../services/api';
import { GRADIENTS } from '../constants';
import { formatDate } from '../utils/formatters';
import { useAnalyses } from '../hooks/useAnalyses';

const gradientFor = (ticker = '') => {
  const sum = [...ticker].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return GRADIENTS[sum % GRADIENTS.length];
};

const Analysis = ({ onViewReport }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openingId, setOpeningId] = useState(null);
  const [fetchError, setFetchError] = useState(null);

  const { analyses, loading, error: listError } = useAnalyses(100);
  const error = listError || fetchError;

  const handleView = async (id) => {
    try {
      setOpeningId(id);
      setFetchError(null);
      const record = await getAnalysisById(id);
      onViewReport?.(record.report);
    } catch {
      setFetchError('Could not load that report.');
    } finally {
      setOpeningId(null);
    }
  };

  const filteredData = analyses.filter(
    (item) =>
      item.company_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.ticker?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalCount = analyses.length;
  const avgConfidence = totalCount
    ? Math.round(analyses.reduce((sum, a) => sum + (a.confidence || 0), 0) / totalCount)
    : 0;
  const recentTickers = analyses.slice(0, 5);

  return (
    <div className="min-h-screen pt-28 pb-24 relative overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 bg-grid-pattern opacity-[0.25] z-0 pointer-events-none"></div>
      <div className="fixed top-1/4 right-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full mix-blend-screen filter blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">

        {/* Header */}
        <div className="mb-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">Investment Analysis Dashboard</h1>
            <p className="text-lg text-gray-400">Every AI-generated report is persisted to SQLite — this is your real analysis history.</p>
          </motion.div>
        </div>

        {error && (
          <div className="mb-8 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm">{error}</div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* Main Content (Reports List) */}
          <div className="lg:col-span-3 space-y-6">

            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
              className="glass-card rounded-2xl border border-white/10 p-2 relative flex items-center"
            >
              <div className="pl-4 pr-2 text-gray-400">
                <Search size={20} />
              </div>
              <input
                type="text"
                placeholder="Search previous reports by company or ticker..."
                className="w-full bg-transparent text-white placeholder-gray-500 outline-none text-base h-12"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </motion.div>

            {loading && (
              <div className="flex items-center justify-center gap-3 text-gray-400 py-16">
                <Loader2 size={20} className="animate-spin" /> Loading analysis history...
              </div>
            )}

            {!loading && totalCount === 0 && !error && (
              <div className="flex flex-col items-center justify-center gap-3 text-gray-400 py-24 glass-card rounded-2xl border border-white/10">
                <Inbox size={32} className="text-gray-500" />
                <p>No analyses yet — run your first search from the home page.</p>
              </div>
            )}

            {/* Reports Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <AnimatePresence>
                {filteredData.map((item, index) => {
                  const isInvest = item.recommendation?.toUpperCase() === 'INVEST';
                  const recColor = isInvest
                    ? 'text-green-400 bg-green-500/10 border-green-500/20'
                    : 'text-red-400 bg-red-500/10 border-red-500/20';
                  return (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      key={item.id}
                      className="glass-card rounded-[1.5rem] border border-white/10 p-6 flex flex-col group hover:border-blue-500/30 transition-all hover:bg-white/[0.03]"
                    >
                      <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center gap-4">
                          <div className={`h-12 min-w-[48px] px-2 rounded-xl bg-gradient-to-br ${gradientFor(item.ticker)} flex items-center justify-center shadow-lg border border-white/10 shrink-0`}>
                            <span className={`text-white font-bold tracking-wider whitespace-nowrap ${item.ticker?.length > 5 ? 'text-[10px]' : 'text-xs'}`}>{item.ticker}</span>
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-white tracking-tight">{item.company_name}</h3>
                            <p className="text-xs text-gray-400 font-medium">{item.ticker}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold mb-1">Date</p>
                          <p className="text-sm font-medium text-gray-300 flex items-center gap-1.5"><Clock size={14} className="text-blue-400" /> {formatDate(item.created_at)}</p>
                        </div>
                      </div>

                      <div className="flex gap-4 mb-6">
                        <div className="flex-1 bg-white/5 border border-white/5 rounded-xl p-3">
                          <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-1.5">Recommendation</p>
                          <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border ${recColor} text-xs font-bold`}>
                            {isInvest ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                            {item.recommendation}
                          </div>
                        </div>
                        <div className="flex-1 bg-white/5 border border-white/5 rounded-xl p-3">
                          <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-1.5">Confidence</p>
                          <div className="flex items-center gap-2">
                            <span className="text-lg font-bold text-white">{item.confidence}%</span>
                            <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                              <div className="h-full bg-blue-500 rounded-full" style={{ width: `${item.confidence}%` }}></div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => handleView(item.id)}
                        disabled={openingId === item.id}
                        className="w-full py-3 rounded-xl bg-blue-600/10 hover:bg-blue-600/20 border border-blue-500/20 text-blue-400 text-sm font-semibold transition-all flex items-center justify-center gap-2 group-hover:bg-blue-600 group-hover:text-white disabled:opacity-60"
                      >
                        {openingId === item.id ? <Loader2 size={16} className="animate-spin" /> : <Eye size={16} />}
                        View Full Report
                      </button>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">

            {/* Statistics */}
            <motion.div
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
              className="glass-card rounded-[1.5rem] border border-white/10 p-6"
            >
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2"><BarChart2 size={18} className="text-blue-400" /> Statistics</h3>

              <div className="space-y-5">
                <div className="pb-4 border-b border-white/5">
                  <p className="text-xs text-gray-400 mb-1">Companies Analyzed</p>
                  <p className="text-2xl font-bold text-white">{totalCount}</p>
                </div>
                <div className="pb-4 border-b border-white/5">
                  <p className="text-xs text-gray-400 mb-1">Average Confidence</p>
                  <div className="flex items-end gap-2">
                    <p className="text-2xl font-bold text-white">{avgConfidence}%</p>
                    {avgConfidence >= 70 && (
                      <span className="text-xs text-green-400 font-semibold mb-1 flex items-center"><TrendingUp size={12} className="mr-0.5" /> High</span>
                    )}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Most Recent</p>
                  <p className="text-lg font-bold text-white flex items-center gap-2">
                    <Building2 size={16} className="text-blue-400" /> {analyses[0]?.ticker || '—'}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Recent Searches (real data) */}
            <motion.div
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
              className="glass-card rounded-[1.5rem] border border-white/10 p-6"
            >
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2"><Clock size={18} className="text-blue-400" /> Recent Searches</h3>

              <div className="space-y-3">
                {recentTickers.length === 0 && <p className="text-sm text-gray-500">Nothing yet.</p>}
                {recentTickers.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => handleView(item.id)}
                    className="flex justify-between items-center p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer group"
                  >
                    <span className="text-sm text-gray-300 group-hover:text-blue-400 transition-colors">{item.company_name} ({item.ticker})</span>
                    <ArrowRight size={14} className="text-gray-500 group-hover:text-blue-400 transition-colors" />
                  </div>
                ))}
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Analysis;
