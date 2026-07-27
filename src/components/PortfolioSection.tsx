import React, { useState } from 'react';
import azLogo from '../assets/images/az_logo_clean_1785080257024.jpg';
import luxuryHero from '../assets/images/luxury_interior_hero_1785073639194.jpg';
import { 
  Building2, 
  Sparkles, 
  Award, 
  CheckCircle2, 
  Star, 
  Phone, 
  Mail, 
  MapPin, 
  Send, 
  ChevronRight, 
  Image as ImageIcon,
  Ruler,
  Calendar,
  X
} from 'lucide-react';
import { CompanyInfo, PortfolioProject } from '../types';
import { ScreenshotProtectionWrapper } from './ScreenshotProtectionWrapper';

interface PortfolioSectionProps {
  companyInfo: CompanyInfo;
  portfolio: PortfolioProject[];
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  companyInfo,
  portfolio,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  const categories = ['All', 'Turnkey', 'Residential', 'Commercial', '3D Elevation'];

  const filteredPortfolio = selectedCategory === 'All'
    ? portfolio
    : portfolio.filter((p) => p.category === selectedCategory);

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteSubmitted(true);
    setTimeout(() => {
      setQuoteSubmitted(false);
      setIsQuoteModalOpen(false);
    }, 2500);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-16">
      {/* Company Profile Hero Banner */}
      <div className="relative rounded-[32px] overflow-hidden bg-[#1A1C19] text-[#F9F7F2] shadow-2xl border border-[#2D2F2A]">
        <div className="absolute inset-0 z-0 opacity-30">
          <img
            src={luxuryHero}
            alt="Luxury Interior Hero"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1C19] via-[#1A1C19]/80 to-transparent" />
        </div>

        <div className="relative z-10 p-8 md:p-12 max-w-3xl space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white p-1 shadow-xl border border-white/40 overflow-hidden shrink-0">
              <img
                src={companyInfo.logoUrl || azLogo}
                alt="AZ Interior & Associates Logo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain rounded-xl"
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#5A5A40]/40 border border-[#5A5A40]/60 text-[#D1CFB9] text-xs font-bold uppercase tracking-wider mb-2">
                <Award className="w-3.5 h-3.5" />
                <span>{companyInfo.yearsExperience}+ Years of Interior Excellence</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-serif italic text-white leading-tight">
                AZ INTERIOR <span className="text-[#D1CFB9] font-normal">& ASSOCIATES</span>
              </h1>
            </div>
          </div>

          <p className="text-sm md:text-base text-[#D1CFB9] font-serif italic leading-relaxed">
            "{companyInfo.tagline}"
          </p>

          <p className="text-xs md:text-sm text-[#A5A299] leading-relaxed max-w-2xl">
            Founded by {companyInfo.founder}, AZ Interior Associates is Hyderabad's premier full-service architectural and interior design firm, delivering luxury turn-key residences, executive corporate workspaces, and breathtaking 3D elevation designs.
          </p>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#2D2F2A] max-w-md">
            <div>
              <div className="text-2xl font-serif italic font-bold text-[#D1CFB9]">{companyInfo.completedProjectsCount}+</div>
              <div className="text-[10px] text-[#A5A299] uppercase tracking-wider">Sites Delivered</div>
            </div>
            <div>
              <div className="text-2xl font-serif italic font-bold text-amber-300">{companyInfo.yearsExperience} Yrs</div>
              <div className="text-[10px] text-[#A5A299] uppercase tracking-wider">Industry Leadership</div>
            </div>
            <div>
              <div className="text-2xl font-serif italic font-bold text-emerald-400">100%</div>
              <div className="text-[10px] text-[#A5A299] uppercase tracking-wider">On-Time Execution</div>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => setIsQuoteModalOpen(true)}
              className="px-6 py-3.5 rounded-full bg-[#5A5A40] hover:bg-[#4A4A33] text-white font-bold text-xs uppercase tracking-wider transition cursor-pointer shadow-lg"
            >
              Get Free Design Estimate / Site Visit
            </button>
          </div>
        </div>
      </div>

      {/* Services Offered Grid */}
      <div className="bg-white rounded-[28px] p-8 shadow-sm border border-[#E5E2D9]">
        <h2 className="text-2xl font-serif italic font-bold text-[#1A1C19] mb-2 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#5A5A40]" />
          Core Design Capabilities
        </h2>
        <p className="text-xs text-[#6A6A5A] mb-6">
          {companyInfo.subTagline}
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
          {companyInfo.services.map((service, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-[#F9F7F2] border border-[#E5E2D9] flex items-center gap-3 text-xs font-semibold text-[#1A1C19]"
            >
              <CheckCircle2 className="w-4 h-4 text-[#5A5A40] shrink-0" />
              <span>{service}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Portfolio Showcase Grid Section */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-serif italic font-bold text-[#1A1C19]">
              Completed Site Gallery
            </h2>
            <p className="text-xs text-[#6A6A5A]">
              Browse our portfolio of completed luxury residential and commercial projects
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#5A5A40] text-white shadow-md'
                    : 'bg-[#EBE9E0] text-[#6A6A5A] hover:bg-[#D1CFB9]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Projects Cards */}
        <div className="grid sm:grid-cols-2 gap-6">
          {filteredPortfolio.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="bg-white rounded-[28px] overflow-hidden shadow-[0_10px_30px_rgba(90,90,64,0.05)] border border-[#E5E2D9] hover:border-[#5A5A40]/40 transition cursor-pointer group flex flex-col justify-between"
            >
              <div>
                {/* Main Cover Image */}
                <div className="relative aspect-video overflow-hidden bg-[#1A1C19]">
                  <img
                    src={project.mainImage}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />

                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-bold text-white uppercase">
                    {project.category}
                  </div>

                  <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-[#5A5A40] text-white text-[10px] font-bold backdrop-blur-md">
                    {project.areaSqFt} Sq.Ft
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-serif italic font-bold text-[#1A1C19] group-hover:text-[#5A5A40] transition">
                      {project.title}
                    </h3>
                    <span className="text-xs text-[#8A887E] font-mono">{project.completionYear}</span>
                  </div>

                  <p className="text-xs text-[#6A6A5A] flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#5A5A40]" />
                    {project.location}
                  </p>

                  <p className="text-xs text-[#6A6A5A] line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <div className="space-y-1 pt-2">
                    {project.keyHighlights.slice(0, 2).map((h, i) => (
                      <div key={i} className="text-[11px] text-[#6A6A5A] flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#5A5A40] shrink-0" />
                        <span className="truncate">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Testimonial snippet if exists */}
              {project.testimonial && (
                <div className="p-4 mx-6 mb-6 rounded-2xl bg-[#F9F7F2] border border-[#E5E2D9] text-xs">
                  <div className="flex items-center gap-1 text-amber-500 mb-1">
                    {Array.from({ length: project.testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400" />
                    ))}
                  </div>
                  <p className="italic font-serif text-[#1A1C19] text-xs line-clamp-2">
                    "{project.testimonial.quote}"
                  </p>
                  <span className="block text-[10px] text-[#8A887E] mt-1 font-semibold">
                    — {project.testimonial.clientName}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Detail Project Showcase Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-[#1A1C19]/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
          <div className="bg-[#1A1C19] border border-[#2D2F2A] rounded-[28px] w-full max-w-4xl text-[#F9F7F2] shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
            
            {/* Header */}
            <div className="p-6 bg-[#1A1C19] border-b border-[#2D2F2A] flex items-center justify-between shrink-0">
              <div>
                <span className="text-[10px] text-[#D1CFB9] uppercase font-bold tracking-wider">
                  {selectedProject.category} Project Showcase
                </span>
                <h2 className="text-2xl font-serif italic font-bold text-white">{selectedProject.title}</h2>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-full text-[#A5A299] hover:text-white hover:bg-[#252823] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto space-y-6">
              <ScreenshotProtectionWrapper
                watermarkText="AZ INTERIOR ASSOCIATES • PORTFOLIO SHOWCASE"
                isSensitive={true}
              >
                <img
                  src={selectedProject.mainImage}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-80 object-cover rounded-2xl border border-white/10 shadow-xl"
                />
              </ScreenshotProtectionWrapper>

              <div className="grid md:grid-cols-3 gap-4 text-xs">
                <div className="p-4 bg-[#252823] rounded-2xl border border-[#2D2F2A]">
                  <span className="text-[#A5A299] block mb-1">Site Area:</span>
                  <strong className="text-white font-serif italic text-base">{selectedProject.areaSqFt} Sq.Ft</strong>
                </div>
                <div className="p-4 bg-[#252823] rounded-2xl border border-[#2D2F2A]">
                  <span className="text-[#A5A299] block mb-1">Location:</span>
                  <strong className="text-white font-serif italic text-base">{selectedProject.location}</strong>
                </div>
                <div className="p-4 bg-[#252823] rounded-2xl border border-[#2D2F2A]">
                  <span className="text-[#A5A299] block mb-1">Completed Year:</span>
                  <strong className="text-white font-serif italic text-base">{selectedProject.completionYear}</strong>
                </div>
              </div>

              <div>
                <h3 className="font-serif italic font-bold text-lg text-white mb-2">Project Overview</h3>
                <p className="text-xs text-[#A5A299] leading-relaxed">{selectedProject.description}</p>
              </div>

              {/* Gallery Images */}
              {selectedProject.gallery && selectedProject.gallery.length > 0 && (
                <div>
                  <h3 className="font-serif italic font-bold text-lg text-white mb-3">Site Gallery</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {selectedProject.gallery.map((img, i) => (
                      <ScreenshotProtectionWrapper key={i} watermarkText="AZ INTERIOR" isSensitive={true}>
                        <img
                          src={img}
                          alt=""
                          referrerPolicy="no-referrer"
                          className="w-full h-36 object-cover rounded-xl border border-white/10"
                        />
                      </ScreenshotProtectionWrapper>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer button */}
            <div className="p-5 bg-[#1A1C19] border-t border-[#2D2F2A] shrink-0 flex items-center justify-between">
              <span className="text-xs text-[#A5A299]">Like this design for your site?</span>
              <button
                onClick={() => {
                  setSelectedProject(null);
                  setIsQuoteModalOpen(true);
                }}
                className="px-6 py-2.5 rounded-full bg-[#5A5A40] hover:bg-[#4A4A33] font-bold text-xs text-white uppercase tracking-wider cursor-pointer"
              >
                Schedule Site Visit for Similar Project
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Free Quote Modal */}
      {isQuoteModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#1A1C19]/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-[#1A1C19] border border-[#2D2F2A] rounded-[28px] w-full max-w-md text-white shadow-2xl p-7 relative">
            <button
              onClick={() => setIsQuoteModalOpen(false)}
              className="absolute top-5 right-5 text-[#A5A299] hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-2xl font-serif italic font-bold text-white mb-1">Get Free Site Estimate</h2>
            <p className="text-xs text-[#A5A299] mb-5">AZ Interior Associates • Jubilee Hills, Hyderabad</p>

            {quoteSubmitted ? (
              <div className="py-8 text-center space-y-2">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h3 className="text-lg font-serif italic text-white">Thank You! Request Received</h3>
                <p className="text-xs text-[#A5A299]">
                  Our lead interior architect will contact you within 24 hours at the provided number.
                </p>
              </div>
            ) : (
              <form onSubmit={handleQuoteSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block text-[#D1CFB9] font-semibold mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mr. Sharma"
                    className="w-full bg-[#252823] border border-[#2D2F2A] rounded-xl p-3 text-white placeholder-[#8A887E] focus:outline-none focus:border-[#5A5A40]"
                  />
                </div>
                <div>
                  <label className="block text-[#D1CFB9] font-semibold mb-1">Phone / WhatsApp Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    className="w-full bg-[#252823] border border-[#2D2F2A] rounded-xl p-3 text-white placeholder-[#8A887E] focus:outline-none focus:border-[#5A5A40]"
                  />
                </div>
                <div>
                  <label className="block text-[#D1CFB9] font-semibold mb-1">Site Location & Area (Sq.Ft)</label>
                  <input
                    type="text"
                    placeholder="e.g. 4BHK Villa in Gachibowli, 4200 Sq.Ft"
                    className="w-full bg-[#252823] border border-[#2D2F2A] rounded-xl p-3 text-white placeholder-[#8A887E] focus:outline-none focus:border-[#5A5A40]"
                  />
                </div>
                <div>
                  <label className="block text-[#D1CFB9] font-semibold mb-1">Project Category</label>
                  <select className="w-full bg-[#252823] border border-[#2D2F2A] rounded-xl p-3 text-white focus:outline-none focus:border-[#5A5A40]">
                    <option value="Residential">Residential Interior</option>
                    <option value="Turnkey">Turnkey Villa / House Construction</option>
                    <option value="Commercial">Commercial Workspace</option>
                    <option value="3D Elevation">3D Elevation Design Only</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#5A5A40] hover:bg-[#4A4A33] font-bold text-white text-xs uppercase tracking-wider transition cursor-pointer mt-2"
                >
                  Submit Request to Architect & Interior Designer Akshay Zilpe
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
