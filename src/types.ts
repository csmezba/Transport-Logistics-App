export interface ServiceItem {
  id: string;
  title: string;
  category: 'transportation' | 'logistics' | 'warehousing';
  shortDesc: string;
  longDesc: string;
  features: string[];
  icon: string;
  image: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface JobListing {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements: string[];
  benefits: string[];
}

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  name: string;
  email: string;
  phone: string;
  coverLetter: string;
  resumeName: string;
  appliedAt: string;
  status: 'Pending' | 'Reviewed' | 'Shortlisted' | 'Rejected';
}

export interface BlogArticle {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  tags: string[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
  submittedAt: string;
  status: 'New' | 'In Progress' | 'Resolved';
}

export interface QuoteRequest {
  id: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  originCity: string;
  destinationCity: string;
  shipmentType: string;
  weight: string; // kg or lbs
  dimensions: string; // L x W x H
  pickupDate: string;
  deliveryDate: string;
  specialRequirements: string;
  status: 'Pending' | 'Reviewed' | 'Approved' | 'Declined';
  submittedAt: string;
}

export interface SystemAnalytics {
  totalQuotes: number;
  totalApplications: number;
  totalMessages: number;
  activeShipments: number;
  totalFleetActive: number;
  emissionsReducedKgs: number;
}
