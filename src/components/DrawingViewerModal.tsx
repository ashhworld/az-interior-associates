import React, { useState } from 'react';
import { X, ShieldCheck, Check, RotateCcw, ZoomIn, ZoomOut, Maximize2, FileText, Lock, MessageSquare, Download } from 'lucide-react';
import { SiteDrawing, SiteProject, UserRole } from '../types';
import { ScreenshotProtectionWrapper } from './ScreenshotProtectionWrapper';

interface DrawingViewerModalProps {
  drawing: SiteDrawing | null;
  activeSite: SiteProject | null;
  currentRole: UserRole;
  isOpen: boolean;
  onClose: () => void;
  onUpdateStatus: (drawingId: string, status: 'Approved' | 'Revision Requested', comment?: string) => void;
}

export const DrawingViewerModal: React.FC<DrawingViewerModalProps> = ({
  drawing,
  activeSite,
  currentRole,
  isOpen,
  onClose,
  onUpdateStatus,
}) => {
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [revisionText, setRevisionText] = useState<string>('');
  const [isRevisionInputOpen, setIsRevisionInputOpen] = useState<boolean>(false);

  if (!isOpen || !drawing) return null;

  const handleApprove = () => {
    onUpdateStatus(drawing.id, 'Approved', 'Approved by client via AZ Portal.');
    onClose();
  };

  const handleRequestRevisionSubmit = () => {
    if (!revisionText.trim()) return;
    onUpdateStatus(drawing.id, 'Revision Requested', revisionText.trim());
    setRevisionText('');
    setIsRevisionInputOpen(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1A1C19]/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-hidden animate-fade-in">
      <div className="bg-[#1A1C19] border border-[#2D2F2A] rounded-[28px] w-full max-w-5xl h-[92vh] flex flex-col text-[#F9F7F2] shadow-2xl overflow-hidden relative">
        
        {/* Top Header Bar */}
        <div className="bg-[#1A1C19] px-6 py-4 border-b border-[#2D2F2A] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-[#5A5A40]/30 text-[#D1CFB9] border border-[#5A5A40]">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base md:text-lg font-serif italic font-bold text-white truncate max-w-md">
                  {drawing.title}
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-[#252823] text-[10px] font-mono text-[#D1CFB9] border border-[#5A5A40]/40">
                  {drawing.version}
                </span>
              </div>
              <p className="text-xs text-[#A5A299]">
                Site: {activeSite?.name || 'AZ Site'} • Type: {drawing.drawingType}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Zoom Controls */}
            <div className="hidden sm:flex items-center gap-1 bg-[#252823] border border-[#2D2F2A] rounded-full p-1 text-xs">
              <button
                onClick={() => setZoomLevel((z) => Math.max(0.8, z - 0.2))}
                className="p-1.5 hover:bg-[#5A5A40]/30 rounded-full text-[#D1CFB9]"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="px-2 text-[10px] font-mono text-[#A5A299]">{Math.round(zoomLevel * 100)}%</span>
              <button
                onClick={() => setZoomLevel((z) => Math.min(2.5, z + 0.2))}
                className="p-1.5 hover:bg-[#5A5A40]/30 rounded-full text-[#D1CFB9]"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={() => setZoomLevel(1)}
                className="p-1.5 hover:bg-[#5A5A40]/30 rounded-full text-[#D1CFB9] text-[10px]"
                title="Reset Zoom"
              >
                1:1
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-[#252823] hover:bg-[#5A5A40] text-[#A5A299] hover:text-white transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Protected View Content Body */}
        <div className="flex-1 overflow-auto bg-[#141513] p-4 flex items-center justify-center relative select-none">
          <ScreenshotProtectionWrapper
            isSensitive={true}
            watermarkText={`AZ INTERIOR ASSOCIATES • ${drawing.version}`}
            clientName={activeSite?.clientName}
            siteName={activeSite?.name}
          >
            <div 
              className="transition-transform duration-200 ease-out flex items-center justify-center max-w-full max-h-full"
              style={{ transform: `scale(${zoomLevel})` }}
            >
              <img
                src={drawing.fileUrl}
                alt={drawing.title}
                referrerPolicy="no-referrer"
                className="max-h-[65vh] object-contain rounded-xl shadow-2xl border border-white/10"
              />
            </div>
          </ScreenshotProtectionWrapper>
        </div>

        {/* Footer Info & Client Action Controls */}
        <div className="bg-[#1A1C19] p-5 border-t border-[#2D2F2A] shrink-0 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <div>
              <span className="text-[#A5A299] font-medium">Audience:</span>{' '}
              <span className="text-white capitalize font-semibold">{drawing.targetAudience.replace('_', ' ')}</span>
              {drawing.notes && (
                <p className="text-[11px] text-[#A5A299] mt-0.5 line-clamp-1">
                  Note: {drawing.notes}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[#A5A299]">Current Status:</span>
              <span className={`px-3 py-0.5 rounded-full text-xs font-bold ${
                drawing.status === 'Approved'
                  ? 'bg-emerald-800/40 text-emerald-300 border border-emerald-700/50'
                  : drawing.status === 'Revision Requested'
                  ? 'bg-amber-800/40 text-amber-300 border border-amber-700/50'
                  : 'bg-[#5A5A40]/40 text-[#D1CFB9] border border-[#5A5A40]'
              }`}>
                {drawing.status}
              </span>
            </div>
          </div>

          {/* Revision Comments if any */}
          {drawing.revisionComment && (
            <div className="p-3 rounded-xl bg-[#252823] border border-[#2D2F2A] text-xs text-[#D1CFB9]">
              <strong className="block text-amber-300 text-[10px] uppercase font-bold mb-0.5">Revision Feedback / Log:</strong>
              {drawing.revisionComment}
            </div>
          )}

          {/* Client Action Buttons */}
          {(currentRole === 'client' || currentRole === 'owner') && (
            <div className="pt-2 border-t border-[#2D2F2A] flex flex-wrap items-center justify-between gap-2">
              {isRevisionInputOpen ? (
                <div className="w-full flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Describe needed changes (e.g., change veneer color to dark walnut)..."
                    value={revisionText}
                    onChange={(e) => setRevisionText(e.target.value)}
                    className="flex-1 bg-[#252823] border border-[#5A5A40] rounded-xl px-4 py-2 text-xs text-white placeholder-[#8A887E] focus:outline-none"
                  />
                  <button
                    onClick={handleRequestRevisionSubmit}
                    className="px-4 py-2 rounded-xl bg-[#5A5A40] hover:bg-[#4A4A33] text-white font-bold text-xs cursor-pointer"
                  >
                    Submit Revision
                  </button>
                  <button
                    onClick={() => setIsRevisionInputOpen(false)}
                    className="px-3 py-2 rounded-xl bg-[#252823] text-[#A5A299] hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2 w-full justify-end">
                  <button
                    onClick={() => setIsRevisionInputOpen(true)}
                    className="px-5 py-2.5 rounded-full bg-[#252823] hover:bg-[#5A5A40] text-[#D1CFB9] hover:text-white border border-[#2D2F2A] font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Request Changes / Revision</span>
                  </button>

                  <button
                    onClick={handleApprove}
                    className="px-6 py-2.5 rounded-full bg-[#5A5A40] hover:bg-[#4A4A33] text-white font-bold text-xs flex items-center gap-1.5 transition cursor-pointer uppercase tracking-wider shadow-lg"
                  >
                    <Check className="w-4 h-4" />
                    <span>Approve Blueprint</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
