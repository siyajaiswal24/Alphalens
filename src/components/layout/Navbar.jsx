import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Home', page: 'hero' },
  { name: 'Analysis', page: 'analysis' },
  { name: 'Learn', page: 'learn' },
  { name: 'About', page: 'about' },
];

const Navbar = ({ onAnalyze, onNavigate }) => {
  const [hoveredLink, setHoveredLink] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = (page) => {
    if (onNavigate) onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20, duration: 0.8 }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl"
    >
      {/* Outer wrapper to contain the glow and the glass background */}
      <div className="relative rounded-full">
        {/* Subtle outer glow */}
        <div className="absolute -inset-[1px] bg-gradient-to-r from-blue-500/20 via-indigo-500/20 to-purple-500/20 rounded-full blur-sm opacity-50"></div>
        
        <nav className="relative flex items-center justify-between px-4 py-2.5 rounded-full glass-card border border-white/10 shadow-2xl">
          <div className="flex items-center gap-12 pl-2">
            
            {/* Logo */}
            <button onClick={() => navigate('hero')} className="group flex items-center gap-2.5">
              <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-6">
                <span className="text-white text-[13px] font-bold">AL</span>
                <div className="absolute inset-0 rounded-full border border-white/20"></div>
              </div>
              <span className="text-lg font-semibold tracking-tight text-white transition-colors group-hover:text-blue-100">
                AlphaLens
              </span>
            </button>

            {/* Links (desktop) */}
            <div className="hidden md:flex items-center gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => navigate(link.page)}
                  onMouseEnter={() => setHoveredLink(link.name)}
                  onMouseLeave={() => setHoveredLink(null)}
                  className="relative px-4 py-2 text-sm font-medium text-gray-300 transition-colors hover:text-white"
                >
                  <span className="relative z-10">{link.name}</span>
                  {hoveredLink === link.name && (
                    <motion.div
                      layoutId="nav-hover-pill"
                      className="absolute inset-0 bg-white/5 border border-white/10 rounded-full"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={onAnalyze} className="shimmer-button px-4 sm:px-6 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-all rounded-full shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:shadow-[0_0_25px_rgba(59,130,246,0.6)] hover:-translate-y-0.5">
              Analyze Now
            </button>
            <button
              onClick={() => setMobileOpen((open) => !open)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="md:hidden w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white transition-colors shrink-0"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Links (mobile dropdown) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-3 glass-card rounded-3xl border border-white/10 shadow-2xl overflow-hidden"
          >
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => navigate(link.page)}
                className="w-full text-left px-6 py-3.5 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors border-b border-white/5 last:border-b-0"
              >
                {link.name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Navbar;
