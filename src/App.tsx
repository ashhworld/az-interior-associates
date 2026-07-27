import React, { useEffect, useState } from 'react';
import { 
  CompanyInfo, 
  PortfolioProject, 
  ProjectPhase, 
  SiteDrawing, 
  SiteProject, 
  SiteUpdate, 
  UserRole 
} from './types';
import { 
  getStoredCompany, 
  getStoredDrawings, 
  getStoredPortfolio, 
  getStoredSites, 
  getStoredUpdates, 
  resetToInitialData, 
  saveDrawings, 
  saveSites, 
  saveUpdates 
} from './utils/storage';
import { parseURLParams } from './utils/urlHelper';
import { Header } from './components/Header';
import { SplashScreen } from './components/SplashScreen';
import { SiteUpdateFeed } from './components/SiteUpdateFeed';
import { DrawingSharingPortal } from './components/DrawingSharingPortal';
import { PortfolioSection } from './components/PortfolioSection';
import { AdminPanel } from './components/AdminPanel';
import { NewUpdateModal } from './components/NewUpdateModal';
import { NewDrawingModal } from './components/NewDrawingModal';
import { NewSiteModal } from './components/NewSiteModal';
import { ShareableLinkModal } from './components/ShareableLinkModal';

export default function App() {
  const [companyInfo] = useState<CompanyInfo>(getStoredCompany());
  const [sites, setSites] = useState<SiteProject[]>([]);
  const [updates, setUpdates] = useState<SiteUpdate[]>([]);
  const [drawings, setDrawings] = useState<SiteDrawing[]>([]);
  const [portfolio] = useState<PortfolioProject[]>(getStoredPortfolio());

  const [activeSite, setActiveSite] = useState<SiteProject | null>(null);
  const [currentRole, setCurrentRole] = useState<UserRole>('client');
  const [activeTab, setActiveTab] = useState<'updates' | 'drawings' | 'portfolio' | 'admin'>('updates');
  const [showSplash, setShowSplash] = useState<boolean>(true);

  // Modals state
  const [isNewUpdateModalOpen, setIsNewUpdateModalOpen] = useState<boolean>(false);
  const [isNewDrawingModalOpen, setIsNewDrawingModalOpen] = useState<boolean>(false);
  const [isNewSiteModalOpen, setIsNewSiteModalOpen] = useState<boolean>(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState<boolean>(false);

  // Initial Boot & URL Search Params Parsing
  useEffect(() => {
    const loadedSites = getStoredSites();
    const loadedUpdates = getStoredUpdates();
    const loadedDrawings = getStoredDrawings();

    setSites(loadedSites);
    setUpdates(loadedUpdates);
    setDrawings(loadedDrawings);

    // Parse URL parameters for direct client/vendor links
    const params = parseURLParams();
    
    let initialSite: SiteProject | null = loadedSites[0] || null;
    if (params.siteId) {
      const match = loadedSites.find((s) => s.id === params.siteId || s.accessCode === params.code);
      if (match) {
        initialSite = match;
      }
    }
    setActiveSite(initialSite);

    if (params.role) {
      setCurrentRole(params.role);
    } else {
      // Default to client view if opening via web link
      setCurrentRole('client');
    }

    if (params.tab === 'drawings' || params.tab === 'portfolio' || params.tab === 'admin') {
      setActiveTab(params.tab as any);
    }
  }, []);

  // Update Handlers with Persistence
  const handlePostUpdate = (newUpdateData: Omit<SiteUpdate, 'id' | 'timestamp' | 'comments'>) => {
    const newUpdate: SiteUpdate = {
      ...newUpdateData,
      id: `upd-${Date.now()}`,
      timestamp: Date.now(),
      comments: []
    };
    const updatedList = [newUpdate, ...updates];
    setUpdates(updatedList);
    saveUpdates(updatedList);
  };

  const handleAddComment = (updateId: string, text: string) => {
    const updatedList = updates.map((u) => {
      if (u.id === updateId) {
        const newComment = {
          id: `c-${Date.now()}`,
          user: currentRole === 'client' 
            ? `${activeSite?.clientName || 'Client'} (Client)` 
            : currentRole === 'vendor'
            ? 'Site Vendor'
            : 'AZ Interior Team',
          role: currentRole,
          text,
          timestamp: 'Just now'
        };
        return {
          ...u,
          comments: [...(u.comments || []), newComment]
        };
      }
      return u;
    });
    setUpdates(updatedList);
    saveUpdates(updatedList);
  };

  const handleAddDrawing = (newDrawingData: Omit<SiteDrawing, 'id' | 'uploadedAt' | 'status'>) => {
    const today = new Date().toISOString().split('T')[0];
    const newDrawing: SiteDrawing = {
      ...newDrawingData,
      id: `drw-${Date.now()}`,
      uploadedAt: today,
      status: 'Pending Review'
    };
    const updatedList = [newDrawing, ...drawings];
    setDrawings(updatedList);
    saveDrawings(updatedList);
  };

  const handleUpdateDrawingStatus = (drawingId: string, status: 'Approved' | 'Revision Requested', comment?: string) => {
    const updatedList = drawings.map((d) => {
      if (d.id === drawingId) {
        return {
          ...d,
          status,
          revisionComment: comment || d.revisionComment
        };
      }
      return d;
    });
    setDrawings(updatedList);
    saveDrawings(updatedList);
  };

  const handleCreateSite = (newSiteData: Omit<SiteProject, 'id'>) => {
    const newSite: SiteProject = {
      ...newSiteData,
      id: `site-${Date.now()}`
    };
    const updatedSites = [newSite, ...sites];
    setSites(updatedSites);
    saveSites(updatedSites);
    setActiveSite(newSite);
  };

  const handleUpdateSiteProgress = (siteId: string, newProgress: number, newPhase: ProjectPhase) => {
    const updatedSites = sites.map((s) => {
      if (s.id === siteId) {
        return {
          ...s,
          progress: newProgress,
          currentPhase: newPhase
        };
      }
      return s;
    });
    setSites(updatedSites);
    saveSites(updatedSites);
    if (activeSite?.id === siteId) {
      setActiveSite({ ...activeSite, progress: newProgress, currentPhase: newPhase });
    }
  };

  const handleResetData = () => {
    if (window.confirm('Reset all site updates and drawings to initial sample data?')) {
      resetToInitialData();
      const s = getStoredSites();
      const u = getStoredUpdates();
      const d = getStoredDrawings();
      setSites(s);
      setUpdates(u);
      setDrawings(d);
      setActiveSite(s[0] || null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      
      {/* Animated Splash Screen */}
      {showSplash && (
        <SplashScreen
          companyInfo={companyInfo}
          onFinish={() => setShowSplash(false)}
        />
      )}

      {/* Main Brand & Navigation Header */}
      <Header
        companyInfo={companyInfo}
        currentRole={currentRole}
        onRoleChange={(role) => {
          setCurrentRole(role);
          if (role === 'owner' && activeTab === 'updates') {
            // Keep on current tab
          }
        }}
        sites={sites}
        activeSite={activeSite}
        onSiteSelect={(site) => setActiveSite(site)}
        activeTab={activeTab}
        onTabChange={(tab) => setActiveTab(tab)}
        onOpenShareModal={() => setIsShareModalOpen(true)}
        onShowSplash={() => setShowSplash(true)}
      />

      {/* Main Tab Content View */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6">
        {activeTab === 'updates' && (
          <SiteUpdateFeed
            activeSite={activeSite}
            updates={updates}
            currentRole={currentRole}
            onPostUpdateClick={() => setIsNewUpdateModalOpen(true)}
            onAddComment={handleAddComment}
            allSites={sites}
            onSelectSite={(s) => setActiveSite(s)}
          />
        )}

        {activeTab === 'drawings' && (
          <DrawingSharingPortal
            activeSite={activeSite}
            drawings={drawings}
            currentRole={currentRole}
            onUploadDrawingClick={() => setIsNewDrawingModalOpen(true)}
            onUpdateDrawingStatus={handleUpdateDrawingStatus}
          />
        )}

        {activeTab === 'portfolio' && (
          <PortfolioSection
            companyInfo={companyInfo}
            portfolio={portfolio}
          />
        )}

        {activeTab === 'admin' && currentRole === 'owner' && (
          <AdminPanel
            sites={sites}
            updates={updates}
            drawings={drawings}
            onNewSiteClick={() => setIsNewSiteModalOpen(true)}
            onUpdateSiteProgress={handleUpdateSiteProgress}
            onOpenShareModal={(site) => {
              setActiveSite(site);
              setIsShareModalOpen(true);
            }}
            onResetData={handleResetData}
            onSelectSite={(site) => {
              setActiveSite(site);
              setActiveTab('updates');
            }}
          />
        )}
      </main>

      {/* App Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-gray-400 py-6 px-4 text-center text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-white">AZ INTERIOR ASSOCIATES</span>
            <span className="text-[10px] text-gray-500 uppercase tracking-widest">• {companyInfo.tagline}</span>
          </div>

          <p className="text-[11px]">
            © {new Date().getFullYear()} AZ Interior Associates. Built for Client Site Progress & Blueprint DRM.
          </p>
        </div>
      </footer>

      {/* Modals */}
      <NewUpdateModal
        sites={sites}
        activeSite={activeSite}
        isOpen={isNewUpdateModalOpen}
        onClose={() => setIsNewUpdateModalOpen(false)}
        onSubmit={handlePostUpdate}
      />

      <NewDrawingModal
        sites={sites}
        activeSite={activeSite}
        isOpen={isNewDrawingModalOpen}
        onClose={() => setIsNewDrawingModalOpen(false)}
        onSubmit={handleAddDrawing}
      />

      <NewSiteModal
        isOpen={isNewSiteModalOpen}
        onClose={() => setIsNewSiteModalOpen(false)}
        onSubmit={handleCreateSite}
      />

      <ShareableLinkModal
        sites={sites}
        activeSite={activeSite}
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
      />

    </div>
  );
}
