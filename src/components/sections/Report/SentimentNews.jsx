import React from 'react';
import { motion } from 'framer-motion';
import { Newspaper, ExternalLink, Smile, Frown, Meh } from 'lucide-react';
import Card from '../../ui/Card';
import SectionHeading from '../../ui/SectionHeading';

const sentimentStyles = {
    Positive: { icon: Smile, classes: 'bg-green-500/10 border-green-500/20 text-green-400' },
    Negative: { icon: Frown, classes: 'bg-red-500/10 border-red-500/20 text-red-400' },
    Neutral: { icon: Meh, classes: 'bg-gray-500/10 border-gray-500/20 text-gray-400' },
};

const SentimentNews = ({ news, sentiment }) => {
    if (!news?.length && !sentiment) return null;

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
            <SectionHeading icon={Newspaper} title="Market Sentiment & News" subtitle="Real headlines, AI-scored sentiment" />
            <Card>
                {sentiment && (() => {
                    const style = sentimentStyles[sentiment.sentiment] || sentimentStyles.Neutral;
                    const SentIcon = style.icon;
                    return (
                        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/5">
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border shrink-0 ${style.classes}`}>
                                <SentIcon size={26} />
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-1">
                                    <span className="text-lg font-bold text-white">{sentiment.sentiment}</span>
                                    <span className="text-xs text-gray-400 font-mono">Score: {sentiment.sentimentScore}</span>
                                </div>
                                <p className="text-sm text-gray-400">{sentiment.summary}</p>
                            </div>
                        </div>
                    );
                })()}
                {news?.length > 0 && (
                    <div className="space-y-3">
                        {news.map((item, i) => (
                            <a
                                key={i}
                                href={item.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-start justify-between gap-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-colors group"
                            >
                                <div>
                                    <p className="text-sm text-gray-200 group-hover:text-white transition-colors">{item.title}</p>
                                    <p className="text-xs text-gray-500 mt-1">{item.publisher}</p>
                                </div>
                                <ExternalLink size={14} className="text-gray-500 group-hover:text-blue-400 transition-colors shrink-0 mt-1" />
                            </a>
                        ))}
                    </div>
                )}
            </Card>
        </motion.div>
    );
};

export default SentimentNews;
