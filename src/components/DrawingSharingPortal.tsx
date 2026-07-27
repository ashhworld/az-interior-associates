import React, { useState } from 'react';
import { 
  Lock, 
  ShieldCheck, 
  Eye, 
  Plus, 
  FileText, 
  CheckCircle2, 
  RotateCcw, 
  Clock, 
  Filter, 
  Building2, 
  Sparkles,
  Info,
  Layers,
  Check
} from 'lucide-react';
import { SiteDrawing, SiteProject, UserRole } from '../types';
import { DrawingViewerModal } from './DrawingViewerModal';

interface DrawingSharingPortalProps {
  activeSite: SiteProject | null;
  drawings: SiteDrawing[];
  currentRole: UserRole;
  onUploadDrawingClick: () => void;
  onUpdateDrawingStatus: (drawingId: string, status: 'Approved' | 'Revision Requested', comment?: string) => void;
}

export const DrawingSharingPortal: React.FC<DrawingSharingPortalProps> = ({
  activeSite,
  drawings,
  currentRole,
  onUploadDrawingClick,
  onUpdateDrawingStatus,
}) => {
  const [selectedType, setSelectedType] = useState<string>('All');
  const [activeViewerDrawing, setActiveViewerDrawing] = useState<SiteDrawing | null>(null);

  if (!activeSite) {
    return (
      <div className="max-w-4xl mx-auto my-12 p-8 text-center bg-white rounded-[32px] shadow-[0_10px_40px_rgba(90,90,64,0.05)] border border-[#E5E2D9]">
        <Lock className="w-12 h-12 mx-auto text-[#5A5A40] mb-4" />
        <h2 className="text-2xl font-serif italic text-[#1A1C19] mb-2">
          Select a Site to View Protected Drawings
        </h2>
        <p className="text-xs text-[#6A6A5A] max-w-md mx-auto">
          Design blueprints, CAD layouts, and 3D renderings are partitioned per site with screenshot protection and custom client watermarking.
        </p>
      </div>
    );
  }

  // Filter drawings by site and user role audience
  const siteDrawings = drawings.filter((d) => {
    if (d.siteId !== activeSite.id) return false;
    
    if (currentRole === 'owner') return true;
    if (currentRole === 'client') {
      return d.targetAudience === 'client_and_vendor' || d.targetAudience === 'client_only';
    }
    if (currentRole === 'vendor') {
      return d.targetAudience === 'client_and_vendor' || d.targetAudience === 'vendor_only';
    }
    return true;
  });

  const categories = ['All', '2D Floor Plan', '3D Render', 'Electrical Layout', 'False Ceiling Detail', 'Woodwork Specification'];

  const filteredDrawings = selectedType === 'All'
    ? siteDrawings
    : siteDrawings.filter((d) => d.drawingType === selectedType);

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Banner / Header */}
      <div className="bg-[#1A1C19] text-[#F9F7F2] rounded-[32px] p-8 shadow-xl border border-[#2D2F2A] relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#D1CFB9] font-bold uppercase tracking-wider mb-1">
              <ShieldCheck className="w-4 h-4 text-[#5A5A40]" />
              <span>AZ DRM Blueprint Vault • Screenshot Protection Enforced</span>
            </div>
            <h1 className="text-3xl font-serif italic font-bold text-white">
              Design Drawings & Blueprints
            </h1>
            <p className="text-xs text-[#A5A299] mt-1 max-w-xl">
              Site: <strong className="text-white">{activeSite.name}</strong> ({activeSite.clientName}). 
              Viewing is secured with dynamic watermarks and automatic capture prevention.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {currentRole === 'owner' && (
              <button
                onClick={onUploadDrawingClick}
                className="flex items-center gap-2 px-5 py-3 rounded-full bg-[#5A5A40] hover:bg-[#4A4A33] text-white font-bold text-xs uppercase tracking-wider transition cursor-pointer shadow-lg"
              >
                <Plus className="w-4 h-4" />
                <span>Upload Design Drawing</span>
              </button>
            )}
          </div>
        </div>

        {/* Security Disclosure Notice */}
        <div className="mt-4 pt-3 border-t border-[#2D2F2A] flex items-center justify-between text-[11px] text-[#A5A299]">
          <span className="flex items-center gap-1.5 text-[#D1CFB9]">
            <Info className="w-3.5 h-3.5 shrink-0" />
            Note: Screen capture prevention triggers a protective blackout shield when window focus changes.
          </span>
          <span className="font-mono text-[#8A887E] hidden sm:inline">AZ DRM v2.4</span>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedType(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition cursor-pointer ${
              selectedType === cat
                ? 'bg-[#5A5A40] text-white shadow-md'
                : 'bg-[#EBE9E0] text-[#6A6A5A] hover:bg-[#D1CFB9]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Drawings Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDrawings.length === 0 ? (
          <div className="col-span-full bg-white p-8 rounded-[32px] text-center border border-[#E5E2D9] shadow-sm">
            <Lock className="w-8 h-8 text-[#5A5A40] mx-auto mb-2" />
            <h3 className="text-lg font-serif italic text-[#1A1C19]">
              No Drawings Uploaded for this Category
            </h3>
            <p className="text-xs text-[#6A6A5A] mt-1">
              {currentRole === 'owner' 
                ? 'Click "Upload Design Drawing" above to share 2D floor plans or 3D renders.' 
                : 'Your designer will upload technical drawings and 3D renders here for your review.'}
            </p>
          </div>
        ) : (
          filteredDrawings.map((drawing) => (
            <div
              key={drawing.id}
              className="bg-white rounded-[28px] overflow-hidden shadow-[0_10px_30px_rgba(90,90,64,0.05)] border border-[#E5E2D9] hover:border-[#5A5A40]/40 transition flex flex-col group"
            >
              {/* Image Preview with Watermark & Security Overlay Badge */}
              <div 
                onClick={() => setActiveViewerDrawing(drawing)}
                className="relative aspect-video bg-[#1A1C19] overflow-hidden cursor-pointer group-hover:opacity-95 transition"
              >
                <img
                  src={drawing.fileUrl}
                  alt={drawing.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />

                {/* Diagonal Watermark simulation in card */}
                <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(45deg,transparent_45%,rgba(90,90,64,0.25)_50%,transparent_55%)] flex items-center justify-center">
                  <span className="text-[10px] font-black tracking-widest text-[#D1CFB9]/90 uppercase rotate-[-20deg] select-none">
                    CONFIDENTIAL • AZ INTERIOR
                  </span>
                </div>

                {/* Badges */}
                <div className="absolute top-2 left-2 flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded bg-black/70 text-white font-mono text-[10px] backdrop-blur-sm border border-white/10">
                    {drawing.version}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#5A5A40] text-white font-extrabold text-[9px] backdrop-blur-sm">
                    {drawing.drawingType}
                  </span>
                </div>

                <div className="absolute top-2 right-2">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold backdrop-blur-md ${
                    drawing.status === 'Approved'
                      ? 'bg-emerald-700/90 text-white'
                      : drawing.status === 'Revision Requested'
                      ? 'bg-amber-700/90 text-white'
                      : 'bg-[#2E5B88]/90 text-white'
                  }`}>
                    {drawing.status}
                  </span>
                </div>

                {/* Hover Action Overlay */}
                <div className="absolute inset-0 bg-[#1A1C19]/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white text-xs font-bold gap-2 backdrop-blur-xs">
                  <Eye className="w-4 h-4 text-[#D1CFB9]" />
                  <span>Open Protected Viewer</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-serif italic font-bold text-lg text-[#1A1C19] line-clamp-2 mb-1">
                    {drawing.title}
                  </h3>
                  <p className="text-xs text-[#6A6A5A] line-clamp-2 leading-relaxed">
                    {drawing.notes || 'Includes exact technical dimensions and electrical specs.'}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#F0EEE6] flex items-center justify-between text-[11px] text-[#8A887E]">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#8A887E]" />
                    Uploaded: {drawing.uploadedAt}
                  </span>

                  <button
                    onClick={() => setActiveViewerDrawing(drawing)}
                    className="px-3.5 py-1.5 rounded-full bg-[#EBE9E0] hover:bg-[#5A5A40] text-[#5A5A40] hover:text-white font-bold transition flex items-center gap-1 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Protected Drawing Viewer Modal */}
      <DrawingViewerModal
        drawing={activeViewerDrawing}
        activeSite={activeSite}
        currentRole={currentRole}
        isOpen={!!activeViewerDrawing}
        onClose={() => setActiveViewerDrawing(null)}
        onUpdateStatus={onUpdateDrawingStatus}
      />
    </div>
  );
};
