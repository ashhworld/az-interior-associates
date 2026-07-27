import React, { useState } from 'react';
import { 
  Building2, 
  Plus, 
  Share2, 
  RotateCcw, 
  Edit3, 
  Trash2, 
  Users, 
  HardHat, 
  CheckCircle2, 
  Lock, 
  Layers, 
  ExternalLink,
  ChevronRight,
  User,
  Phone,
  MapPin,
  Sparkles
} from 'lucide-react';
import { ProjectPhase, SiteDrawing, SiteProject, SiteUpdate } from '../types';

interface AdminPanelProps {
  sites: SiteProject[];
  updates: SiteUpdate[];
  drawings: SiteDrawing[];
  onNewSiteClick: () => void;
  onUpdateSiteProgress: (siteId: string, newProgress: number, newPhase: ProjectPhase) => void;
  onOpenShareModal: (site: SiteProject) => void;
  onResetData: () => void;
  onSelectSite: (site: SiteProject) => void;
}

const PHASES: ProjectPhase[] = [
  'Demolition & Site Prep',
  'Civil & Brickwork',
  'Electrical & Plumbing',
  'False Ceiling & POP',
  'Woodwork & Modular Carpentry',
  'Paint, Wallpaper & Polish',
  'Lighting & Fixtures',
  'Final Polish & Handover'
];

