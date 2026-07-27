import { CompanyInfo, PortfolioProject, SiteDrawing, SiteProject, SiteUpdate } from '../types';
import azLogo from '../assets/images/az_logo_clean_1785080257024.jpg';

export const initialCompanyInfo: CompanyInfo = {
  name: "AZ Interior Associates",
  tagline: "YOU THINK IMPOSSIBLE, WE MAKE POSSIBLE",
  subTagline: "ARCHITECTURAL • INTERIOR • TURNKEY PROJECT • LANDSCAPE • 3D ELEVATION",
  founder: "Akshay Zilpe (Architect & Interior Designer)",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  email: "azinteriorassociates@gmail.com",
  address: "Plot No. 42, Jubilee Hills Road No. 36, Hyderabad, TS - 500033",
  completedProjectsCount: 280,
  yearsExperience: 14,
  logoUrl: azLogo,
  services: [
    "Architectural Planning & Blueprinting",
    "Luxury Residential Interior Design",
    "Turnkey Project Management",
    "3D Elevation & Photorealistic Renderings",
    "Commercial Workspace Design",
    "Landscape & Terrace Architecture",
    "Custom Furniture & Modular Carpentry"
  ]
};

export const initialSites: SiteProject[] = [
  {
    id: "site-101",
    name: "Villa Grandeur - 5BHK Luxury Residence",
    clientName: "Mr. Rajesh Varma",
    clientPhone: "+91 98490 12345",
    clientEmail: "rajesh.varma@gmail.com",
    location: "Road No. 12, Jubilee Hills, Hyderabad",
    projectType: "Turnkey",
    startDate: "2026-03-15",
    estimatedCompletion: "2026-09-30",
    progress: 72,
    currentPhase: "Woodwork & Modular Carpentry",
    coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    accessCode: "AZ101",
    budgetEstimate: "₹ 85,000,000",
    areaSqFt: 6200,
    vendorsAssigned: [
      { vendorName: "Apex Woodcrafts & Veneer", trade: "Carpentry & Modular", phone: "+91 98888 11223" },
      { vendorName: "Lumens Electricals", trade: "Electrical & Lighting", phone: "+91 97777 33445" },
      { vendorName: "Royal Marble & Granites", trade: "Flooring & Tiling", phone: "+91 96666 55667" }
    ]
  },
  {
    id: "site-102",
    name: "Skyline Penthouse 402 - Financial District",
    clientName: "Mrs. Ananya Reddy",
    clientPhone: "+91 99590 67890",
    clientEmail: "ananya.reddy@techcorp.io",
    location: "My Home Bhooja, Gachibowli, Hyderabad",
    projectType: "Residential",
    startDate: "2026-05-01",
    estimatedCompletion: "2026-11-15",
    progress: 45,
    currentPhase: "False Ceiling & POP",
    coverImage: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    accessCode: "AZ102",
    budgetEstimate: "₹ 48,000,000",
    areaSqFt: 4100,
    vendorsAssigned: [
      { vendorName: "Gyproc Ceiling Experts", trade: "False Ceiling", phone: "+91 98111 22334" },
      { vendorName: "HVAC Climate Control", trade: "Air Conditioning", phone: "+91 98222 33445" }
    ]
  },
  {
    id: "site-103",
    name: "Nexus Corporate Hub - Executive Suites",
    clientName: "Nexus Global Solutions",
    clientPhone: "+91 91212 99887",
    clientEmail: "admin@nexusglobal.com",
    location: "Mindspace Cyberabad, Hitec City",
    projectType: "Commercial",
    startDate: "2026-06-10",
    estimatedCompletion: "2026-10-10",
    progress: 88,
    currentPhase: "Paint, Wallpaper & Polish",
    coverImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    accessCode: "AZ103",
    budgetEstimate: "₹ 32,000,000",
    areaSqFt: 3500,
    vendorsAssigned: [
      { vendorName: "Asian Paints Select Studio", trade: "Painting & Wallpaper", phone: "+91 98333 44556" },
      { vendorName: "Glass Craft Windows", trade: "Glass Partitioning", phone: "+91 98444 55667" }
    ]
  }
];

