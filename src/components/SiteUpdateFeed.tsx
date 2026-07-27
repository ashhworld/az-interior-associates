import React, { useState } from 'react';
import { 
  Building2, 
  Calendar, 
  Clock, 
  Plus, 
  MessageSquare, 
  Send, 
  Image as ImageIcon, 
  CheckCircle2, 
  Sparkles, 
  User, 
  Filter, 
  HardHat, 
  ChevronRight,
  Phone,
  MapPin,
  Tag
} from 'lucide-react';
import { SiteProject, SiteUpdate, UserRole, UpdateComment } from '../types';

interface SiteUpdateFeedProps {
  activeSite: SiteProject | null;
  updates: SiteUpdate[];
  currentRole: UserRole;
  onPostUpdateClick: () => void;
  onAddComment: (updateId: string, text: string) => void;
  allSites: SiteProject[];
  onSelectSite: (site: SiteProject) => void;
}

export const SiteUpdateFeed: React.FC<SiteUpdateFeedProps> = ({
  activeSite,
  updates,
  currentRole,
  onPostUpdateClick,
  onAddComment,
  allSites,
  onSelectSite,
}) => {
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [commentInputs, setCommentInputs] = useState<{ [key: string]: string }>({});
  const [activePhotoModal, setActivePhotoModal] = useState<string | null>(null);

  if (!activeSite) {
    return (
      <div className="max-w-4xl mx-auto my-12 p-8 text-center bg-white rounded-[32px] shadow-[0_10px_40px_rgba(90,90,64,0.05)] border border-[#E5E2D9]">
        <Building2 className="w-12 h-12 mx-auto text-[#5A5A40] mb-4" />
        <h2 className="text-2xl font-serif italic text-[#1A1C19] mb-2">
          No Active Project Site Selected
        </h2>
        <p className="text-xs text-[#6A6A5A] max-w-md mx-auto mb-6">
          Please select an active project site to view daily progress logs, photos, and live site timelines.
        </p>

        <div className="grid sm:grid-cols-2 gap-4 max-w-xl mx-auto text-left">
          {allSites.map((site) => (
            <button
              key={site.id}
              onClick={() => onSelectSite(site)}
              className="p-5 rounded-2xl border border-[#E5E2D9] bg-[#F9F7F2] hover:border-[#5A5A40] transition group cursor-pointer"
            >
              <div className="text-sm font-bold text-[#1A1C19] group-hover:text-[#5A5A40] transition font-serif italic">
                {site.name}
              </div>
              <div className="text-xs text-[#6A6A5A] mt-1">
                Client: {site.clientName} • {site.progress}% Done
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Filter updates by active site and stage tag
  const siteUpdates = updates.filter((u) => u.siteId === activeSite.id);
  
  const stageTags = ['All', ...Array.from(new Set(siteUpdates.map((u) => u.stageTag)))];

  const filteredUpdates = selectedTag === 'All'
    ? siteUpdates
    : siteUpdates.filter((u) => u.stageTag === selectedTag);

  const handleCommentSubmit = (updateId: string) => {
    const text = commentInputs[updateId];
    if (!text || !text.trim()) return;
    onAddComment(updateId, text.trim());
    setCommentInputs((prev) => ({ ...prev, [updateId]: '' }));
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Site Header Summary Card */}
      <div className="bg-[#1A1C19] text-[#F9F7F2] rounded-[32px] p-8 shadow-xl border border-[#2D2F2A] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#5A5A40]/15 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-[#D1CFB9] font-bold uppercase tracking-wider">
              <span className="px-3 py-0.5 rounded-full bg-[#5A5A40]/40 border border-[#5A5A40]/60">
                {activeSite.projectType} Project
              </span>
              <span>• Code: {activeSite.accessCode}</span>
            </div>

            <h1 className="text-3xl md:text-4xl font-serif italic text-white tracking-tight">
              {activeSite.name}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#A5A299]">
              <span className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#D1CFB9]" />
                Client: <strong className="text-white">{activeSite.clientName}</strong>
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-300" />
                {activeSite.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                Est. Completion: <strong className="text-white">{activeSite.estimatedCompletion}</strong>
              </span>
            </div>
          </div>

          {/* Progress Circle & Post Button */}
          <div className="flex items-center gap-4 border-t md:border-t-0 md:border-l border-[#2D2F2A] pt-4 md:pt-0 md:pl-6">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-serif italic font-bold text-[#D1CFB9]">
                {activeSite.progress}%
              </div>
              <div className="text-[10px] text-[#A5A299] uppercase tracking-widest font-semibold">
                Overall Progress
              </div>
            </div>

            {currentRole === 'owner' && (
              <button
                onClick={onPostUpdateClick}
                className="flex items-center gap-2 px-5 py-3 rounded-full bg-[#5A5A40] hover:bg-[#4A4A33] text-white font-bold text-xs tracking-wider uppercase transition cursor-pointer shadow-lg shadow-black/20"
              >
                <Plus className="w-4 h-4" />
                <span>POST SITE UPDATE</span>
              </button>
            )}
          </div>
        </div>

        {/* Phase Progress Bar */}
        <div className="mt-6 pt-4 border-t border-[#2D2F2A]">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="text-[#A5A299]">Current Phase:</span>
            <span className="text-[#D1CFB9] font-bold font-serif italic text-sm">{activeSite.currentPhase}</span>
          </div>
          <div className="w-full bg-[#252823] h-2 rounded-full overflow-hidden">
            <div 
              className="bg-[#5A5A40] h-full transition-all duration-500 rounded-full"
              style={{ width: `${activeSite.progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Stage Tag Filters */}
      {stageTags.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          <span className="text-xs text-[#8A887E] font-semibold flex items-center gap-1 shrink-0 uppercase tracking-wider">
            <Filter className="w-3 h-3 text-[#5A5A40]" /> Phase:
          </span>
          {stageTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition cursor-pointer ${
                selectedTag === tag
                  ? 'bg-[#5A5A40] text-white shadow-md'
                  : 'bg-[#EBE9E0] text-[#6A6A5A] hover:bg-[#D1CFB9]'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      {/* Timeline Updates Feed */}
      <div className="space-y-6">
        {filteredUpdates.length === 0 ? (
          <div className="bg-white p-8 rounded-[32px] text-center border border-[#E5E2D9] shadow-sm">
            <Sparkles className="w-8 h-8 text-[#5A5A40] mx-auto mb-2" />
            <h3 className="text-lg font-serif italic text-[#1A1C19]">
              No Site Updates Logged Yet
            </h3>
            <p className="text-xs text-[#6A6A5A] mt-1">
              {currentRole === 'owner' 
                ? 'Click "Post Site Update" above to upload photos and daily site progress notes.'
                : 'Your designer will post live photos and site logs here as work progresses.'}
            </p>
          </div>
        ) : (
          filteredUpdates.map((update) => (
            <div
              key={update.id}
              className="bg-white rounded-[32px] p-8 shadow-[0_10px_40px_rgba(90,90,64,0.05)] border border-[#E5E2D9] relative group hover:border-[#5A5A40]/40 transition"
            >
              {/* Top Meta info */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-4 border-b border-[#F0EEE6]">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#EBE9E0] text-[#5A5A40] text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 border border-[#D1CFB9]">
                    <Tag className="w-3 h-3" />
                    {update.stageTag}
                  </span>
                  <span className="text-xs text-[#8A887E] flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {update.date}
                  </span>
                </div>

                <div className="text-xs text-[#6A6A5A] font-medium flex items-center gap-1">
                  <HardHat className="w-3.5 h-3.5 text-[#5A5A40]" />
                  Logged by: <span className="text-[#1A1C19] font-bold">{update.author}</span>
                </div>
              </div>

              {/* Title & Body Content */}
              <h3 className="text-xl font-serif italic text-[#1A1C19] mb-2 font-bold">
                {update.title}
              </h3>
              <p className="text-xs text-[#6A6A5A] leading-relaxed mb-6 whitespace-pre-line">
                {update.content}
              </p>

              {/* Photos Grid */}
              {update.images && update.images.length > 0 && (
                <div className={`grid gap-4 mb-6 ${update.images.length === 1 ? 'grid-cols-1' : 'grid-cols-2 md:grid-cols-3'}`}>
                  {update.images.map((imgUrl, imgIdx) => (
                    <div
                      key={imgIdx}
                      onClick={() => setActivePhotoModal(imgUrl)}
                      className="relative rounded-2xl overflow-hidden aspect-video bg-[#EBE9E0] border border-[#E5E2D9] cursor-pointer group/img shadow-sm"
                    >
                      <img
                        src={imgUrl}
                        alt={`Site Progress Photo ${imgIdx + 1}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover/img:scale-105 transition duration-300"
                      />
                      <div className="absolute inset-0 bg-[#5A5A40]/20 opacity-0 group-hover/img:opacity-100 transition flex items-center justify-center text-white text-xs font-semibold backdrop-blur-xs">
                        Click to Enlarge
                      </div>
                      
                      {/* Watermark Tag on Site Photos */}
                      <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-black/60 text-[9px] text-white/90 tracking-wider uppercase font-mono backdrop-blur-sm pointer-events-none">
                        AZ INTERIOR • {activeSite.accessCode}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Interactive Comments Section */}
              <div className="bg-[#F9F7F2] rounded-2xl p-5 border border-[#E5E2D9]">
                <div className="flex items-center gap-2 text-xs font-bold text-[#1A1C19] mb-3">
                  <MessageSquare className="w-3.5 h-3.5 text-[#5A5A40]" />
                  <span>Discussion & Feedback ({update.comments?.length || 0})</span>
                </div>

                {/* Existing Comments List */}
                {update.comments && update.comments.length > 0 ? (
                  <div className="space-y-2.5 mb-3 max-h-48 overflow-y-auto pr-1">
                    {update.comments.map((comment) => (
                      <div
                        key={comment.id}
                        className="p-3 rounded-xl bg-white border border-[#E5E2D9] text-xs"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-[#1A1C19] flex items-center gap-1.5">
                            {comment.user}
                            <span className={`text-[9px] px-2 py-0.5 rounded-full font-semibold uppercase ${
                              comment.role === 'client' ? 'bg-[#2E5B88]/10 text-[#2E5B88]' : 'bg-[#5A5A40]/15 text-[#5A5A40]'
                            }`}>
                              {comment.role}
                            </span>
                          </span>
                          <span className="text-[10px] text-[#8A887E]">{comment.timestamp}</span>
                        </div>
                        <p className="text-[#6A6A5A]">{comment.text}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[11px] text-[#8A887E] italic mb-3">
                    No questions logged yet for this site update.
                  </p>
                )}

                {/* New Comment Input */}
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder={
                      currentRole === 'client' 
                        ? 'Ask a question or reply to this update...' 
                        : 'Reply as AZ Interior Team...'
                    }
                    value={commentInputs[update.id] || ''}
                    onChange={(e) => setCommentInputs({ ...commentInputs, [update.id]: e.target.value })}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleCommentSubmit(update.id);
                    }}
                    className="flex-1 bg-white border border-[#E5E2D9] rounded-xl px-3.5 py-2 text-xs text-[#1A1C19] placeholder-[#8A887E] focus:outline-none focus:border-[#5A5A40]"
                  />
                  <button
                    onClick={() => handleCommentSubmit(update.id)}
                    className="px-4 py-2 rounded-xl bg-[#5A5A40] hover:bg-[#4A4A33] text-white text-xs font-bold flex items-center gap-1 transition cursor-pointer shrink-0"
                  >
                    <Send className="w-3 h-3" />
                    <span>Send</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Lightbox Modal for Enlarged Photos */}
      {activePhotoModal && (
        <div 
          onClick={() => setActivePhotoModal(null)}
          className="fixed inset-0 z-50 bg-[#1A1C19]/90 flex items-center justify-center p-4 cursor-zoom-out animate-fade-in backdrop-blur-sm"
        >
          <div className="relative max-w-4xl w-full max-h-[90vh]">
            <img
              src={activePhotoModal}
              alt="Site Update Enlarged"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain rounded-2xl shadow-2xl border border-white/10"
            />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-[#1A1C19]/80 text-[#F9F7F2] text-xs font-serif italic backdrop-blur-md border border-white/10">
              AZ INTERIOR SITE LOG • {activeSite.name}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
