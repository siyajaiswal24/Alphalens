import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Clock, ShieldAlert } from 'lucide-react';
import Card from '../../ui/Card';
import SectionHeading from '../../ui/SectionHeading';
import Stat from '../../ui/Stat';
import { formatMarketCap, formatRatio } from '../../../utils/formatters';

const ReportSidebar = ({ valuation, growthPotential, riskAnalysis, financials }) => (
    <div className="space-y-8">
        {valuation && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <SectionHeading icon={Activity} title="Valuation" />
                <Card>
                    {financials && (
                        <div className="grid grid-cols-2 gap-3 mb-5">
                            <Stat label="P/E (TTM)" value={formatRatio(financials.peRatioTrailing)} />
                            <Stat label="Market Cap" value={formatMarketCap(financials.marketCap)} />
                        </div>
                    )}
                    <p className="text-gray-300 text-sm leading-relaxed">{valuation}</p>
                </Card>
            </motion.div>
        )}

        {growthPotential && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                <SectionHeading icon={Clock} title="Growth Potential" />
                <Card>
                    <p className="text-gray-300 text-sm leading-relaxed">{growthPotential}</p>
                </Card>
            </motion.div>
        )}

        {riskAnalysis && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                <SectionHeading icon={ShieldAlert} title="Risk Analysis" />
                <Card>
                    <p className="text-gray-300 text-sm leading-relaxed">{riskAnalysis}</p>
                </Card>
            </motion.div>
        )}
    </div>
);

export default ReportSidebar;
