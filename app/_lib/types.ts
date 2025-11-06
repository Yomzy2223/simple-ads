// ===================================
// CORE TYPES
// ===================================

export type UserRole = 'brand' | 'creator';

export type CampaignStatus = 'draft' | 'active' | 'in_progress' | 'review' | 'completed' | 'cancelled';

export type ApplicationStatus = 'pending' | 'accepted' | 'rejected' | 'withdrawn';

export type Platform = 'instagram' | 'tiktok' | 'youtube' | 'twitter';

export type DeliverableType = 'post' | 'story' | 'reel' | 'video' | 'short';

export type CompensationType = 'paid' | 'gifted' | 'commission';

export type MessageStatus = 'sent' | 'delivered' | 'read';

export type PaymentStatus = 'pending' | 'escrowed' | 'released' | 'refunded';

export type Category =
  | 'beauty'
  | 'fashion'
  | 'tech'
  | 'fitness'
  | 'food'
  | 'travel'
  | 'gaming'
  | 'lifestyle'
  | 'business'
  | 'education';

// ===================================
// USER TYPES
// ===================================

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  createdAt: string;
  brandProfile?: BrandProfile;
  creatorProfile?: CreatorProfile;
}

export interface BrandProfile {
  businessName: string;
  logo?: string;
  website?: string;
  category: Category;
  verified: boolean;
  description?: string;
  socialHandles?: {
    instagram?: string;
    twitter?: string;
    facebook?: string;
  };
  paymentInfo?: {
    stripeConnected: boolean;
    defaultPaymentMethod?: string;
  };
  rating?: number;
  totalCampaigns?: number;
}

export interface CreatorProfile {
  bio: string;
  niche: Category[];
  location: string;
  portfolio: PortfolioItem[];
  socialAccounts: SocialAccount[];
  pricing: PricingRate[];
  demographics?: AudienceDemographics;
  rating?: number;
  completedCampaigns?: number;
  responseRate?: number;
  averageResponseTime?: string;
}

export interface SocialAccount {
  platform: Platform;
  handle: string;
  followers: number;
  engagementRate: number;
  verified: boolean;
  connectedAt: string;
  lastSynced?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description?: string;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  platform: Platform;
  views?: number;
  likes?: number;
  comments?: number;
  createdAt: string;
}

export interface PricingRate {
  platform: Platform;
  deliverableType: DeliverableType;
  rate: number;
  negotiable: boolean;
}

export interface AudienceDemographics {
  ageRange: {
    '13-17': number;
    '18-24': number;
    '25-34': number;
    '35-44': number;
    '45+': number;
  };
  gender: {
    male: number;
    female: number;
    other: number;
  };
  topCountries: {
    country: string;
    percentage: number;
  }[];
  interests: string[];
}

// ===================================
// CAMPAIGN TYPES
// ===================================

export interface Campaign {
  id: string;
  brandId: string;
  brand?: BrandProfile & { name: string; logo?: string };
  title: string;
  description: string;
  category: Category;
  status: CampaignStatus;
  deliverables: Deliverable[];
  targetCreator: TargetCreatorProfile;
  compensation: Compensation;
  deadline: string;
  guidelines: string[];
  hashtags: string[];
  briefAttachments?: Attachment[];
  createdAt: string;
  updatedAt: string;
  applicationsCount?: number;
  budget?: number;
}

export interface Deliverable {
  id: string;
  platform: Platform;
  type: DeliverableType;
  quantity: number;
  specifications?: string;
}

export interface TargetCreatorProfile {
  niche: Category[];
  minFollowers?: number;
  maxFollowers?: number;
  locations?: string[];
  platforms: Platform[];
  minEngagementRate?: number;
}

export interface Compensation {
  type: CompensationType;
  amount?: number;
  commissionRate?: number;
  productValue?: number;
  productDescription?: string;
  negotiable: boolean;
}

export interface Attachment {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
  uploadedAt: string;
}

// ===================================
// APPLICATION TYPES
// ===================================

export interface Application {
  id: string;
  campaignId: string;
  campaign?: Campaign;
  creatorId: string;
  creator?: User;
  status: ApplicationStatus;
  pitch: string;
  proposedRate?: number;
  sampleWork: PortfolioItem[];
  createdAt: string;
  updatedAt: string;
  acceptedAt?: string;
  rejectedAt?: string;
}

// ===================================
// COLLABORATION TYPES
// ===================================

export interface Collaboration {
  id: string;
  campaignId: string;
  campaign?: Campaign;
  brandId: string;
  brand?: User;
  creatorId: string;
  creator?: User;
  status: CampaignStatus;
  paymentStatus: PaymentStatus;
  escrowAmount: number;
  tasks: Task[];
  deliveries: ContentDelivery[];
  startedAt: string;
  completedAt?: string;
  messages?: Message[];
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  assignedTo: 'brand' | 'creator' | 'both';
  status: 'pending' | 'in_progress' | 'completed';
  dueDate?: string;
  completedAt?: string;
}

