export type UserRole = 'owner' | 'client' | 'vendor';

export type DrawingType = 
  | '2D Floor Plan'
  | '3D Render'
  | 'Electrical Layout'
  | 'Plumbing Diagram'
  | 'False Ceiling Detail'
  | 'Elevation'
  | 'Woodwork Specification';

export type DrawingStatus = 'Pending Review' | 'Approved' | 'Revision Requested';

export type TargetAudience = 'client_and_vendor' | 'client_only' | 'vendor_only';

export type ProjectPhase = 
  | 'Demolition & Site Prep'
  | 'Civil & Brickwork'
  | 'Electrical & Plumbing'
  | 'False Ceiling & POP'
  | 'Woodwork & Modular Carpentry'
  | 'Paint, Wallpaper & Polish'
  | 'Lighting & Fixtures'
  | 'Final Polish & Handover';

export type ProjectCategory = 'Residential' | 'Commercial' | 'Turnkey' | 'Landscape' | '3D Elevation';

export interface VendorAssignment {
  vendorName: string;
  trade: string; // e.g. "Electrical Contractor", "Carpentry & Woodwork", "Glass & Aluminium"
  phone: string;
  assignedDrawingsCount?: number;
}

export interface SiteProject {
  id: string;
  name: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  location: string;
  projectType: ProjectCategory;
  startDate: string;
  estimatedCompletion: string;
  progress: number; // 0 to 100
  currentPhase: ProjectPhase;
  coverImage: string;
  accessCode: string;
  budgetEstimate?: string;
  areaSqFt?: number;
  vendorsAssigned: VendorAssignment[];
}

export interface UpdateComment {
  id: string;
  user: string;
  role: UserRole;
  text: string;
  timestamp: string;
}

export interface SiteUpdate {
  id: string;
  siteId: string;
  date: string;
  timestamp: number;
  stageTag: string;
  title: string;
  content: string;
  images: string[];
  author: string;
  comments: UpdateComment[];
}

export interface SiteDrawing {
  id: string;
  siteId: string;
  title: string;
  drawingType: DrawingType;
  version: string;
  fileUrl: string;
  uploadedAt: string;
  targetAudience: TargetAudience;
  status: DrawingStatus;
  notes?: string;
  revisionComment?: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: ProjectCategory;
  location: string;
  areaSqFt: number;
  completionYear: string;
  mainImage: string;
  gallery: string[];
  description: string;
  keyHighlights: string[];
  testimonial?: {
    clientName: string;
    quote: string;
    rating: number;
  };
}

export interface CompanyInfo {
  name: string;
  tagline: string;
  subTagline: string;
  founder: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  completedProjectsCount: number;
  yearsExperience: number;
  services: string[];
  logoUrl?: string;
}
