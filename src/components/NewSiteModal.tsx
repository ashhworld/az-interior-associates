import React, { useState } from 'react';
import { X, Plus, Building2, User, Phone, MapPin, Calendar, HardHat } from 'lucide-react';
import { ProjectCategory, ProjectPhase, SiteProject } from '../types';

interface NewSiteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (newSite: Omit<SiteProject, 'id'>) => void;
}

export const NewSiteModal: React.FC<NewSiteModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [name, setName] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [location, setLocation] = useState('');
  const [projectType, setProjectType] = useState<ProjectCategory>('Turnkey');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [estimatedCompletion, setEstimatedCompletion] = useState('');
  const [budgetEstimate, setBudgetEstimate] = useState('₹ 50,000,000');
  const [areaSqFt, setAreaSqFt] = useState<number>(3500);
  const [coverImage, setCoverImage] = useState('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !clientName.trim()) return;

    const code = `AZ${Math.floor(100 + Math.random() * 900)}`;

    onSubmit({
      name: name.trim(),
      clientName: clientName.trim(),
      clientPhone: clientPhone.trim() || '+91 98765 43210',
      clientEmail: clientEmail.trim(),
      location: location.trim() || 'Jubilee Hills, Hyderabad',
      projectType,
      startDate,
      estimatedCompletion: estimatedCompletion || '2026-12-31',
      progress: 5,
      currentPhase: 'Demolition & Site Prep',
      coverImage: coverImage || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      accessCode: code,
      budgetEstimate,
      areaSqFt: Number(areaSqFt) || 3000,
      vendorsAssigned: [
        { vendorName: 'AZ Core Civil Team', trade: 'Civil & Masonry', phone: '+91 98765 00000' }
      ]
    });

    setName('');
    setClientName('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1A1C19]/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="bg-[#1A1C19] border border-[#2D2F2A] rounded-[28px] w-full max-w-xl text-white shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="bg-[#1A1C19] p-6 border-b border-[#2D2F2A] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-[#5A5A40]/30 text-[#D1CFB9] border border-[#5A5A40]/50">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-serif italic font-bold text-white">Create New Project Site</h2>
              <p className="text-xs text-[#A5A299]">Initialize a dedicated feed and drawing vault for a new client</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-[#A5A299] hover:text-white hover:bg-[#252823] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <div>
            <label className="block text-[#D1CFB9] font-semibold mb-1">Site / Project Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Royal Residency 4BHK Villa"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#252823] border border-[#2D2F2A] rounded-xl p-3 text-white placeholder-[#8A887E] focus:border-[#5A5A40] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[#D1CFB9] font-semibold mb-1">Client Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Mr. Rajesh Varma"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full bg-[#252823] border border-[#2D2F2A] rounded-xl p-3 text-white placeholder-[#8A887E] focus:border-[#5A5A40] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[#D1CFB9] font-semibold mb-1">Client Phone</label>
              <input
                type="tel"
                placeholder="+91 98765 43210"
                value={clientPhone}
                onChange={(e) => setClientPhone(e.target.value)}
                className="w-full bg-[#252823] border border-[#2D2F2A] rounded-xl p-3 text-white placeholder-[#8A887E] focus:border-[#5A5A40] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[#D1CFB9] font-semibold mb-1">Project Category</label>
              <select
                value={projectType}
                onChange={(e) => setProjectType(e.target.value as ProjectCategory)}
                className="w-full bg-[#252823] border border-[#2D2F2A] rounded-xl p-3 text-white focus:border-[#5A5A40] focus:outline-none"
              >
                <option value="Turnkey">Turnkey Construction</option>
                <option value="Residential">Residential Interior</option>
                <option value="Commercial">Commercial Workspace</option>
                <option value="Landscape">Landscape & Terrace</option>
                <option value="3D Elevation">3D Elevation</option>
              </select>
            </div>

            <div>
              <label className="block text-[#D1CFB9] font-semibold mb-1">Area (Sq.Ft)</label>
              <input
                type="number"
                value={areaSqFt}
                onChange={(e) => setAreaSqFt(Number(e.target.value))}
                className="w-full bg-[#252823] border border-[#2D2F2A] rounded-xl p-3 text-white focus:border-[#5A5A40] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[#D1CFB9] font-semibold mb-1">Site Address / Location</label>
            <input
              type="text"
              placeholder="e.g. Road No. 36, Jubilee Hills, Hyderabad"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-[#252823] border border-[#2D2F2A] rounded-xl p-3 text-white placeholder-[#8A887E] focus:border-[#5A5A40] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[#D1CFB9] font-semibold mb-1">Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full bg-[#252823] border border-[#2D2F2A] rounded-xl p-3 text-white focus:border-[#5A5A40] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[#D1CFB9] font-semibold mb-1">Estimated Handover</label>
              <input
                type="date"
                value={estimatedCompletion}
                onChange={(e) => setEstimatedCompletion(e.target.value)}
                className="w-full bg-[#252823] border border-[#2D2F2A] rounded-xl p-3 text-white focus:border-[#5A5A40] focus:outline-none"
              />
            </div>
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
              className="px-6 py-2.5 rounded-full bg-[#5A5A40] hover:bg-[#4A4A33] font-bold text-white flex items-center gap-1.5 uppercase tracking-wider cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Create Site Feed</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
