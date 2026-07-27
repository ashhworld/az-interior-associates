import { UserRole } from '../types';

export interface URLParams {
  siteId: string | null;
  role: UserRole | null;
  code: string | null;
  tab: string | null;
}

export function parseURLParams(): URLParams {
  if (typeof window === 'undefined') {
    return { siteId: null, role: null, code: null, tab: null };
  }
  const search = new URLSearchParams(window.location.search);
  const roleParam = search.get('role');
  let role: UserRole | null = null;
  if (roleParam === 'owner' || roleParam === 'client' || roleParam === 'vendor') {
    role = roleParam;
  }

  return {
    siteId: search.get('site') || search.get('siteId'),
    role,
    code: search.get('code') || search.get('access'),
    tab: search.get('tab')
  };
}

export function generateShareableLink(siteId: string, role: UserRole = 'client', accessCode?: string, tab: string = 'updates'): string {
  const baseUrl = typeof window !== 'undefined' ? window.location.origin + window.location.pathname : '';
  const params = new URLSearchParams();
  params.set('site', siteId);
  params.set('role', role);
  if (accessCode) {
    params.set('code', accessCode);
  }
  if (tab) {
    params.set('tab', tab);
  }
  return `${baseUrl}?${params.toString()}`;
}

export function generateWhatsAppLink(phone: string, text: string): string {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const encodedText = encodeURIComponent(text);
  return `https://wa.me/${cleanPhone}?text=${encodedText}`;
}
