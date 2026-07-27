import React, { useState } from 'react';
import azLogo from '../assets/images/az_logo_clean_1785080257024.jpg';
import { 
  Building2, 
  Share2, 
  ShieldCheck, 
  UserCheck, 
  Briefcase, 
  Users, 
  Lock, 
  Layers, 
  Sparkles, 
  ChevronDown, 
  Check, 
  FolderGit2,
  HardHat,
  Menu,
  X,
  Smartphone
} from 'lucide-react';
import { CompanyInfo, SiteProject, UserRole } from '../types';

interface HeaderProps {
  companyInfo: CompanyInfo;
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  sites: SiteProject[];
  activeSite: SiteProject | null;
  onSiteSelect: (site: SiteProject) => void;
  activeTab: 'updates' | 'drawings' | 'portfolio' | 'admin';
  onTabChange: (tab: 'updates' | 'drawings' | 'portfolio' | 'admin') => void;
  onOpenShareModal: () => void;
  onShowSplash: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  companyInfo,
  currentRole,
  onRoleChange,
  sites,
  activeSite,
  onSiteSelect,
  activeTab,
  onTabChange,
  onOpenShareModal,
  onShowSplash,
}) => {
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
  const [isSiteDropdownOpen, setIsSiteDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const getRoleLabel = (role: UserRole) => {
    switch (role) {
      case 'owner':
        return { label: 'Owner / Admin', badgeClass: 'bg-[#5A5A40]/20 text-[#5A5A40] border-[#5A5A40]/30' };
      case 'client':
        return { label: 'Client View', badgeClass: 'bg-[#2E5B88]/15 text-[#2E5B88] border-[#2E5B88]/30' };
      case 'vendor':
        return { label: 'Vendor View', badgeClass: 'bg-[#B8860B]/15 text-[#B8860B] border-[#B8860B]/30' };
    }
  };

  const roleInfo = getRoleLabel(currentRole);

  return (
    <header className="sticky top-0 z-40 bg-[#1A1C19] text-[#F9F7F2] border-b border-[#2D2F2A] shadow-md">
      {/* Top Utility & Role Switcher Bar */}
      <div className="bg-[#121411] px-4 py-1.5 border-b border-[#252823] text-xs flex items-center justify-between">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
          <span className="text-[#A5A299] font-bold tracking-wider text-[10px] uppercase flex items-center gap-1 whitespace-nowrap">
            <ShieldCheck className="w-3.5 h-3.5 text-[#5A5A40]" /> AZ SECURITY DRM SYSTEM
          </span>
          <span className="text-gray-600 hidden sm:inline">|</span>
          <span className="text-gray-400 text-[11px] truncate hidden md:inline">
            {companyInfo.tagline}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Direct Share Link Button */}
          <button
            onClick={onOpenShareModal}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5A5A40] hover:bg-[#4A4A33] text-white text-[11px] font-bold tracking-wider transition cursor-pointer shadow-sm"
            title="Generate No-Install Shareable Web Link for Clients/Vendors"
          >
            <Share2 className="w-3 h-3" />
            <span className="hidden sm:inline">SHARE APP LINK</span>
          </button>

          {/* User Role Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setIsRoleDropdownOpen(!isRoleDropdownOpen);
                setIsSiteDropdownOpen(false);
              }}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border transition cursor-pointer ${roleInfo.badgeClass}`}
            >
              <UserCheck className="w-3 h-3" />
              <span>{roleInfo.label}</span>
              <ChevronDown className="w-3 h-3 opacity-70" />
            </button>

            {isRoleDropdownOpen && (
              <div className="absolute right-0 mt-1 w-48 bg-[#1A1C19] border border-[#3A3C38] rounded-xl shadow-2xl z-50 py-1 text-xs">
                <div className="px-3 py-1.5 text-[10px] text-[#A5A299] font-semibold uppercase tracking-wider border-b border-[#2D2F2A]">
                  Switch App View Role
                </div>
                
                <button
                  onClick={() => {
                    onRoleChange('owner');
                    setIsRoleDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-[#252823] ${currentRole === 'owner' ? 'text-[#D1CFB9] font-bold bg-[#252823]' : 'text-gray-200'}`}
                >
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-3.5 h-3.5 text-[#5A5A40]" />
                    <span>Owner / Admin</span>
                  </div>
                  {currentRole === 'owner' && <Check className="w-3.5 h-3.5 text-[#D1CFB9]" />}
                </button>

                <button
                  onClick={() => {
                    onRoleChange('client');
                    setIsRoleDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-[#252823] ${currentRole === 'client' ? 'text-blue-300 font-bold bg-[#252823]' : 'text-gray-200'}`}
                >
                  <div className="flex items-center gap-2">
                    <Users className="w-3.5 h-3.5 text-blue-400" />
                    <span>Client View</span>
                  </div>
                  {currentRole === 'client' && <Check className="w-3.5 h-3.5 text-blue-400" />}
                </button>

                <button
                  onClick={() => {
                    onRoleChange('vendor');
                    setIsRoleDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-[#252823] ${currentRole === 'vendor' ? 'text-amber-300 font-bold bg-[#252823]' : 'text-gray-200'}`}
                >
                  <div className="flex items-center gap-2">
                    <HardHat className="w-3.5 h-3.5 text-amber-400" />
                    <span>Vendor View</span>
                  </div>
                  {currentRole === 'vendor' && <Check className="w-3.5 h-3.5 text-amber-400" />}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Brand & Header Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Company Logo & Brand Name */}
        <div className="flex items-center gap-3">
          <button
            onClick={onShowSplash}
            className="flex items-center gap-3 group text-left cursor-pointer"
            title="Click to view AZ Interior Splash Screen"
          >
            <div className="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-white border border-white/30 p-0.5 overflow-hidden shadow-md group-hover:border-[#D1CFB9] transition">
              <img
                src={companyInfo.logoUrl || azLogo}
                alt="AZ Interior & Associates"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain rounded-lg"
              />
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-serif italic text-lg md:text-xl font-bold tracking-wide text-[#F9F7F2] group-hover:text-[#D1CFB9] transition">
                  AZ INTERIOR
                </span>
                <span className="text-[10px] font-sans font-bold px-1.5 py-0.5 rounded-md bg-[#5A5A40]/40 text-[#D1CFB9] border border-[#5A5A40]/60 uppercase tracking-widest">
                  ASSOCIATES
                </span>
              </div>
              <p className="text-[10px] text-[#A5A299] tracking-wider uppercase font-medium line-clamp-1">
                {companyInfo.subTagline}
              </p>
            </div>
          </button>
        </div>

        {/* Active Site Selector Bar */}
        {sites.length > 0 && (
          <div className="hidden lg:flex items-center gap-2.5 bg-[#121411] border border-[#2D2F2A] rounded-xl px-3.5 py-1.5 relative">
            <Building2 className="w-4 h-4 text-[#D1CFB9] shrink-0" />
            <div className="text-xs">
              <span className="text-[#8A887E] text-[10px] uppercase tracking-wider block font-semibold">Active Project</span>
              <button
                onClick={() => {
                  setIsSiteDropdownOpen(!isSiteDropdownOpen);
                  setIsRoleDropdownOpen(false);
                }}
                className="font-medium text-[#F9F7F2] flex items-center gap-1 hover:text-[#D1CFB9] transition cursor-pointer max-w-[200px] truncate"
              >
                <span>{activeSite?.name || 'Select Project Site'}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70 text-[#5A5A40]" />
              </button>
            </div>

            {isSiteDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-72 bg-[#1A1C19] border border-[#3A3C38] rounded-2xl shadow-2xl z-50 py-2">
                <div className="px-3 py-1.5 text-[10px] text-[#A5A299] font-semibold uppercase tracking-wider border-b border-[#2D2F2A]">
                  Select Ongoing Project
                </div>
                {sites.map((site) => (
                  <button
                    key={site.id}
                    onClick={() => {
                      onSiteSelect(site);
                      setIsSiteDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-[#252823] ${activeSite?.id === site.id ? 'bg-[#5A5A40]/30 text-[#F9F7F2] font-bold' : 'text-gray-300'}`}
                  >
                    <div>
                      <div className="text-xs font-medium truncate">{site.name}</div>
                      <div className="text-[10px] text-[#8A887E]">{site.clientName} • {site.progress}%</div>
                    </div>
                    {activeSite?.id === site.id && <Check className="w-4 h-4 text-[#D1CFB9]" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 rounded-xl bg-[#252823] text-gray-300 hover:text-white"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Desktop Main Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-1 bg-[#121411] p-1.5 rounded-2xl border border-[#2D2F2A]">
          <button
            onClick={() => onTabChange('updates')}
            className={`px-4 py-2 rounded-xl text-xs font-medium transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'updates'
                ? 'bg-[#5A5A40] text-white shadow-md font-semibold'
                : 'text-[#A5A299] hover:text-white hover:bg-[#1A1C19]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Site Feed Updates</span>
          </button>

          <button
            onClick={() => onTabChange('drawings')}
            className={`px-4 py-2 rounded-xl text-xs font-medium transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'drawings'
                ? 'bg-[#5A5A40] text-white shadow-md font-semibold'
                : 'text-[#A5A299] hover:text-white hover:bg-[#1A1C19]'
            }`}
          >
            <Lock className="w-3.5 h-3.5 text-[#D1CFB9]" />
            <span>Design Drawings</span>
          </button>

          <button
            onClick={() => onTabChange('portfolio')}
            className={`px-4 py-2 rounded-xl text-xs font-medium transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'portfolio'
                ? 'bg-[#5A5A40] text-white shadow-md font-semibold'
                : 'text-[#A5A299] hover:text-white hover:bg-[#1A1C19]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Portfolio</span>
          </button>

          {currentRole === 'owner' && (
            <button
              onClick={() => onTabChange('admin')}
              className={`px-4 py-2 rounded-xl text-xs font-medium transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'admin'
                  ? 'bg-[#3A3A2A] text-[#F9F7F2] border border-[#5A5A40] shadow-md font-semibold'
                  : 'text-[#D1CFB9] hover:text-white hover:bg-[#1A1C19]'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5 text-[#D1CFB9]" />
              <span>Owner Panel</span>
            </button>
          )}
        </nav>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#121411] border-t border-[#2D2F2A] px-4 py-3 space-y-3">
          {/* Active Site Selector for Mobile */}
          {sites.length > 0 && (
            <div className="bg-[#1A1C19] p-2.5 rounded-xl border border-[#2D2F2A]">
              <label className="text-[10px] text-[#A5A299] uppercase font-semibold block mb-1">
                Select Site / Project
              </label>
              <select
                value={activeSite?.id || ''}
                onChange={(e) => {
                  const selected = sites.find((s) => s.id === e.target.value);
                  if (selected) onSiteSelect(selected);
                }}
                className="w-full bg-[#121411] text-xs text-white p-2 rounded-lg border border-[#3A3C38] font-medium"
              >
                {sites.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.clientName})
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                onTabChange('updates');
                setIsMobileMenuOpen(false);
              }}
              className={`p-2.5 rounded-xl text-xs font-semibold text-center flex items-center justify-center gap-2 ${
                activeTab === 'updates' ? 'bg-[#5A5A40] text-white' : 'bg-[#1A1C19] text-[#A5A299]'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Site Updates</span>
            </button>

            <button
              onClick={() => {
                onTabChange('drawings');
                setIsMobileMenuOpen(false);
              }}
              className={`p-2.5 rounded-xl text-xs font-semibold text-center flex items-center justify-center gap-2 ${
                activeTab === 'drawings' ? 'bg-[#5A5A40] text-white' : 'bg-[#1A1C19] text-[#A5A299]'
              }`}
            >
              <Lock className="w-4 h-4 text-[#D1CFB9]" />
              <span>Drawings</span>
            </button>

            <button
              onClick={() => {
                onTabChange('portfolio');
                setIsMobileMenuOpen(false);
              }}
              className={`p-2.5 rounded-xl text-xs font-semibold text-center flex items-center justify-center gap-2 ${
                activeTab === 'portfolio' ? 'bg-[#5A5A40] text-white' : 'bg-[#1A1C19] text-[#A5A299]'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Portfolio</span>
            </button>

            {currentRole === 'owner' && (
              <button
                onClick={() => {
                  onTabChange('admin');
                  setIsMobileMenuOpen(false);
                }}
                className={`p-2.5 rounded-xl text-xs font-semibold text-center flex items-center justify-center gap-2 ${
                  activeTab === 'admin' ? 'bg-[#3A3A2A] text-white' : 'bg-[#1A1C19] text-[#D1CFB9]'
                }`}
              >
                <Briefcase className="w-4 h-4" />
                <span>Admin</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