export const AdminPanel: React.FC<AdminPanelProps> = ({
  sites,
  updates,
  drawings,
  onNewSiteClick,
  onUpdateSiteProgress,
  onOpenShareModal,
  onResetData,
  onSelectSite,
}) => {
  const [editingProgressSiteId, setEditingProgressSiteId] = useState<string | null>(null);
  const [progressVal, setProgressVal] = useState<number>(0);
  const [phaseVal, setPhaseVal] = useState<ProjectPhase>('Demolition & Site Prep');

  const avgProgress = Math.round(
    sites.reduce((acc, s) => acc + s.progress, 0) / (sites.length || 1)
  );

  const startEditProgress = (site: SiteProject) => {
    setEditingProgressSiteId(site.id);
    setProgressVal(site.progress);
    setPhaseVal(site.currentPhase);
  };

  const saveProgress = (siteId: string) => {
    onUpdateSiteProgress(siteId, progressVal, phaseVal);
    setEditingProgressSiteId(null);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-16">
      {/* Banner */}
      <div className="bg-[#1A1C19] text-[#F9F7F2] rounded-[32px] p-8 shadow-xl border border-[#2D2F2A] relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#5A5A40]/40 text-[#D1CFB9] text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" /> Owner & Lead Designer Portal
            </div>
            <h1 className="text-3xl font-serif italic font-bold text-white">
              AZ Interior Management Console
            </h1>
            <p className="text-xs text-[#A5A299] mt-1">
              Manage client sites, update progress metrics, issue direct share links, and inspect vendor drawings.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onNewSiteClick}
              className="px-5 py-3 rounded-full bg-[#5A5A40] hover:bg-[#4A4A33] text-white font-bold text-xs uppercase tracking-wider shadow-lg transition cursor-pointer flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Site</span>
            </button>

            <button
              onClick={onResetData}
              className="px-4 py-3 rounded-full bg-[#252823] hover:bg-[#5A5A40] text-[#A5A299] hover:text-white font-medium text-xs border border-[#2D2F2A] transition cursor-pointer flex items-center gap-1"
              title="Reset to default sample sites & drawings"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Demo Data</span>
            </button>
          </div>
        </div>

        {/* Executive Metrics Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 mt-6 border-t border-[#2D2F2A] text-xs">
          <div className="bg-[#252823] p-4 rounded-2xl border border-[#2D2F2A]">
            <div className="text-[#A5A299] text-[10px] uppercase font-bold">Active Project Sites</div>
            <div className="text-2xl font-serif italic font-bold text-white mt-1">{sites.length}</div>
          </div>
          <div className="bg-[#252823] p-4 rounded-2xl border border-[#2D2F2A]">
            <div className="text-[#A5A299] text-[10px] uppercase font-bold">Average Progress</div>
            <div className="text-2xl font-serif italic font-bold text-emerald-400 mt-1">{avgProgress}%</div>
          </div>
          <div className="bg-[#252823] p-4 rounded-2xl border border-[#2D2F2A]">
            <div className="text-[#A5A299] text-[10px] uppercase font-bold">Design Drawings</div>
            <div className="text-2xl font-serif italic font-bold text-amber-300 mt-1">{drawings.length}</div>
          </div>
          <div className="bg-[#252823] p-4 rounded-2xl border border-[#2D2F2A]">
            <div className="text-[#A5A299] text-[10px] uppercase font-bold">Daily Site Logs</div>
            <div className="text-2xl font-serif italic font-bold text-[#D1CFB9] mt-1">{updates.length}</div>
          </div>
        </div>
      </div>

      {/* Sites List */}
      <div className="space-y-4">
        <h2 className="text-2xl font-serif italic font-bold text-[#1A1C19] flex items-center gap-2">
          <Building2 className="w-5 h-5 text-[#5A5A40]" />
          Ongoing Project Sites ({sites.length})
        </h2>

        <div className="grid gap-4">
          {sites.map((site) => {
            const siteUpdatesCount = updates.filter((u) => u.siteId === site.id).length;
            const siteDrawingsCount = drawings.filter((d) => d.siteId === site.id).length;

            return (
              <div
                key={site.id}
                className="bg-white rounded-[28px] p-6 shadow-[0_10px_30px_rgba(90,90,64,0.05)] border border-[#E5E2D9] space-y-4"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#F0EEE6]">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-0.5 rounded-full bg-[#EBE9E0] text-[#5A5A40] text-[10px] font-bold uppercase border border-[#D1CFB9]">
                        {site.projectType}
                      </span>
                      <span className="text-xs font-mono text-[#8A887E]">Access Code: {site.accessCode}</span>
                    </div>

                    <h3 className="text-xl font-serif italic font-bold text-[#1A1C19]">
                      {site.name}
                    </h3>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#6A6A5A]">
                      <span className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5 text-[#5A5A40]" />
                        Client: <strong className="text-[#1A1C19]">{site.clientName}</strong> ({site.clientPhone})
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-amber-500" />
                        {site.location}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => onSelectSite(site)}
                      className="px-4 py-2 rounded-full bg-[#F9F7F2] hover:bg-[#EBE9E0] text-[#1A1C19] font-semibold text-xs border border-[#E5E2D9] transition cursor-pointer flex items-center gap-1"
                    >
                      <Layers className="w-3.5 h-3.5 text-[#5A5A40]" />
                      <span>Open Site Feed</span>
                    </button>

                    <button
                      onClick={() => onOpenShareModal(site)}
                      className="px-4 py-2 rounded-full bg-[#5A5A40] hover:bg-[#4A4A33] text-white font-semibold text-xs shadow transition cursor-pointer flex items-center gap-1 uppercase tracking-wider"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Client Share Link</span>
                    </button>
                  </div>
                </div>

                {/* Progress & Phase Edit Bar */}
                {editingProgressSiteId === site.id ? (
                  <div className="p-4 rounded-2xl bg-[#F9F7F2] border border-[#E5E2D9] space-y-3 text-xs">
                    <div className="font-bold text-[#1A1C19]">Update Site Status & Phase</div>
                    
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[#6A6A5A] mb-1">Progress Percentage: {progressVal}%</label>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={progressVal}
                          onChange={(e) => setProgressVal(Number(e.target.value))}
                          className="w-full accent-[#5A5A40]"
                        />
                      </div>

                      <div>
                        <label className="block text-[#6A6A5A] mb-1">Current Active Phase</label>
                        <select
                          value={phaseVal}
                          onChange={(e) => setPhaseVal(e.target.value as ProjectPhase)}
                          className="w-full bg-white border border-[#E5E2D9] rounded-xl p-2 text-[#1A1C19] font-medium focus:outline-none focus:border-[#5A5A40]"
                        >
                          {PHASES.map((p) => (
                            <option key={p} value={p}>{p}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 justify-end">
                      <button
                        onClick={() => setEditingProgressSiteId(null)}
                        className="px-3 py-1.5 rounded-xl bg-[#EBE9E0] text-[#6A6A5A] font-semibold cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => saveProgress(site.id)}
                        className="px-4 py-1.5 rounded-xl bg-[#5A5A40] text-white font-bold cursor-pointer"
                      >
                        Save Status
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[#6A6A5A] font-medium">
                          Phase: <strong className="text-[#5A5A40] font-serif italic text-sm">{site.currentPhase}</strong>
                        </span>
                        <span className="font-bold text-[#1A1C19]">{site.progress}% Complete</span>
                      </div>
                      <div className="w-full bg-[#EBE9E0] h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-[#5A5A40] h-full rounded-full"
                          style={{ width: `${site.progress}%` }}
                        />
                      </div>
                    </div>

                    <button
                      onClick={() => startEditProgress(site)}
                      className="px-3.5 py-1.5 rounded-full bg-[#F9F7F2] border border-[#E5E2D9] text-[#6A6A5A] hover:text-[#5A5A40] font-medium transition flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Adjust Progress</span>
                    </button>
                  </div>
                )}

                {/* Sub-counts & Vendors */}
                <div className="pt-2 flex flex-wrap items-center justify-between text-xs text-[#6A6A5A] border-t border-[#F0EEE6]">
                  <div className="flex items-center gap-4">
                    <span>Logs: <strong className="text-[#1A1C19]">{siteUpdatesCount}</strong></span>
                    <span>Drawings: <strong className="text-[#1A1C19]">{siteDrawingsCount}</strong></span>
                    <span>Est. Budget: <strong className="text-[#1A1C19]">{site.budgetEstimate || 'N/A'}</strong></span>
                  </div>

                  <div className="flex items-center gap-1 text-[11px] text-[#8A887E]">
                    <HardHat className="w-3.5 h-3.5 text-[#5A5A40]" />
                    <span>Assigned Vendors: {site.vendorsAssigned.map((v) => v.vendorName).join(', ')}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