export interface ContentDelivery {
  id: string;
  collaborationId: string;
  deliverable: Deliverable;
  draftUrl?: string;
  finalUrl?: string;
  status: 'draft' | 'submitted' | 'revision_requested' | 'approved' | 'posted';
  submittedAt?: string;
  approvedAt?: string;
  postedAt?: string;
  revisionNotes?: string[];
  proofUrl?: string;
  metrics?: {
    views?: number;
    likes?: number;
    comments?: number;
    shares?: number;
    engagement?: number;
  };
}

// ===================================
// MESSAGE TYPES
// ===================================

export interface Message {
  id: string;
  collaborationId: string;
  senderId: string;
  sender?: User;
  content: string;
  attachments?: Attachment[];
  status: MessageStatus;
  createdAt: string;
  readAt?: string;
}

export interface Conversation {
  id: string;
  collaboration: Collaboration;
  lastMessage?: Message;
  unreadCount: number;
}

// ===================================
// PAYMENT TYPES
// ===================================

export interface Payment {
  id: string;
  collaborationId: string;
  amount: number;
  status: PaymentStatus;
  escrowedAt?: string;
  releasedAt?: string;
  refundedAt?: string;
  platformFee: number;
  creatorEarnings: number;
  paymentMethod?: string;
  transactionId?: string;
}

export interface Wallet {
  userId: string;
  balance: number;
  pendingBalance: number;
  totalEarnings: number;
  transactions: Transaction[];
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'escrow' | 'release' | 'fee' | 'refund' | 'payment';
  amount: number;
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  description: string;
  createdAt: string;
  completedAt?: string;
  relatedTo?: {
    type: 'campaign' | 'collaboration' | 'withdrawal';
    id: string;
    title?: string;
  };
}

export type PaymentMethodType = 'paypal' | 'bank_account' | 'stripe';

export interface PaymentMethod {
  id: string;
  userId: string;
  type: PaymentMethodType;
  isDefault: boolean;
  // PayPal
  email?: string;
  // Bank Account
  accountHolderName?: string;
  accountNumber?: string;
  routingNumber?: string;
  bankName?: string;
  // Stripe
  last4?: string;
  brand?: string;
  expiryMonth?: string;
  expiryYear?: string;
  // Metadata
  createdAt: string;
  verifiedAt?: string;
  isVerified: boolean;
}

export type WithdrawalStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled';

export interface WithdrawalRequest {
  id: string;
  userId: string;
  amount: number;
  paymentMethodId: string;
  paymentMethod?: PaymentMethod;
  status: WithdrawalStatus;
  requestedAt: string;
  processedAt?: string;
  completedAt?: string;
  failedReason?: string;
  transactionId?: string;
  estimatedArrival?: string;
  processingFee: number;
  netAmount: number;
}

export interface CreatorBalance {
  userId: string;
  available: number;
  pending: number;
  escrowed: number;
  lifetime: number;
  totalWithdrawn: number;
  lastPayoutDate?: string;
  nextPayoutDate?: string;
}

// ===================================
// REVIEW TYPES
// ===================================

export interface Review {
  id: string;
  collaborationId: string;
  reviewerId: string;
  reviewer?: User;
  revieweeId: string;
  reviewee?: User;
  rating: number;
  comment?: string;
  createdAt: string;
}

// ===================================
// NOTIFICATION TYPES
// ===================================

export interface Notification {
  id: string;
  userId: string;
  type: 'application' | 'message' | 'payment' | 'review' | 'campaign' | 'system';
  title: string;
  message: string;
  read: boolean;
  link?: string;
  createdAt: string;
  readAt?: string;
}

// ===================================
// ANALYTICS TYPES
// ===================================

export interface BrandAnalytics {
  totalCampaigns: number;
  activeCampaigns: number;
  completedCampaigns: number;
  totalSpent: number;
  averageCampaignCost: number;
  totalApplications: number;
  averageCompletionTime: number;
  topPerformingCampaigns: Campaign[];
  recentActivity: ActivityItem[];
}

export interface CreatorAnalytics {
  totalEarnings: number;
  pendingEarnings: number;
  completedCampaigns: number;
  activeCampaigns: number;
  applicationSuccessRate: number;
  averageRating: number;
  totalReach: number;
  totalEngagement: number;
  topBrands: { brand: BrandProfile & { name: string }; campaigns: number }[];
  recentActivity: ActivityItem[];
}

export interface ActivityItem {
  id: string;
  type: string;
  description: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
}
