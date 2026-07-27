import React, { useState } from 'react';
import azLogo from '../assets/images/az_logo_clean_1785080257024.jpg';
import { 
  X, 
  Share2, 
  Copy, 
  Check, 
  Smartphone, 
  QrCode, 
  Send, 
  Link2, 
  Globe, 
  Lock, 
  Building2,
  ExternalLink
} from 'lucide-react';
import { SiteProject, UserRole } from '../types';
import { generateShareableLink, generateWhatsAppLink } from '../utils/urlHelper';

interface ShareableLinkModalProps {
  sites: SiteProject[];
  activeSite: SiteProject | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ShareableLinkModal: React.FC<ShareableLinkModalProps> = ({
  sites,
  activeSite,
  isOpen,
  onClose,
}) => {
  const [selectedSiteId, setSelectedSiteId] = useState<string>(activeSite?.id || sites[0]?.id || '');
  const [selectedRole, setSelectedRole] = useState<UserRole>('client');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const targetSite = sites.find((s) => s.id === selectedSiteId) || sites[0];

  const shareableUrl = generateShareableLink(
    targetSite.id,
    selectedRole,
    targetSite.accessCode
  );

  const handleCopy = () => {
    navigator.clipboard.writeText(shareableUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const whatsAppText = `Hello ${targetSite.clientName}, here is your live AZ Interior Associates site portal link for ${targetSite.name}:\n\n${shareableUrl}\n\nNo app store download needed! Open in your browser to view daily photos, 2D floor plans, and project progress. Access Code: ${targetSite.accessCode}`;

  const whatsAppUrl = targetSite.clientPhone
    ? generateWhatsAppLink(targetSite.clientPhone, whatsAppText)
    : `https://wa.me/?text=${encodeURIComponent(whatsAppText)}`;

  return (
    <div className="fixed inset-0 z-50 bg-[#1A1C19]/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="bg-[#1A1C19] border border-[#2D2F2A] rounded-[28px] w-full max-w-lg text-white shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="bg-[#1A1C19] p-6 border-b border-[#2D2F2A] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white p-0.5 border border-white/40 overflow-hidden shrink-0 shadow-md">
              <img
                src={azLogo}
                alt="AZ Interior Logo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain rounded-xl"
              />
            </div>
            <div>
              <h2 className="text-xl font-serif italic font-bold text-white">Generate Direct Shareable Link</h2>
              <p className="text-xs text-[#A5A299]">Instant web portal link for clients & vendors (No app download required)</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-[#A5A299] hover:text-white hover:bg-[#252823] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-4 text-xs">
          {/* Site Selector */}
          <div>
            <label className="block text-[#D1CFB9] font-semibold mb-1">Select Site / Project</label>
            <select
              value={selectedSiteId}
              onChange={(e) => setSelectedSiteId(e.target.value)}
              className="w-full bg-[#252823] border border-[#2D2F2A] rounded-xl p-3 text-white font-medium focus:border-[#5A5A40] focus:outline-none"
            >
              {sites.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.clientName})
                </option>
              ))}
            </select>
          </div>

          {/* Role Access Level */}
          <div>
            <label className="block text-[#D1CFB9] font-semibold mb-1">Target Access Role</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSelectedRole('client')}
                className={`p-3 rounded-2xl border text-left flex items-center gap-2.5 transition cursor-pointer ${
                  selectedRole === 'client'
                    ? 'bg-[#5A5A40]/40 border-[#5A5A40] text-[#D1CFB9]'
                    : 'bg-[#252823] border-[#2D2F2A] text-[#A5A299]'
                }`}
              >
                <Smartphone className="w-4 h-4 text-[#D1CFB9]" />
                <div>
                  <div className="font-bold">Client Link</div>
                  <div className="text-[10px] text-[#8A887E]">Site updates & approved drawings</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedRole('vendor')}
                className={`p-3 rounded-2xl border text-left flex items-center gap-2.5 transition cursor-pointer ${
                  selectedRole === 'vendor'
                    ? 'bg-[#5A5A40]/40 border-[#5A5A40] text-[#D1CFB9]'
                    : 'bg-[#252823] border-[#2D2F2A] text-[#A5A299]'
                }`}
              >
                <Smartphone className="w-4 h-4 text-amber-300" />
                <div>
                  <div className="font-bold">Vendor Link</div>
                  <div className="text-[10px] text-[#8A887E]">Technical CAD specs & drawings</div>
                </div>
              </button>
            </div>
          </div>

          {/* Generated URL Field */}
          <div>
            <label className="block text-[#D1CFB9] font-semibold mb-1">Generated Direct Link</label>
            <div className="flex items-center gap-2 bg-[#252823] border border-[#2D2F2A] rounded-xl p-2.5">
              <Link2 className="w-4 h-4 text-[#5A5A40] shrink-0" />
              <input
                type="text"
                readOnly
                value={shareableUrl}
                className="bg-transparent flex-1 font-mono text-[11px] text-[#D1CFB9] focus:outline-none truncate"
              />
              <button
                onClick={handleCopy}
                className="px-3.5 py-1.5 rounded-full bg-[#5A5A40] hover:bg-[#4A4A33] text-white font-bold flex items-center gap-1 transition shrink-0 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>
          </div>

          {/* WhatsApp Direct Share */}
          <div className="pt-2">
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 rounded-full bg-emerald-700 hover:bg-emerald-600 font-bold text-white flex items-center justify-center gap-2 transition cursor-pointer shadow-lg uppercase tracking-wider text-xs"
            >
              <Send className="w-4 h-4" />
              <span>Send via WhatsApp to {targetSite.clientName}</span>
            </a>
          </div>

          {/* PWA No-Install Explanation Box */}
          <div className="p-4 rounded-2xl bg-[#252823] border border-[#2D2F2A] text-[11px] text-[#A5A299] space-y-1.5">
            <div className="flex items-center gap-1.5 font-bold text-[#D1CFB9]">
              <Globe className="w-3.5 h-3.5 text-[#5A5A40]" />
              PWA No-Install Capability
            </div>
            <p className="leading-relaxed">
              Clients can open this link in Mobile Chrome or Safari, tap <strong>"Add to Home Screen"</strong>, and use it like a native mobile app without ever visiting an app store.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 bg-[#1A1C19] border-t border-[#2D2F2A] flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-[#252823] hover:bg-[#2D2F2A] font-bold text-xs text-[#A5A299] hover:text-white cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
