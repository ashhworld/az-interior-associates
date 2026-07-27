import React, { useState } from 'react';
import { X, Plus, Image as ImageIcon, Sparkles, Check, HardHat } from 'lucide-react';
import { SiteProject, SiteUpdate } from '../types';

interface NewUpdateModalProps {
  sites: SiteProject[];
  activeSite: SiteProject | null;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (newUpdate: Omit<SiteUpdate, 'id' | 'timestamp' | 'comments'>) => void;
}

const PRESET_PHOTOS = [
  'https://images.unsplash.com/photo-1558882224-dda166733046?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80',
];

export const NewUpdateModal: React.FC<NewUpdateModalProps> = ({
  sites,
  activeSite,
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [siteId, setSiteId] = useState<string>(activeSite?.id || sites[0]?.id || '');
  const [stageTag, setStageTag] = useState<string>('Woodwork & Modular Carpentry');
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [images, setImages] = useState<string[]>([]);
  const [customImageUrl, setCustomImageUrl] = useState<string>('');
  const [author, setAuthor] = useState<string>('AZ Lead Designer (Er. Khan)');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const today = new Date().toISOString().split('T')[0];

    onSubmit({
      siteId: siteId || activeSite?.id || '',
      date: today,
      stageTag,
      title: title.trim(),
      content: content.trim(),
      images,
      author,
    });

    // Reset
    setTitle('');
    setContent('');
    setImages([]);
    onClose();
  };

  const addPresetImage = (url: string) => {
    if (!images.includes(url)) {
      setImages([...images, url]);
    }
  };

  const removeImage = (url: string) => {
    setImages(images.filter((img) => img !== url));
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1A1C19]/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="bg-[#1A1C19] border border-[#2D2F2A] rounded-[28px] w-full max-w-xl text-white shadow-2xl overflow-hidden my-8">
        {/* Modal Header */}
        <div className="bg-[#1A1C19] p-6 border-b border-[#2D2F2A] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-[#5A5A40]/30 text-[#D1CFB9] border border-[#5A5A40]/50">
              <HardHat className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-serif italic font-bold text-white">Post Daily Site Progress Update</h2>
              <p className="text-xs text-[#A5A299]">Share live photos and site logs with clients & vendors</p>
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

          <div className="grid grid-cols-2 gap-3">
            {/* Stage Tag */}
            <div>
              <label className="block text-[#D1CFB9] font-semibold mb-1">Phase / Stage Tag</label>
              <select
                value={stageTag}
                onChange={(e) => setStageTag(e.target.value)}
                className="w-full bg-[#252823] border border-[#2D2F2A] rounded-xl p-3 text-white focus:border-[#5A5A40] focus:outline-none"
              >
                <option value="Demolition & Site Prep">Demolition & Site Prep</option>
                <option value="Civil & Brickwork">Civil & Brickwork</option>
                <option value="Electrical & Plumbing">Electrical & Plumbing</option>
                <option value="False Ceiling & POP">False Ceiling & POP</option>
                <option value="Woodwork & Modular Carpentry">Woodwork & Modular Carpentry</option>
                <option value="Paint, Wallpaper & Polish">Paint, Wallpaper & Polish</option>
                <option value="Lighting & Fixtures">Lighting & Fixtures</option>
                <option value="Final Polish & Handover">Final Polish & Handover</option>
              </select>
            </div>

            {/* Author */}
            <div>
              <label className="block text-[#D1CFB9] font-semibold mb-1">Author / Engineer Name</label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full bg-[#252823] border border-[#2D2F2A] rounded-xl p-3 text-white focus:border-[#5A5A40] focus:outline-none"
              />
            </div>
          </div>

          {/* Update Title */}
          <div>
            <label className="block text-[#D1CFB9] font-semibold mb-1">Update Title *</label>
            <input
              type="text"
              placeholder="e.g. Master Bedroom Wardrobe Frame Assembly Complete"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full bg-[#252823] border border-[#2D2F2A] rounded-xl p-3 text-white placeholder-[#8A887E] focus:border-[#5A5A40] focus:outline-none"
            />
          </div>

          {/* Description Content */}
          <div>
            <label className="block text-[#D1CFB9] font-semibold mb-1">Detailed Progress Log *</label>
            <textarea
              rows={4}
              placeholder="Describe work completed today, materials delivered, or upcoming milestone instructions..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              className="w-full bg-[#252823] border border-[#2D2F2A] rounded-xl p-3 text-white placeholder-[#8A887E] focus:border-[#5A5A40] focus:outline-none"
            />
          </div>

          {/* Attach Photos */}
          <div>
            <label className="block text-[#D1CFB9] font-semibold mb-1">Attach Site Progress Photos</label>
            
            {/* Quick Sample Photos Picker */}
            <p className="text-[10px] text-[#A5A299] mb-2">Select from sample site camera captures:</p>
            <div className="grid grid-cols-5 gap-2 mb-3">
              {PRESET_PHOTOS.map((url, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => addPresetImage(url)}
                  className={`relative rounded-xl overflow-hidden aspect-square border ${
                    images.includes(url) ? 'border-[#5A5A40] ring-2 ring-[#5A5A40]/50' : 'border-[#2D2F2A] opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={url} alt="Preset" className="w-full h-full object-cover" />
                  {images.includes(url) && (
                    <div className="absolute inset-0 bg-[#5A5A40]/60 flex items-center justify-center text-white">
                      <Check className="w-4 h-4" />
                    </div>
                  )}
                </button>
              ))}
            </div>

            {/* Custom Image URL input */}
            <div className="flex gap-2">
              <input
                type="url"
                placeholder="Or paste image URL (https://...)"
                value={customImageUrl}
                onChange={(e) => setCustomImageUrl(e.target.value)}
                className="flex-1 bg-[#252823] border border-[#2D2F2A] rounded-xl px-3 py-2 text-white placeholder-[#8A887E]"
              />
              <button
                type="button"
                onClick={() => {
                  if (customImageUrl && !images.includes(customImageUrl)) {
                    setImages([...images, customImageUrl]);
                    setCustomImageUrl('');
                  }
                }}
                className="px-4 py-2 rounded-xl bg-[#252823] hover:bg-[#2D2F2A] font-semibold text-white border border-[#2D2F2A]"
              >
                Add
              </button>
            </div>

            {/* Selected Images List */}
            {images.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {images.map((img, i) => (
                  <div key={i} className="relative group rounded-xl overflow-hidden w-12 h-12 border border-[#2D2F2A]">
                    <img src={img} alt="Selected" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(img)}
                      className="absolute inset-0 bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Form Actions */}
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
              <span>Publish Site Update</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
