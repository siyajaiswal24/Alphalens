import React from 'react';
import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import Card from '../../ui/Card';
import SectionHeading from '../../ui/SectionHeading';
import { formatMarketCap, formatRatio } from '../../../utils/formatters';

const CompetitorBenchmarking = ({ competitors, chartData }) => {
    if (!competitors || competitors.length === 0) return null;

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}>
            <SectionHeading icon={Users} title="Competitive Landscape" subtitle="Real peer benchmarking via market-similarity data" />
            <Card>
                <div className="h-56 mb-6">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                            <XAxis dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#6b7280" fontSize={11} tickLine={false} axisLine={false} tickFormatter={formatMarketCap} width={64} />
                            <Tooltip
                                contentStyle={{ background: '#0d1829', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12 }}
                                labelStyle={{ color: '#fff' }}
                                formatter={(value) => [formatMarketCap(value), 'Market Cap']}
                            />
                            <Bar dataKey="marketCap" radius={[8, 8, 0, 0]}>
                                {chartData.map((entry, index) => (
                                    <Cell key={index} fill={entry.isTarget ? '#3B82F6' : 'rgba(255,255,255,0.15)'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="space-y-2">
                    {competitors.map((c, i) => (
                        <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                            <div>
                                <p className="text-sm font-semibold text-white">
                                    {c.name} <span className="text-gray-500 font-normal">({c.symbol})</span>
                                </p>
                                <p className="text-xs text-gray-500">{c.similarityScore}% similarity</p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm text-gray-300">{formatMarketCap(c.marketCap)}</p>
                                <p className="text-xs text-gray-500">P/E {formatRatio(c.peRatio)}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
        </motion.div>
    );
};

export default CompetitorBenchmarking;
