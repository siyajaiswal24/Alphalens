import React from 'react';
import ReportHeader from './sections/Report/ReportHeader';
import ExecutiveSummary from './sections/Report/ExecutiveSummary';
import FinancialHealth from './sections/Report/FinancialHealth';
import CompetitorBenchmarking from './sections/Report/CompetitorBenchmarking';
import SentimentNews from './sections/Report/SentimentNews';
import ProsCons from './sections/Report/ProsCons';
import ReportConclusion from './sections/Report/ReportConclusion';
import ReportSidebar from './sections/Report/ReportSidebar';

const Report = ({ reportData }) => {
    if (!reportData) {
        return (
            <div className="min-h-screen flex items-center justify-center text-white">
                No Report Available
            </div>
        );
    }

    const {
        company,
        ticker,
        recommendation,
        confidence,
        summary,
        businessModel,
        financialHealth,
        industryAnalysis,
        competitiveAdvantage,
        valuation,
        growthPotential,
        riskAnalysis,
        pros,
        cons,
        financials,
        news,
        competitors,
        sentiment,
    } = reportData;

    const competitorChartData = [
        { name: ticker || company?.slice(0, 4).toUpperCase() || 'Target', marketCap: financials?.marketCap ?? 0, isTarget: true },
        ...(competitors || []).map((c) => ({ name: c.symbol, marketCap: c.marketCap ?? 0, isTarget: false })),
    ];

    return (
        <div className="min-h-screen pt-24 pb-24 relative overflow-hidden">
            {/* Background */}
            <div className="fixed inset-0 bg-grid-pattern opacity-[0.25] z-0 pointer-events-none"></div>
            <div className="fixed top-1/4 right-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full mix-blend-screen filter blur-[120px] pointer-events-none"></div>
            <div className="fixed bottom-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full mix-blend-screen filter blur-[100px] pointer-events-none"></div>

            <div className="container mx-auto px-6 max-w-7xl relative z-10 space-y-8">
                
                <ReportHeader company={company} confidence={confidence} />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
                    {/* Main Column */}
                    <div className="lg:col-span-2 space-y-8">
                        <ExecutiveSummary
                            businessModel={businessModel}
                            summary={summary}
                            recommendation={recommendation}
                            confidence={confidence}
                        />

                        <FinancialHealth
                            financialHealth={financialHealth}
                            financials={financials}
                            industryAnalysis={industryAnalysis}
                            competitiveAdvantage={competitiveAdvantage}
                        />

                        <CompetitorBenchmarking
                            competitors={competitors}
                            chartData={competitorChartData}
                        />

                        <SentimentNews
                            news={news}
                            sentiment={sentiment}
                        />

                        <ProsCons
                            pros={pros}
                            cons={cons}
                        />

                        <ReportConclusion
                            recommendation={recommendation}
                            confidence={confidence}
                            summary={summary}
                        />
                    </div>

                    {/* Right Sidebar */}
                    <ReportSidebar
                        valuation={valuation}
                        growthPotential={growthPotential}
                        riskAnalysis={riskAnalysis}
                        financials={financials}
                    />
                </div>
            </div>
        </div>
    );
};

export default Report;
