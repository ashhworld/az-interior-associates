import React, { useEffect, useState } from 'react';
import azLogo from '../assets/images/az_logo_clean_1785080257024.jpg';
import { motion, AnimatePresence } from 'motion/react';
import { Building2, Sparkles, Shield } from 'lucide-react';
import { CompanyInfo } from '../types';

interface SplashScreenProps {
  companyInfo: CompanyInfo;
  onFinish?: () => void;
  autoDismissMs?: number;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({
  companyInfo,
  onFinish,
  autoDismissMs = 2200,
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, autoDismissMs / 12);

    const timer = setTimeout(() => {
      setIsVisible(false);
      if (onFinish) onFinish();
    }, autoDismissMs);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [autoDismissMs, onFinish]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-slate-950 text-white p-8 select-none overflow-hidden"
        >
          {/* Subtle Background Pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.12)_0,transparent_70%)] pointer-events-none" />
          
          <div className="w-full max-w-sm flex justify-between items-center text-xs text-gray-500 uppercase tracking-widest pt-4">
            <span className="flex items-center gap-1.5 text-red-500 font-semibold">
              <Shield className="w-3.5 h-3.5" /> Client Portal
            </span>
            <span>v2.4 PWA</span>
          </div>

          {/* Centered Brand Mark & Logo */}
          <div className="flex flex-col items-center text-center max-w-md my-auto">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="relative mb-6"
            >
              {/* Logo Frame */}
              <div className="w-28 h-28 md:w-32 md:h-32 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 p-1.5 shadow-2xl border border-red-500/30 flex items-center justify-center relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-amber-500 rounded-2xl opacity-20 blur-md group-hover:opacity-40 transition" />
                
                {/* Logo Image / Emblem */}
                <div className="relative w-full h-full bg-white rounded-xl overflow-hidden flex flex-col items-center justify-center p-1.5 text-center border border-white/40 shadow-inner">
                  <img
                    src={companyInfo.logoUrl || azLogo}
                    alt="AZ Interior & Associates Logo"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain rounded-lg"
                    onError={(e) => {
                      // Fallback if image fails
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  {/* Text Fallback Emblem if image not loaded */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900 p-2 hidden font-sans">
                    <span className="text-3xl font-black text-red-600 tracking-tighter">AZ</span>
                    <span className="text-[9px] font-bold tracking-widest text-gray-300 uppercase">INTERIOR</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white mb-2">
                AZ INTERIOR <span className="text-red-500 font-normal">& ASSOCIATES</span>
              </h1>
              
              <div className="inline-block px-3 py-1 rounded-full bg-red-950/60 border border-red-600/30 text-[11px] font-semibold text-red-300 tracking-wider uppercase mb-4">
                {companyInfo.tagline}
              </div>

              <p className="text-xs text-gray-400 tracking-wide font-light max-w-xs mx-auto leading-relaxed">
                {companyInfo.subTagline}
              </p>
            </motion.div>
          </div>

          {/* Progress Indicator & Footer */}
          <div className="w-full max-w-xs flex flex-col items-center pb-6">
            <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden mb-3 border border-slate-800">
              <motion.div
                className="bg-gradient-to-r from-red-600 via-red-500 to-amber-500 h-full rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
            
            <div className="flex items-center justify-between w-full text-[11px] text-gray-500">
              <span className="flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-500" /> Initializing Site Portal...
              </span>
              <span className="font-mono text-gray-400 font-medium">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