export const initialUpdates: SiteUpdate[] = [
  {
    id: "upd-1",
    siteId: "site-101",
    date: "2026-07-25",
    timestamp: Date.now() - 86400000,
    stageTag: "Woodwork & Modular Carpentry",
    title: "Master Bedroom Walk-In Closet Carcass Installation Complete",
    content: "Our master carpenters finished fitting the HDMR marine-ply carcasses for the walk-in closet in Master Bedroom 1. Veneer pressing is scheduled for tomorrow. Profile lighting grooves have been precision routered.",
    images: [
      "https://images.unsplash.com/photo-1558882224-dda166733046?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80"
    ],
    author: "AZ Site Engineer (Er. Irfan)",
    comments: [
      {
        id: "c-1",
        user: "Mr. Rajesh Varma (Client)",
        role: "client",
        text: "Looks fantastic! Please ensure the soft-close Blum hinges are installed on all wardrobe doors as discussed.",
        timestamp: "Yesterday, 4:30 PM"
      },
      {
        id: "c-2",
        user: "Apex Woodcrafts",
        role: "vendor",
        text: "Confirmed sir. Blum Onyx Black hinges are staged on site and will be installed right after veneer polishing.",
        timestamp: "Yesterday, 5:15 PM"
      }
    ]
  },
  {
    id: "upd-2",
    siteId: "site-101",
    date: "2026-07-22",
    timestamp: Date.now() - 86400000 * 4,
    stageTag: "False Ceiling & POP",
    title: "Living Room Cove Ceiling POP Punning Finished",
    content: "The multi-tiered cove ceiling framing and Saint-Gobain board fixing is 100% complete. Edge profiles for magnetic track lights have been aligned with laser leveling. Primer coat applied.",
    images: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"
    ],
    author: "AZ Lead Architect",
    comments: [
      {
        id: "c-3",
        user: "Mr. Rajesh Varma (Client)",
        role: "client",
        text: "The cove depth looks very clean. Can we test the warm 3000K LED strips this Friday?",
        timestamp: "22 Jul, 11:10 AM"
      }
    ]
  },
  {
    id: "upd-3",
    siteId: "site-102",
    date: "2026-07-24",
    timestamp: Date.now() - 86400000 * 2,
    stageTag: "Electrical & Plumbing",
    title: "Conduiting & Concealed Box Mounting in Dining Hall",
    content: "Heavy duty FRLS wire conduits laid along dining area ceiling and walls. Smart home touch switch back-boxes installed at standard ergonomic height.",
    images: [
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80"
    ],
    author: "AZ Electrical Supervisor",
    comments: []
  },
  {
    id: "upd-4",
    siteId: "site-103",
    date: "2026-07-25",
    timestamp: Date.now() - 86400000,
    stageTag: "Paint, Wallpaper & Polish",
    title: "Executive Conference Room Acoustic Panel Setup",
    content: "Custom sound-dampening acoustic wall panels with brass inlay lines mounted. PU matte polish on conference table in final coat.",
    images: [
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80"
    ],
    author: "AZ Project Director",
    comments: []
  }
];

