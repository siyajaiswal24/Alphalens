import React from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Building2, Zap } from 'lucide-react';
import Card from '../../ui/Card';
import SectionHeading from '../../ui/SectionHeading';
import Stat from '../../ui/Stat';
import { formatPercent, formatRatio } from '../../../utils/formatters';

const FinancialHealth = ({ financialHealth, financials, industryAnalysis, competitiveAdvantage }) => (
    <>
        {financialHealth && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <SectionHeading icon={DollarSign} title="Financial Health" />
                <Card>
                    {financials && (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                            <Stat label="Profit Margin" value={formatPercent(financials.profitMargins)} />
                            <Stat label="Revenue Growth" value={formatPercent(financials.revenueGrowth)} />
                            <Stat label="Debt / Equity" value={formatRatio(financials.debtToEquity)} />
                            <Stat label="Current Ratio" value={formatRatio(financials.currentRatio)} />
                        </div>
                    )}
                    <p className="text-gray-300 text-sm leading-relaxed">{financialHealth}</p>
                </Card>
            </motion.div>
        )}

        {industryAnalysis && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                <SectionHeading icon={Building2} title="Industry Analysis" />
                <Card>
                    <p className="text-gray-300 text-sm leading-relaxed">{industryAnalysis}</p>
                </Card>
            </motion.div>
        )}

        {competitiveAdvantage && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                <SectionHeading icon={Zap} title="Competitive Advantage" />
                <Card>
                    <p className="text-gray-300 text-sm leading-relaxed">{competitiveAdvantage}</p>
                </Card>
            </motion.div>
        )}
    </>
);

export default FinancialHealth;
