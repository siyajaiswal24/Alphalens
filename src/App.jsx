import React, { useState } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/Hero';
import ResearchProgress from './components/ResearchProgress';
import Report from './components/Report';
import Analysis from './components/Analysis';
import Learn from './components/Learn';
import About from './components/About';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const [page, setPage] = useState('hero'); // 'hero', 'researching', 'report', 'analysis'
  const [reportData, setReportData] = useState(null);
  const [pendingCompany, setPendingCompany] = useState(null);

  return (
    <div className="min-h-screen bg-[#08111F] text-white font-inter selection:bg-blue-500/30">
      <Navbar onAnalyze={() => setPage("hero")} onNavigate={setPage} />
      <main>
        <AnimatePresence mode="wait">
          {page === 'hero' && (
            <motion.div key="hero" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, filter: "blur(10px)" }} transition={{ duration: 0.5 }}>
              <Hero
                reportData={reportData}
                onAnalyze={(company) => {
                  setPendingCompany(company);
                  setPage("researching");
                }}
              />
            </motion.div>
          )}
          {page === 'researching' && (
            <motion.div key="research" initial={{ opacity: 0, filter: "blur(10px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} exit={{ opacity: 0, filter: "blur(10px)", y: -50 }} transition={{ duration: 0.5 }}>
              <ResearchProgress
                companyName={pendingCompany}
                onComplete={(data) => {
                  setReportData(data);
                  setPage("report");
                }}
                onCancel={() => {
                  setPendingCompany(null);
                  setPage("hero");
                }}
              />
            </motion.div>
          )}
          {page === 'report' && (
            <motion.div key="report" initial={{ opacity: 0, filter: "blur(10px)", y: 50 }} animate={{ opacity: 1, filter: "blur(0px)", y: 0 }} transition={{ duration: 0.7 }}>
              <Report reportData={reportData} />
            </motion.div>
          )}
          {page === 'analysis' && (
            <motion.div key="analysis" initial={{ opacity: 0, filter: "blur(10px)", y: 50 }} animate={{ opacity: 1, filter: "blur(0px)", y: 0 }} transition={{ duration: 0.7 }}>
              <Analysis
                onViewReport={(record) => {
                  setReportData(record);
                  setPage('report');
                }}
              />
            </motion.div>
          )}
          {page === 'learn' && (
            <motion.div key="learn" initial={{ opacity: 0, filter: "blur(10px)", y: 50 }} animate={{ opacity: 1, filter: "blur(0px)", y: 0 }} transition={{ duration: 0.7 }}>
              <Learn />
            </motion.div>
          )}
          {page === 'about' && (
            <motion.div key="about" initial={{ opacity: 0, filter: "blur(10px)", y: 50 }} animate={{ opacity: 1, filter: "blur(0px)", y: 0 }} transition={{ duration: 0.7 }}>
              <About onAnalyze={() => setPage('researching')} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      {page !== 'researching' && <Footer onNavigate={setPage} />}
    </div>
  );
}

export default App;
