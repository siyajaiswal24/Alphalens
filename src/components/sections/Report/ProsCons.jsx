import React from 'react';
import { motion } from 'framer-motion';
import { Activity, TrendingUp, TrendingDown } from 'lucide-react';
import Card from '../../ui/Card';
import SectionHeading from '../../ui/SectionHeading';

const ProsCons = ({ pros, cons }) => {
    if (!pros?.length && !cons?.length) return null;

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
            <SectionHeading icon={Activity} title="Bull & Bear Case" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {pros?.length > 0 && (
                    <Card className="border-green-500/20 bg-green-500/5">
                        <div className="flex items-center gap-2 mb-4">
                            <TrendingUp size={20} className="text-green-400" />
                            <h3 className="text-base font-bold text-green-400">Pros</h3>
                        </div>
                        <ul className="space-y-3">
                            {pros.map((item, index) => (
                                <li key={index} className="flex items-start gap-2 text-sm text-gray-300">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1.5 shrink-0"></div> {item}
                                </li>
                            ))}
                        </ul>
                    </Card>
                )}
                {cons?.length > 0 && (
                    <Card className="border-red-500/20 bg-red-500/5">
                        <div className="flex items-center gap-2 mb-4">
                            <TrendingDown size={20} className="text-red-400" />
                            <h3 className="text-base font-bold text-red-400">Cons</h3>
                        </div>
                        <ul className="space-y-3">
                            {cons.map((item, index) => (
                                <li key={index} className="flex items-start gap-2 text-sm text-gray-300">
                                    <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0"></div> {item}
                                </li>
                            ))}
                        </ul>
                    </Card>
                )}
            </div>
        </motion.div>
    );
};

export default ProsCons;