export const initialDrawings: SiteDrawing[] = [
  {
    id: "drw-101-1",
    siteId: "site-101",
    title: "Main Living & Dining Architectural 2D Floor Plan",
    drawingType: "2D Floor Plan",
    version: "v2.1 Approved",
    fileUrl: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80",
    uploadedAt: "2026-07-10",
    targetAudience: "client_and_vendor",
    status: "Approved",
    notes: "Includes revised seating orientation and TV wall acoustic panel dimensions.",
    revisionComment: "Approved by client on 12th July with zero modifications needed."
  },
  {
    id: "drw-101-2",
    siteId: "site-101",
    title: "Master Bedroom 3D Photorealistic Render",
    drawingType: "3D Render",
    version: "v3.0 Final",
    fileUrl: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=80",
    uploadedAt: "2026-07-15",
    targetAudience: "client_only",
    status: "Approved",
    notes: "3D visualization showing Italian marble bed back wall, fluted panels, and warm indirect cove lighting.",
    revisionComment: "Client selected Walnut finish veneer over Light Oak."
  },
  {
    id: "drw-101-3",
    siteId: "site-101",
    title: "Electrical & Smart Automation Conduiting Layout",
    drawingType: "Electrical Layout",
    version: "v1.4",
    fileUrl: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
    uploadedAt: "2026-07-18",
    targetAudience: "vendor_only",
    status: "Approved",
    notes: "Technical diagram for electrical team: circuit distribution, DB location, and ethernet patch panel.",
    revisionComment: "Reviewed by Lumens Electricals."
  },
  {
    id: "drw-101-4",
    siteId: "site-101",
    title: "Modular Kitchen Italian Quartz Island & Cabinet Details",
    drawingType: "Woodwork Specification",
    version: "v2.0",
    fileUrl: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&q=80",
    uploadedAt: "2026-07-20",
    targetAudience: "client_and_vendor",
    status: "Pending Review",
    notes: "Detailed elevation drawing for tandem boxes, cutlery organizers, and appliance garage.",
    revisionComment: "Awaiting client signoff on counter height."
  },
  {
    id: "drw-102-1",
    siteId: "site-102",
    title: "Penthouse False Ceiling Reflected Ceiling Plan (RCP)",
    drawingType: "False Ceiling Detail",
    version: "v1.0",
    fileUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80",
    uploadedAt: "2026-07-12",
    targetAudience: "client_and_vendor",
    status: "Approved",
    notes: "Gypsum grid layout with AC diffuser drop locations."
  }
];

export const initialPortfolio: PortfolioProject[] = [
  {
    id: "port-1",
    title: "The Royal Crest Villa",
    category: "Turnkey",
    location: "Jubilee Hills, Hyderabad",
    areaSqFt: 7500,
    completionYear: "2025",
    mainImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "A luxury multi-level villa featuring bespoke Italian marble flooring, custom automated louvers, double-height living room with handcrafted chandelier, and integrated smart home automation.",
    keyHighlights: [
      "Double-height living pavilion with imported Statuario marble",
      "Custom walnut veneer modular kitchen with quartz waterfall island",
      "Private home theater with acoustic velvet paneling",
      "Terrace infinity plunge pool & landscaped deck"
    ],
    testimonial: {
      clientName: "Dr. K. Srinivas Rao",
      quote: "AZ Interior Associates turned our dream villa into reality. Architect & Interior Designer Akshay Zilpe and his team handled every single structural and interior detail seamlessly. They truly live up to 'You Think Impossible, We Make Possible'!",
      rating: 5
    }
  },
  {
    id: "port-2",
    title: "Minimalist Modern Loft",
    category: "Residential",
    location: "Banjara Hills, Hyderabad",
    areaSqFt: 3800,
    completionYear: "2025",
    mainImage: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Contemporary urban apartment designed with warm earth tones, hidden storage partitions, frameless glass enclosures, and subtle ambient lighting.",
    keyHighlights: [
      "Hidden pivot door leading to master suite",
      "Custom brass metal inlay work in wooden floors",
      "Low-profile Scandinavian minimalist furniture"
    ],
    testimonial: {
      clientName: "Mrs. Radhika Gupta",
      quote: "The site feed update feature in their client app kept me updated every single day even while I was traveling abroad. Impeccable finish and transparent updates!",
      rating: 5
    }
  },
  {
    id: "port-3",
    title: "Apex Fintech Headquarters",
    category: "Commercial",
    location: "Cyber Towers, Hitec City",
    areaSqFt: 12000,
    completionYear: "2024",
    mainImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "High-density collaborative workplace with acoustic pods, biophilic green walls, executive boardroom, and cafeteria lounge.",
    keyHighlights: [
      "Biophilic living moss walls & natural sunlight lightwells",
      "Modular workstation cubicles with integrated power hubs",
      "State-of-the-art audiovisual conference suites"
    ]
  },
  {
    id: "port-4",
    title: "Modern Modernist Facade Elevation",
    category: "3D Elevation",
    location: "Financial District",
    areaSqFt: 5200,
    completionYear: "2026",
    mainImage: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Exterior facade redesign incorporating Corten steel louvers, textured exterior stone cladding, cantilever balconies, and dynamic night architectural lighting.",
    keyHighlights: [
      "Weather-resistant exterior louvers for natural climate control",
      "Illuminated stone features and concealed LED strip channels"
    ]
  }
];
