import React, { useEffect, useState } from 'react';
import { ShieldAlert, ShieldCheck, EyeOff, Info, Lock } from 'lucide-react';

interface ScreenshotProtectionWrapperProps {
  children: React.ReactNode;
  watermarkText?: string;
  isSensitive?: boolean;
  clientName?: string;
  siteName?: string;
}

export const ScreenshotProtectionWrapper: React.FC<ScreenshotProtectionWrapperProps> = ({
  children,
  watermarkText = 'AZ INTERIOR ASSOCIATES • CONFIDENTIAL',
  isSensitive = true,
  clientName,
  siteName,
}) => {
  const [isBlackoutActive, setIsBlackoutActive] = useState(false);
  const [securityMessage, setSecurityMessage] = useState<string>('');

  useEffect(() => {
    if (!isSensitive) return;

    // Handle visibility change (tab switch, window minimization, or screen snippet tool opening)
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setIsBlackoutActive(true);
        setSecurityMessage('Window hidden or overlay tool detected.');
      } else {
        // Brief blackout reset delay to discourage rapid screenshot hotkeying
        setTimeout(() => setIsBlackoutActive(false), 800);
      }
    };

    // Handle window blur (focus moved to screenshot tool or native overlay)
    const handleWindowBlur = () => {
      setIsBlackoutActive(true);
      setSecurityMessage('Focus shifted to external application or screen grabber.');
      setTimeout(() => setIsBlackoutActive(false), 1200);
    };

    // Keydown event detection for PrintScreen and screenshot combinations
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === 'PrintScreen' ||
        (e.ctrlKey && e.key === 'p') ||
        (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'S' || e.key === 's')) ||
        (e.metaKey && e.shiftKey && (e.key === '3' || e.key === '4' || e.key === '5'))
      ) {
        e.preventDefault();
        setIsBlackoutActive(true);
        setSecurityMessage('Screenshot / Screen Capture shortcut key blocked!');
        setTimeout(() => setIsBlackoutActive(false), 2000);
      }
    };

    // Prevent context menu (right click save / copy image)
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      setIsBlackoutActive(true);
      setSecurityMessage('Right-click / Context Menu disabled on protected drawing');
      setTimeout(() => setIsBlackoutActive(false), 1500);
    };

    window.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('contextmenu', handleContextMenu);

    return () => {
      window.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('contextmenu', handleContextMenu);
    };
  }, [isSensitive]);

  const fullWatermark = `${watermarkText} ${clientName ? `• FOR: ${clientName.toUpperCase()}` : ''} ${siteName ? `• SITE: ${siteName.toUpperCase()}` : ''} • DO NOT DISTRIBUTE`;

  return (
    <div className="relative select-none group overflow-hidden">
      {/* Blackout overlay triggered upon screen capture attempt or blur */}
      {isBlackoutActive && (
        <div className="absolute inset-0 z-50 bg-black flex flex-col items-center justify-center p-6 text-center text-white animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-red-600/20 text-red-500 border border-red-500/40 flex items-center justify-center mb-4 animate-pulse">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold tracking-wide text-red-400 mb-2">
            AZ SECURITY SHIELD ACTIVE
          </h3>
          <p className="text-sm text-gray-300 max-w-md mb-4">
            {securityMessage || 'Screen capture activity detected. Content has been temporarily blanked out to protect confidential design blueprints.'}
          </p>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-900 text-xs text-gray-400 border border-gray-800">
            <Lock className="w-3.5 h-3.5 text-amber-400" />
            AZ Interior Associates • DRM Protected Asset
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className={`transition-all duration-200 ${isBlackoutActive ? 'filter blur-2xl opacity-0' : 'opacity-100'}`}>
        {children}
      </div>

      {/* Repeating Diagonal Watermark Overlay for Brand & Privacy Protection */}
      {isSensitive && (
        <div className="absolute inset-0 pointer-events-none z-30 opacity-25 flex flex-wrap items-center justify-center overflow-hidden rotate-[-25deg] scale-125">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="text-[11px] md:text-sm font-black tracking-widest text-red-900 dark:text-red-300 whitespace-nowrap px-8 py-6 select-none uppercase drop-shadow-sm"
            >
              {fullWatermark}
            </div>
          ))}
        </div>
      )}

      {/* Bottom Security Note Banner */}
      {isSensitive && (
        <div className="mt-2 text-[11px] text-gray-500 dark:text-gray-400 flex items-center justify-between px-2 py-1 bg-gray-50 dark:bg-gray-800/60 rounded border border-gray-200 dark:border-gray-700/50">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Screenshot Protection & Dynamic Watermark Enforced</span>
          </div>
          <div className="flex items-center gap-1 text-[10px] text-amber-600 dark:text-amber-400 font-medium" title="Web browser limitations apply. Native mobile app enforces hardware-level screenshot blocking.">
            <Info className="w-3 h-3" />
            <span>Web Link View</span>
          </div>
        </div>
      )}
    </div>
  );
};
