import React from 'react';
import { MessageCircle, Briefcase, Mail } from 'lucide-react';

const Footer = ({ onNavigate }) => {
  return (
    <footer className="border-t border-white/10 bg-[#050a14] py-12 relative z-10">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
              <span className="text-white text-[13px] font-bold">AL</span>
            </div>
            <span className="text-lg font-semibold tracking-tight text-white">
              AlphaLens
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm font-medium text-gray-400">
            <button onClick={() => onNavigate && onNavigate('hero')} className="hover:text-white transition-colors">Home</button>
            <button onClick={() => onNavigate && onNavigate('analysis')} className="hover:text-white transition-colors">Analysis</button>
            <button onClick={() => onNavigate && onNavigate('learn')} className="hover:text-white transition-colors">Learn</button>
            <button onClick={() => onNavigate && onNavigate('about')} className="hover:text-white transition-colors">About</button>
          </div>

          {/* Social */}
          <div className="flex items-center gap-4 text-gray-400">
            <button className="hover:text-blue-400 transition-colors">
              <MessageCircle size={20} />
            </button>
            <button className="hover:text-blue-500 transition-colors">
              <Briefcase size={20} />
            </button>
            <button className="hover:text-rose-400 transition-colors">
              <Mail size={20} />
            </button>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} AlphaLens Research. All rights reserved.</p>
          <div className="flex gap-4">
            <button className="hover:text-gray-300 transition-colors">Privacy Policy</button>
            <button className="hover:text-gray-300 transition-colors">Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
