import { Category, Platform } from './types';

// ===================================
// APP CONSTANTS
// ===================================

export const APP_NAME = 'CreatorConnect';
export const APP_DESCRIPTION = 'The ultimate platform connecting brands with content creators';
export const APP_URL = 'https://creatorconnect.com';

// ===================================
// CATEGORIES
// ===================================

export const CATEGORIES: { value: Category; label: string; icon: string }[] = [
  { value: 'beauty', label: 'Beauty', icon: '💄' },
  { value: 'fashion', label: 'Fashion', icon: '👗' },
  { value: 'tech', label: 'Tech', icon: '💻' },
  { value: 'fitness', label: 'Fitness', icon: '💪' },
  { value: 'food', label: 'Food', icon: '🍔' },
  { value: 'travel', label: 'Travel', icon: '✈️' },
  { value: 'gaming', label: 'Gaming', icon: '🎮' },
  { value: 'lifestyle', label: 'Lifestyle', icon: '🌟' },
  { value: 'business', label: 'Business', icon: '💼' },
  { value: 'education', label: 'Education', icon: '📚' },
];

// ===================================
// PLATFORMS
// ===================================

export const PLATFORMS: { value: Platform; label: string; icon: string; color: string }[] = [
  { value: 'instagram', label: 'Instagram', icon: '📷', color: '#E4405F' },
  { value: 'tiktok', label: 'TikTok', icon: '🎵', color: '#000000' },
  { value: 'youtube', label: 'YouTube', icon: '▶️', color: '#FF0000' },
  { value: 'twitter', label: 'Twitter', icon: '🐦', color: '#1DA1F2' },
];

// Export lowercase aliases for convenience
export const categories = CATEGORIES;
export const platforms = PLATFORMS;

// ===================================
// DELIVERABLE TYPES
// ===================================

export const DELIVERABLE_TYPES: Record<
  Platform,
  { value: string; label: string; description: string }[]
> = {
  instagram: [
    { value: 'post', label: 'Feed Post', description: 'Standard Instagram post' },
    { value: 'story', label: 'Story', description: '24-hour Instagram story' },
    { value: 'reel', label: 'Reel', description: 'Short-form video content' },
  ],
  tiktok: [
    { value: 'video', label: 'Video', description: 'TikTok video post' },
    { value: 'story', label: 'Story', description: 'TikTok story' },
  ],
  youtube: [
    { value: 'video', label: 'Video', description: 'Full-length YouTube video' },
    { value: 'short', label: 'Short', description: 'YouTube Shorts' },
  ],
  twitter: [
    { value: 'post', label: 'Tweet', description: 'Standard tweet' },
    { value: 'video', label: 'Video Tweet', description: 'Tweet with video' },
  ],
};

// ===================================
// COMPENSATION TYPES
// ===================================

export const COMPENSATION_TYPES = [
  { value: 'paid', label: 'Paid', description: 'Monetary compensation' },
  { value: 'gifted', label: 'Gifted', description: 'Product or service in exchange' },
  { value: 'commission', label: 'Commission', description: 'Percentage of sales' },
] as const;

// ===================================
// FOLLOWER RANGES
// ===================================

export const FOLLOWER_RANGES = [
  { value: '0-10000', label: 'Nano (0-10K)', min: 0, max: 10000 },
  { value: '10000-50000', label: 'Micro (10K-50K)', min: 10000, max: 50000 },
  { value: '50000-100000', label: 'Mid-tier (50K-100K)', min: 50000, max: 100000 },
  { value: '100000-500000', label: 'Macro (100K-500K)', min: 100000, max: 500000 },
  { value: '500000-1000000', label: 'Mega (500K-1M)', min: 500000, max: 1000000 },
  { value: '1000000+', label: 'Celebrity (1M+)', min: 1000000, max: Infinity },
];

// ===================================
// CAMPAIGN STATUSES
// ===================================

export const CAMPAIGN_STATUSES = [
  { value: 'draft', label: 'Draft', description: 'Campaign is being prepared' },
  { value: 'active', label: 'Active', description: 'Accepting applications' },
  { value: 'in_progress', label: 'In Progress', description: 'Creator is working on content' },
  { value: 'review', label: 'In Review', description: 'Content is being reviewed' },
  { value: 'completed', label: 'Completed', description: 'Campaign is finished' },
  { value: 'cancelled', label: 'Cancelled', description: 'Campaign was cancelled' },
] as const;

// ===================================
// PAYMENT METHODS
// ===================================

