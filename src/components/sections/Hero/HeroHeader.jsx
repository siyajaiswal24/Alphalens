import React, { useState, useEffect } from 'react';
import { Search, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import FloatingCard from '../../FloatingCard';
import { SEARCH_TERMS, CHIPS } from '../../../constants';
import { mockCompanies } from '../../../data/mockCompanies';

const HeroHeader = ({ reportData, onAnalyze }) => {
    const [currentTermIndex, setCurrentTermIndex] = useState(0);
    const [activeCompanyKey, setActiveCompanyKey] = useState("nvidia");
    const [inputValue, setInputValue] = useState("");
    const [error, setError] = useState("");

    const handleAnalyzeClick = () => {
        if (!inputValue.trim()) {
            setError("Enter a company name or ticker to analyze.");
            return;
        }

        const term = inputValue.toLowerCase().trim();
        let symbolToSearch = inputValue.trim();

        if (mockCompanies[term]) {
            setActiveCompanyKey(term);
            symbolToSearch = mockCompanies[term].ticker;
        }

        setError("");
        onAnalyze(symbolToSearch);
    };

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTermIndex((prev) => (prev + 1) % SEARCH_TERMS.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const displayCompany = reportData ? {
        ticker: reportData.ticker || reportData.company?.substring(0, 4).toUpperCase() || "COMP",
        name: reportData.company,
        sector: reportData.financials?.sector || "AI Analysis",
        confidence: `${reportData.confidence || 0}%`,
        recommendation: reportData.recommendation || "PENDING",
        strengths: reportData.pros?.slice(0, 3) || [],
        risks: reportData.cons?.slice(0, 3) || [],
        logoColor: "from-blue-500/30 to-blue-600/10",
        logoBorder: "border-blue-500/20",
        recColor: reportData.recommendation === "INVEST" ? "text-green-400 bg-green-500/10 border-green-500/20" : "text-red-400 bg-red-500/10 border-red-500/20",
        recDot: reportData.recommendation === "INVEST" ? "bg-green-400" : "bg-red-400"
    } : mockCompanies[activeCompanyKey];

    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-grid-pattern opacity-[0.25] z-0 pointer-events-none"></div>

            {/* Animated Blobs */}
            <div className="absolute inset-0 flex justify-center items-center overflow-hidden pointer-events-none z-0">
                <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob"></div>
                <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-indigo-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000"></div>
                <div className="absolute bottom-1/4 left-1/3 w-[600px] h-[600px] bg-purple-600/10 rounded-full mix-blend-screen filter blur-[120px] animate-blob animation-delay-4000"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10 w-full max-w-[1400px]">
                <div className="flex flex-col xl:flex-row items-center justify-center gap-12 xl:gap-24">
                    <div className="flex flex-col items-center text-center max-w-3xl">
                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, type: "spring" }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-sm text-blue-300 mb-8 backdrop-blur-md shadow-[0_0_20px_rgba(59,130,246,0.15)]"
                        >
                            <Sparkles size={14} className="text-blue-400 animate-pulse" />
                            <span className="font-medium tracking-wide">AI Investment Research Agent</span>
                        </motion.div>

                        {/* Heading */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.1, type: "spring", bounce: 0.2 }}
                        >
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.15]">
                                Make Smarter <br className="hidden md:block" />
                                <span className="text-gradient-blue bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(59,130,246,0.3)]">Investment Decisions.</span>
                            </h1>
                        </motion.div>

                        {/* Subtitle */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl leading-relaxed"
                        >
                            Analyze any public company using financial research, valuation, market news, competitor analysis and AI reasoning.
                        </motion.p>

                        {/* Search Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="w-full max-w-2xl relative mb-8"
                        >
                            <div className="relative group">
                                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                                <div className="relative flex items-center p-2.5 glass-card rounded-full border border-white/10 transition-all hover:border-white/20">
                                    <div className="pl-5 pr-3 text-blue-400 group-hover:text-blue-300 transition-colors">
                                        <Search size={24} />
                                    </div>
                                    <div className="relative flex-1 h-14 flex items-center overflow-hidden">
                                        <AnimatePresence mode="wait">
                                            {!inputValue && (
                                                <motion.div
                                                    key={currentTermIndex}
                                                    initial={{ y: 20, opacity: 0 }}
                                                    animate={{ y: 0, opacity: 1 }}
                                                    exit={{ y: -20, opacity: 0 }}
                                                    transition={{ duration: 0.3 }}
                                                    className="absolute inset-0 flex items-center"
                                                >
                                                    <span className="text-gray-400/80 text-xl font-medium w-full text-left bg-transparent outline-none pointer-events-none">
                                                        {SEARCH_TERMS[currentTermIndex]}
                                                    </span>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                        <input
                                            type="text"
                                            className="absolute inset-0 w-full h-full bg-transparent text-white text-xl font-medium outline-none z-10 placeholder-transparent"
                                            placeholder="Search..."
                                            value={inputValue}
                                            onChange={(e) => setInputValue(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    handleAnalyzeClick();
                                                }
                                            }}
                                        />
                                    </div>
                                    <button
                                        onClick={handleAnalyzeClick}
                                        className="shimmer-button px-8 py-3.5 ml-2 text-base font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-all rounded-full shadow-[0_0_15px_rgba(59,130,246,0.4)] whitespace-nowrap"
                                    >
                                        Analyze
                                    </button>
                                </div>
                                {error && (
                                    <p className="absolute -bottom-7 left-0 right-0 text-red-400/90 text-sm font-medium text-center bg-red-500/10 border border-red-500/20 py-1 rounded-full w-max mx-auto px-4">
                                        {error}
                                    </p>
                                )}
                            </div>
                        </motion.div>

                        {/* Chips */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                            className="flex flex-wrap justify-center gap-3"
                        >
                            {CHIPS.map((chip, index) => (
                                <motion.button
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    key={index}
                                    onClick={() => {
                                        setInputValue(chip);
                                        if (mockCompanies[chip.toLowerCase()]) {
                                            setActiveCompanyKey(chip.toLowerCase());
                                        }
                                    }}
                                    className="px-5 py-2.5 rounded-full bg-white/[0.03] border border-white/10 text-sm font-medium text-gray-400 transition-all hover:text-white hover:border-blue-500/50 hover:bg-blue-500/10 hover:shadow-[0_0_15px_rgba(59,130,246,0.15)] backdrop-blur-sm"
                                >
                                    {chip}
                                </motion.button>
                            ))}
                        </motion.div>
                    </div>
                    <div className="hidden xl:block shrink-0">
                        <FloatingCard company={displayCompany} isExample={!reportData} />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroHeader;
