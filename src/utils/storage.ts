import { initialCompanyInfo, initialDrawings, initialPortfolio, initialSites, initialUpdates } from '../data/initialData';
import { CompanyInfo, PortfolioProject, SiteDrawing, SiteProject, SiteUpdate } from '../types';

const STORAGE_KEYS = {
  SITES: 'az_interior_sites_v1',
  UPDATES: 'az_interior_updates_v1',
  DRAWINGS: 'az_interior_drawings_v1',
  PORTFOLIO: 'az_interior_portfolio_v1',
  COMPANY: 'az_interior_company_v3'
};

export function getStoredSites(): SiteProject[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SITES);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Error loading sites from storage', e);
  }
  saveSites(initialSites);
  return initialSites;
}

export function saveSites(sites: SiteProject[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.SITES, JSON.stringify(sites));
  } catch (e) {
    console.error('Error saving sites to storage', e);
  }
}

export function getStoredUpdates(): SiteUpdate[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.UPDATES);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Error loading updates from storage', e);
  }
  saveUpdates(initialUpdates);
  return initialUpdates;
}

export function saveUpdates(updates: SiteUpdate[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.UPDATES, JSON.stringify(updates));
  } catch (e) {
    console.error('Error saving updates to storage', e);
  }
}

export function getStoredDrawings(): SiteDrawing[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.DRAWINGS);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Error loading drawings from storage', e);
  }
  saveDrawings(initialDrawings);
  return initialDrawings;
}

export function saveDrawings(drawings: SiteDrawing[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.DRAWINGS, JSON.stringify(drawings));
  } catch (e) {
    console.error('Error saving drawings to storage', e);
  }
}

export function getStoredPortfolio(): PortfolioProject[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PORTFOLIO);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Error loading portfolio from storage', e);
  }
  savePortfolio(initialPortfolio);
  return initialPortfolio;
}

export function savePortfolio(portfolio: PortfolioProject[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.PORTFOLIO, JSON.stringify(portfolio));
  } catch (e) {
    console.error('Error saving portfolio to storage', e);
  }
}

export function getStoredCompany(): CompanyInfo {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.COMPANY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (!parsed.logoUrl || parsed.logoUrl.startsWith('/src/') || parsed.logoUrl.includes('1785073623322')) {
        parsed.logoUrl = initialCompanyInfo.logoUrl;
      }
      return parsed;
    }
  } catch (e) {
    console.error('Error loading company info from storage', e);
  }
  return initialCompanyInfo;
}

export function resetToInitialData(): void {
  localStorage.removeItem(STORAGE_KEYS.SITES);
  localStorage.removeItem(STORAGE_KEYS.UPDATES);
  localStorage.removeItem(STORAGE_KEYS.DRAWINGS);
  localStorage.removeItem(STORAGE_KEYS.PORTFOLIO);
  localStorage.removeItem(STORAGE_KEYS.COMPANY);
}