export const PAYMENT_METHODS = [
  { value: 'bank_transfer', label: 'Bank Transfer', icon: '🏦' },
  { value: 'paypal', label: 'PayPal', icon: '💳' },
  { value: 'stripe', label: 'Credit/Debit Card', icon: '💳' },
] as const;

export const PAYMENT_METHOD_TYPES = [
  { value: 'paypal', label: 'PayPal', description: 'Instant transfer to your PayPal account' },
  { value: 'bank_account', label: 'Bank Account', description: '3-5 business days to your bank' },
  { value: 'stripe', label: 'Debit Card', description: 'Fast transfer to your debit card' },
] as const;

// ===================================
// TRANSACTION & WITHDRAWAL CONSTANTS
// ===================================

export const TRANSACTION_TYPES = [
  { value: 'payment', label: 'Payment Received', description: 'Payment from a completed campaign' },
  { value: 'withdrawal', label: 'Withdrawal', description: 'Funds withdrawn to your account' },
  { value: 'escrow', label: 'Escrowed', description: 'Funds held in escrow' },
  { value: 'release', label: 'Released', description: 'Escrowed funds released' },
  { value: 'fee', label: 'Platform Fee', description: 'Service fee charged by platform' },
  { value: 'refund', label: 'Refund', description: 'Payment refunded' },
] as const;

export const TRANSACTION_STATUSES = [
  { value: 'pending', label: 'Pending', color: 'secondary' },
  { value: 'completed', label: 'Completed', color: 'default' },
  { value: 'failed', label: 'Failed', color: 'destructive' },
  { value: 'cancelled', label: 'Cancelled', color: 'secondary' },
] as const;

export const WITHDRAWAL_STATUSES = [
  { value: 'pending', label: 'Pending', description: 'Withdrawal request received' },
  { value: 'processing', label: 'Processing', description: 'Withdrawal is being processed' },
  { value: 'completed', label: 'Completed', description: 'Funds transferred successfully' },
  { value: 'failed', label: 'Failed', description: 'Withdrawal failed' },
  { value: 'cancelled', label: 'Cancelled', description: 'Withdrawal was cancelled' },
] as const;

// ===================================
// PAYMENT SETTINGS
// ===================================

export const MINIMUM_WITHDRAWAL_AMOUNT = 50;
export const PLATFORM_FEE_PERCENTAGE = 10;
export const WITHDRAWAL_PROCESSING_FEE = 2.5;

// ===================================
// COUNTRIES
// ===================================

export const COUNTRIES = [
  'United States',
  'Canada',
  'United Kingdom',
  'Australia',
  'Germany',
  'France',
  'Spain',
  'Italy',
  'Brazil',
  'Mexico',
  'India',
  'Japan',
  'South Korea',
  'Singapore',
];

// ===================================
// CHART COLORS
// ===================================

export const CHART_COLORS = {
  primary: 'hsl(var(--chart-1))',
  secondary: 'hsl(var(--chart-2))',
  tertiary: 'hsl(var(--chart-3))',
  quaternary: 'hsl(var(--chart-4))',
  quinary: 'hsl(var(--chart-5))',
};

// ===================================
// FILE UPLOAD LIMITS
// ===================================

export const FILE_UPLOAD_LIMITS = {
  image: {
    maxSize: 10 * 1024 * 1024, // 10MB
    accepts: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  },
  video: {
    maxSize: 100 * 1024 * 1024, // 100MB
    accepts: ['video/mp4', 'video/quicktime', 'video/webm'],
  },
  document: {
    maxSize: 25 * 1024 * 1024, // 25MB
    accepts: ['application/pdf', 'application/msword', 'text/plain'],
  },
};

// ===================================
// PAGINATION
// ===================================

export const ITEMS_PER_PAGE = 12;
export const ITEMS_PER_PAGE_TABLE = 10;

// ===================================
// ENGAGEMENT RATE THRESHOLDS
// ===================================

export const ENGAGEMENT_RATE_THRESHOLDS = {
  low: 2,
  medium: 4,
  high: 6,
};

// ===================================
// RATING LABELS
// ===================================

export const RATING_LABELS: Record<number, string> = {
  1: 'Poor',
  2: 'Fair',
  3: 'Good',
  4: 'Very Good',
  5: 'Excellent',
};

// ===================================
// NOTIFICATION TYPES
// ===================================

export const NOTIFICATION_ICONS: Record<string, string> = {
  application: '📝',
  message: '💬',
  payment: '💰',
  review: '⭐',
  campaign: '📢',
  system: '🔔',
};
