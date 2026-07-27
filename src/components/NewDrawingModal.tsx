import React, { useState } from 'react';
import { X, Plus, FileText, Lock, Check } from 'lucide-react';
import { DrawingType, SiteDrawing, SiteProject, TargetAudience } from '../types';

interface NewDrawingModalProps {
  sites: SiteProject[];
  activeSite: SiteProject | null;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (newDrawing: Omit<SiteDrawing, 'id' | 'uploadedAt' | 'status'>) => void;
}

const PRESET_DRAWINGS = [
  {
    title: 'Living Room 2D Floor Layout',
    url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80',
    type: '2D Floor Plan' as DrawingType
  },
  {
    title: 'Master Bedroom 3D Visual Render',
    url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=80',
    type: '3D Render' as DrawingType
  },
  {
    title: 'False Ceiling Reflected Grid (RCP)',
    url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80',
    type: 'False Ceiling Detail' as DrawingType
  },
  {
    title: 'Modular Kitchen Electrical & Plumbing Elevation',
    url: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&q=80',
    type: 'Woodwork Specification' as DrawingType
  }
];

export const NewDrawingModal: React.FC<NewDrawingModalProps> = ({
  sites,
  activeSite,
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [siteId, setSiteId] = useState<string>(activeSite?.id || sites[0]?.id || '');
  const [title, setTitle] = useState<string>('');
  const [drawingType, setDrawingType] = useState<DrawingType>('2D Floor Plan');
  const [version, setVersion] = useState<string>('v1.0');
  const [fileUrl, setFileUrl] = useState<string>(PRESET_DRAWINGS[0].url);
  const [targetAudience, setTargetAudience] = useState<TargetAudience>('client_and_vendor');
  const [notes, setNotes] = useState<string>('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !fileUrl.trim()) return;

    onSubmit({
      siteId: siteId || activeSite?.id || '',
      title: title.trim(),
      drawingType,
      version: version.trim() || 'v1.0',
      fileUrl: fileUrl.trim(),
      targetAudience,
      notes: notes.trim(),
    });

    setTitle('');
    setNotes('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1A1C19]/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="bg-[#1A1C19] border border-[#2D2F2A] rounded-[28px] w-full max-w-lg text-white shadow-2xl overflow-hidden my-8">
        
        {/* Modal Header */}
        <div className="bg-[#1A1C19] p-6 border-b border-[#2D2F2A] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-[#5A5A40]/30 text-[#D1CFB9] border border-[#5A5A40]/50">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-serif italic font-bold text-white">Upload Design Drawing / Blueprint</h2>
              <p className="text-xs text-[#A5A299]">Enforces screenshot protection & dynamic watermarks</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-[#A5A299] hover:text-white hover:bg-[#252823] transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          {/* Site Selector */}
          <div>
            <label className="block text-[#D1CFB9] font-semibold mb-1">Target Project Site</label>
            <select
              value={siteId}
              onChange={(e) => setSiteId(e.target.value)}
              className="w-full bg-[#252823] border border-[#2D2F2A] rounded-xl p-3 text-white font-medium focus:border-[#5A5A40] focus:outline-none"
            >
              {sites.map((site) => (
                <option key={site.id} value={site.id}>
                  {site.name} ({site.clientName})
                </option>
              ))}
            </select>
          </div>

          {/* Drawing Title */}
          <div>
            <label className="block text-[#D1CFB9] font-semibold mb-1">Drawing Title *</label>
            <input
              type="text"
              placeholder="e.g. Master Suite False Ceiling & Lighting Blueprint"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full bg-[#252823] border border-[#2D2F2A] rounded-xl p-3 text-white placeholder-[#8A887E] focus:border-[#5A5A40] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* Drawing Type */}
            <div>
              <label className="block text-[#D1CFB9] font-semibold mb-1">Drawing Category</label>
              <select
                value={drawingType}
                onChange={(e) => setDrawingType(e.target.value as DrawingType)}
                className="w-full bg-[#252823] border border-[#2D2F2A] rounded-xl p-3 text-white focus:border-[#5A5A40] focus:outline-none"
              >
                <option value="2D Floor Plan">2D Floor Plan</option>
                <option value="3D Render">3D Render</option>
                <option value="Electrical Layout">Electrical Layout</option>
                <option value="Plumbing Diagram">Plumbing Diagram</option>
                <option value="False Ceiling Detail">False Ceiling Detail</option>
                <option value="Elevation">Elevation</option>
                <option value="Woodwork Specification">Woodwork Specification</option>
              </select>
            </div>

            {/* Version */}
            <div>
              <label className="block text-[#D1CFB9] font-semibold mb-1">Version</label>
              <input
                type="text"
                placeholder="v1.0"
                value={version}
                onChange={(e) => setVersion(e.target.value)}
                className="w-full bg-[#252823] border border-[#2D2F2A] rounded-xl p-3 text-white focus:border-[#5A5A40] focus:outline-none"
              />
            </div>
          </div>

          {/* Target Audience */}
          <div>
            <label className="block text-[#D1CFB9] font-semibold mb-1">Target Audience Visibility</label>
            <select
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value as TargetAudience)}
              className="w-full bg-[#252823] border border-[#2D2F2A] rounded-xl p-3 text-white focus:border-[#5A5A40] focus:outline-none"
            >
              <option value="client_and_vendor">Visible to Both Client & Vendor</option>
              <option value="client_only">Client Only (Private Design Renders)</option>
              <option value="vendor_only">Vendor Only (Technical Engineering Specs)</option>
            </select>
          </div>

          {/* Sample Drawing Template Selector */}
          <div>
            <label className="block text-[#D1CFB9] font-semibold mb-1">Select Drawing File / CAD Image</label>
            <div className="grid grid-cols-2 gap-2 mb-2">
              {PRESET_DRAWINGS.map((preset, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => {
                    setFileUrl(preset.url);
                    if (!title) setTitle(preset.title);
                    setDrawingType(preset.type);
                  }}
                  className={`p-2.5 rounded-xl border text-left flex items-center gap-2.5 transition ${
                    fileUrl === preset.url
                      ? 'bg-[#5A5A40]/30 border-[#5A5A40] text-[#D1CFB9]'
                      : 'bg-[#252823] border-[#2D2F2A] text-[#A5A299] hover:text-white'
                  }`}
                >
                  <img src={preset.url} alt="" className="w-10 h-10 object-cover rounded-lg" />
                  <div className="text-[10px] truncate">
                    <div className="font-semibold">{preset.title}</div>
                    <div className="text-[#8A887E]">{preset.type}</div>
                  </div>
                </button>
              ))}
            </div>

            <input
              type="url"
              placeholder="Or paste CAD/Render Image URL (https://...)"
              value={fileUrl}
              onChange={(e) => setFileUrl(e.target.value)}
              className="w-full bg-[#252823] border border-[#2D2F2A] rounded-xl p-3 text-white placeholder-[#8A887E] focus:border-[#5A5A40] focus:outline-none"
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-[#D1CFB9] font-semibold mb-1">Designer Notes / Specs</label>
            <textarea
              rows={2}
              placeholder="Add key measurements, veneer color codes, or contractor notes..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-[#252823] border border-[#2D2F2A] rounded-xl p-3 text-white placeholder-[#8A887E] focus:border-[#5A5A40] focus:outline-none"
            />
          </div>

          {/* Actions */}
          <div className="pt-3 border-t border-[#2D2F2A] flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-full bg-[#252823] hover:bg-[#2D2F2A] text-[#A5A299] font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-[#5A5A40] hover:bg-[#4A4A33] text-white font-bold flex items-center gap-1.5 uppercase tracking-wider cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Publish Drawing</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
