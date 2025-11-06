import {
  User,
  Campaign,
  Application,
  Collaboration,
  Message,
  Notification,
  Review,
  Wallet,
  Transaction,
  BrandProfile,
  CreatorProfile,
  SocialAccount,
  PortfolioItem,
  PricingRate,
  PaymentMethod,
  WithdrawalRequest,
  CreatorBalance,
} from './types';

// ===================================
// BRAND USERS
// ===================================

export const brandUsers: User[] = [
  {
    id: 'brand-1',
    email: 'sarah@glossier.com',
    name: 'Sarah Johnson',
    role: 'brand',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    createdAt: '2024-01-15T10:00:00Z',
    brandProfile: {
      businessName: 'Glossier Beauty',
      logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=glossier',
      website: 'https://glossier.com',
      category: 'beauty',
      verified: true,
      description: 'Premium skincare and beauty products for the modern generation',
      socialHandles: {
        instagram: '@glossier',
        twitter: '@glossier',
      },
      paymentInfo: {
        stripeConnected: true,
        defaultPaymentMethod: 'visa-4242',
      },
      rating: 4.8,
      totalCampaigns: 24,
    },
  },
  {
    id: 'brand-2',
    email: 'alex@techflow.io',
    name: 'Alex Martinez',
    role: 'brand',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    createdAt: '2024-02-01T10:00:00Z',
    brandProfile: {
      businessName: 'TechFlow',
      logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=techflow',
      website: 'https://techflow.io',
      category: 'tech',
      verified: true,
      description: 'Revolutionary productivity software for modern teams',
      socialHandles: {
        instagram: '@techflow',
        twitter: '@techflow_io',
      },
      paymentInfo: {
        stripeConnected: true,
      },
      rating: 4.9,
      totalCampaigns: 18,
    },
  },
  {
    id: 'brand-3',
    email: 'emma@fitfusion.com',
    name: 'Emma Davis',
    role: 'brand',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
    createdAt: '2024-01-20T10:00:00Z',
    brandProfile: {
      businessName: 'FitFusion',
      logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=fitfusion',
      website: 'https://fitfusion.com',
      category: 'fitness',
      verified: true,
      description: 'Premium fitness equipment and wellness products',
      rating: 4.7,
      totalCampaigns: 31,
    },
  },
  {
    id: 'brand-4',
    email: 'michael@urbanthreads.com',
    name: 'Michael Chen',
    role: 'brand',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    createdAt: '2024-02-10T10:00:00Z',
    brandProfile: {
      businessName: 'Urban Threads',
      logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=urban',
      website: 'https://urbanthreads.com',
      category: 'fashion',
      verified: true,
      description: 'Sustainable streetwear for the conscious generation',
      rating: 4.6,
      totalCampaigns: 15,
    },
  },
  {
    id: 'brand-5',
    email: 'lisa@tastebud.com',
    name: 'Lisa Anderson',
    role: 'brand',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa',
    createdAt: '2024-01-25T10:00:00Z',
    brandProfile: {
      businessName: 'TasteBud',
      logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=tastebud',
      website: 'https://tastebud.com',
      category: 'food',
      verified: false,
      description: 'Artisanal snacks and gourmet food delivery',
      rating: 4.5,
      totalCampaigns: 9,
    },
  },
];

// ===================================
// CREATOR USERS
// ===================================

const socialAccounts: Record<string, SocialAccount[]> = {
  'creator-1': [
    {
      platform: 'instagram',
      handle: '@beautybyjess',
      followers: 245000,
      engagementRate: 4.8,
      verified: true,
      connectedAt: '2024-01-10T10:00:00Z',
      lastSynced: '2025-10-29T08:00:00Z',
    },
    {
      platform: 'tiktok',
      handle: '@jessbeauty',
      followers: 580000,
      engagementRate: 6.2,
      verified: true,
      connectedAt: '2024-01-10T10:00:00Z',
      lastSynced: '2025-10-29T08:00:00Z',
    },
  ],
  'creator-2': [
    {
      platform: 'youtube',
      handle: '@TechWithTom',
      followers: 1200000,
      engagementRate: 5.4,
      verified: true,
      connectedAt: '2024-01-05T10:00:00Z',
    },
    {
      platform: 'twitter',
      handle: '@TechTom',
      followers: 340000,
      engagementRate: 3.2,
      verified: true,
      connectedAt: '2024-01-05T10:00:00Z',
    },
  ],
  'creator-3': [
    {
      platform: 'instagram',
      handle: '@sophiafitness',
      followers: 420000,
      engagementRate: 5.1,
      verified: true,
      connectedAt: '2024-01-08T10:00:00Z',
    },
    {
      platform: 'youtube',
      handle: '@SophiaFit',
      followers: 680000,
      engagementRate: 4.9,
      verified: true,
      connectedAt: '2024-01-08T10:00:00Z',
    },
  ],
};

export const creatorUsers: User[] = [
  {
    id: 'creator-1',
    email: 'jessica@beautymail.com',
    name: 'Jessica Williams',
    role: 'creator',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica',
    createdAt: '2024-01-10T10:00:00Z',
    creatorProfile: {
      bio: 'Beauty & skincare enthusiast helping you find your perfect routine ✨',
      niche: ['beauty', 'lifestyle'],
      location: 'Los Angeles, CA',
      portfolio: [
        {
          id: 'p1',
          title: 'Summer Makeup Tutorial',
          description: 'Fresh summer look with SPF protection',
          mediaUrl: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348',
          mediaType: 'image',
          platform: 'instagram',
          views: 125000,
          likes: 8400,
          comments: 320,
          createdAt: '2024-09-15T10:00:00Z',
        },
        {
          id: 'p2',
          title: 'Skincare Routine',
          mediaUrl: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da',
          mediaType: 'video',
          platform: 'tiktok',
          views: 450000,
          likes: 32000,
          comments: 890,
          createdAt: '2024-10-01T10:00:00Z',
        },
      ],
      socialAccounts: socialAccounts['creator-1'],
      pricing: [
        { platform: 'instagram', deliverableType: 'post', rate: 2500, negotiable: true },
        { platform: 'instagram', deliverableType: 'story', rate: 800, negotiable: true },
        { platform: 'instagram', deliverableType: 'reel', rate: 3500, negotiable: true },
        { platform: 'tiktok', deliverableType: 'video', rate: 3000, negotiable: true },
      ],
      demographics: {
        ageRange: { '13-17': 12, '18-24': 45, '25-34': 28, '35-44': 10, '45+': 5 },
        gender: { male: 15, female: 82, other: 3 },
        topCountries: [
          { country: 'United States', percentage: 65 },
          { country: 'Canada', percentage: 15 },
          { country: 'United Kingdom', percentage: 12 },
        ],
        interests: ['Beauty', 'Fashion', 'Skincare', 'Wellness', 'Shopping'],
      },
      rating: 4.9,
      completedCampaigns: 47,
      responseRate: 98,
      averageResponseTime: '2 hours',
    },
  },
  {
    id: 'creator-2',
    email: 'tom@techcreator.com',
    name: 'Tom Anderson',
    role: 'creator',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Tom',
    createdAt: '2024-01-05T10:00:00Z',
    creatorProfile: {
      bio: 'Tech reviewer | Gadget enthusiast | Making tech simple for everyone 🔧',
      niche: ['tech', 'gaming'],
      location: 'San Francisco, CA',
      portfolio: [
        {
          id: 'p3',
          title: 'Latest Smartphone Review',
          mediaUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9',
          mediaType: 'video',
          platform: 'youtube',
          views: 850000,
          likes: 45000,
          comments: 2100,
          createdAt: '2024-10-10T10:00:00Z',
        },
      ],
      socialAccounts: socialAccounts['creator-2'],
      pricing: [
        { platform: 'youtube', deliverableType: 'video', rate: 8000, negotiable: true },
        { platform: 'twitter', deliverableType: 'post', rate: 1500, negotiable: false },
      ],
      rating: 4.8,
      completedCampaigns: 62,
      responseRate: 95,
      averageResponseTime: '4 hours',
    },
  },
  {
    id: 'creator-3',
    email: 'sophia@fitlife.com',
    name: 'Sophia Martinez',
    role: 'creator',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sophia',
    createdAt: '2024-01-08T10:00:00Z',
    creatorProfile: {
      bio: 'Certified personal trainer | Fitness & wellness coach 💪',
      niche: ['fitness', 'lifestyle'],
      location: 'Miami, FL',
      portfolio: [],
      socialAccounts: socialAccounts['creator-3'],
      pricing: [
        { platform: 'instagram', deliverableType: 'reel', rate: 4000, negotiable: true },
        { platform: 'youtube', deliverableType: 'video', rate: 6000, negotiable: true },
      ],
      rating: 4.9,
      completedCampaigns: 38,
      responseRate: 99,
      averageResponseTime: '1 hour',
    },
  },
  {
    id: 'creator-4',
    email: 'maya@fashionista.com',
    name: 'Maya Patel',
    role: 'creator',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maya',
    createdAt: '2024-02-01T10:00:00Z',
    creatorProfile: {
      bio: 'Fashion blogger | Style consultant | Sustainable fashion advocate 👗',
      niche: ['fashion', 'lifestyle'],
      location: 'New York, NY',
      portfolio: [],
      socialAccounts: [
        {
          platform: 'instagram',
          handle: '@mayastyle',
          followers: 385000,
          engagementRate: 5.6,
          verified: true,
          connectedAt: '2024-02-01T10:00:00Z',
        },
      ],
      pricing: [
        { platform: 'instagram', deliverableType: 'post', rate: 3200, negotiable: true },
        { platform: 'instagram', deliverableType: 'reel', rate: 4500, negotiable: true },
      ],
      rating: 4.7,
      completedCampaigns: 29,
      responseRate: 96,
      averageResponseTime: '3 hours',
    },
  },
  {
    id: 'creator-5',
    email: 'carlos@foodlover.com',
    name: 'Carlos Rodriguez',
    role: 'creator',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos',
    createdAt: '2024-01-12T10:00:00Z',
    creatorProfile: {
      bio: 'Food blogger | Recipe creator | Making cooking fun & easy 🍳',
      niche: ['food', 'lifestyle'],
      location: 'Chicago, IL',
      portfolio: [],
      socialAccounts: [
        {
          platform: 'instagram',
          handle: '@carlosfood',
          followers: 295000,
          engagementRate: 6.1,
          verified: false,
          connectedAt: '2024-01-12T10:00:00Z',
        },
        {
          platform: 'tiktok',
          handle: '@carlosrecipes',
          followers: 720000,
          engagementRate: 7.3,
          verified: true,
          connectedAt: '2024-01-12T10:00:00Z',
        },
      ],
      pricing: [
        { platform: 'instagram', deliverableType: 'reel', rate: 2800, negotiable: true },
        { platform: 'tiktok', deliverableType: 'video', rate: 3200, negotiable: true },
      ],
      rating: 4.8,
      completedCampaigns: 34,
      responseRate: 97,
      averageResponseTime: '2 hours',
    },
  },
];

// Additional creators (6-20)
for (let i = 6; i <= 20; i++) {
  const niches = ['beauty', 'fashion', 'tech', 'fitness', 'food', 'travel', 'gaming', 'lifestyle'];
  const randomNiche = niches[Math.floor(Math.random() * niches.length)];

  creatorUsers.push({
    id: `creator-${i}`,
    email: `creator${i}@example.com`,
    name: `Creator ${i}`,
    role: 'creator',
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=Creator${i}`,
    createdAt: new Date(2024, 0, i).toISOString(),
    creatorProfile: {
      bio: `Passionate ${randomNiche} creator sharing amazing content`,
      niche: [randomNiche as any],
      location: 'United States',
      portfolio: [],
      socialAccounts: [
        {
          platform: 'instagram',
          handle: `@creator${i}`,
          followers: Math.floor(Math.random() * 500000) + 50000,
          engagementRate: Math.random() * 5 + 3,
          verified: Math.random() > 0.5,
          connectedAt: new Date(2024, 0, i).toISOString(),
        },
      ],
      pricing: [
        {
          platform: 'instagram',
          deliverableType: 'post',
          rate: Math.floor(Math.random() * 3000) + 1000,
          negotiable: true,
        },
      ],
      rating: Math.random() * 1 + 4,
      completedCampaigns: Math.floor(Math.random() * 50) + 10,
      responseRate: Math.floor(Math.random() * 10) + 90,
      averageResponseTime: `${Math.floor(Math.random() * 6) + 1} hours`,
    },
  });
}

export const allUsers = [...brandUsers, ...creatorUsers];

// ===================================
// CAMPAIGNS
// ===================================

export const campaigns: Campaign[] = [
  {
    id: 'camp-1',
    brandId: 'brand-1',
    brand: {
      name: 'Glossier Beauty',
      logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=glossier',
      ...brandUsers[0].brandProfile!,
    },
    title: 'Summer Glow Skincare Campaign',
    description:
      'Promote our new summer skincare line featuring SPF products. Looking for authentic reviews and creative content showcasing daily routines.',
    category: 'beauty',
    status: 'active',
    deliverables: [
      {
        id: 'd1',
        platform: 'instagram',
        type: 'reel',
        quantity: 1,
        specifications: '30-60 seconds showing morning skincare routine',
      },
      {
        id: 'd2',
        platform: 'instagram',
        type: 'story',
        quantity: 3,
        specifications: 'Behind the scenes and product highlights',
      },
    ],
    targetCreator: {
      niche: ['beauty', 'lifestyle'],
      minFollowers: 100000,
      maxFollowers: 500000,
      locations: ['United States', 'Canada'],
      platforms: ['instagram', 'tiktok'],
      minEngagementRate: 4,
    },
    compensation: {
      type: 'paid',
      amount: 3500,
      negotiable: true,
    },
    deadline: '2025-11-15T23:59:59Z',
    guidelines: [
      'Must show natural lighting',
      'Include before/after skin shots',
      'Emphasize SPF protection benefits',
      'Tag our official account',
    ],
    hashtags: ['#GlossierGlow', '#SummerSkincare', '#SPFProtection', '#ad'],
    briefAttachments: [],
    createdAt: '2025-10-20T10:00:00Z',
    updatedAt: '2025-10-20T10:00:00Z',
    applicationsCount: 12,
    budget: 3500,
  },
  {
    id: 'camp-2',
    brandId: 'brand-2',
    brand: {
      name: 'TechFlow',
      logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=techflow',
      ...brandUsers[1].brandProfile!,
    },
    title: 'TechFlow App Launch Campaign',
    description:
      'Launch campaign for our new productivity app. Need tech creators to showcase features and benefits to their audience.',
    category: 'tech',
    status: 'active',
    deliverables: [
      {
        id: 'd3',
        platform: 'youtube',
        type: 'video',
        quantity: 1,
        specifications: '8-12 minutes in-depth review and tutorial',
      },
      {
        id: 'd4',
        platform: 'twitter',
        type: 'post',
        quantity: 2,
        specifications: 'Short highlights and tips',
      },
    ],
    targetCreator: {
      niche: ['tech', 'business'],
      minFollowers: 500000,
      platforms: ['youtube', 'twitter'],
      minEngagementRate: 3,
    },
    compensation: {
      type: 'paid',
      amount: 8000,
      negotiable: false,
    },
    deadline: '2025-11-20T23:59:59Z',
    guidelines: [
      'Show real workflow examples',
      'Compare with competitor apps',
      'Highlight unique features',
      'Include affiliate link in description',
    ],
    hashtags: ['#TechFlow', '#ProductivityApp', '#TechReview', '#sponsored'],
    briefAttachments: [],
    createdAt: '2025-10-22T10:00:00Z',
    updatedAt: '2025-10-22T10:00:00Z',
    applicationsCount: 8,
    budget: 8000,
  },
  {
    id: 'camp-3',
    brandId: 'brand-3',
    brand: {
      name: 'FitFusion',
      logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=fitfusion',
      ...brandUsers[2].brandProfile!,
    },
    title: 'Yoga Mat & Equipment Showcase',
    description:
      'Feature our premium yoga mats and accessories in your workout content. Perfect for fitness influencers focused on yoga and wellness.',
    category: 'fitness',
    status: 'active',
    deliverables: [
      {
        id: 'd5',
        platform: 'instagram',
        type: 'reel',
        quantity: 2,
        specifications: 'Yoga routine showcasing mat features',
      },
    ],
    targetCreator: {
      niche: ['fitness', 'lifestyle'],
      minFollowers: 200000,
      platforms: ['instagram', 'youtube'],
      minEngagementRate: 4.5,
    },
    compensation: {
      type: 'paid',
      amount: 4000,
      negotiable: true,
    },
    deadline: '2025-11-18T23:59:59Z',
    guidelines: [
      'Show mat grip and quality',
      'Demonstrate durability',
      'Include workout routine',
      'Natural outdoor setting preferred',
    ],
    hashtags: ['#FitFusion', '#YogaLife', '#FitnessGear', '#partner'],
    briefAttachments: [],
    createdAt: '2025-10-23T10:00:00Z',
    updatedAt: '2025-10-23T10:00:00Z',
    applicationsCount: 15,
    budget: 4000,
  },
  {
    id: 'camp-4',
    brandId: 'brand-4',
    brand: {
      name: 'Urban Threads',
      logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=urban',
      ...brandUsers[3].brandProfile!,
    },
    title: 'Sustainable Fashion Collection',
    description:
      'Showcase our new sustainable streetwear collection. Looking for fashion creators passionate about eco-friendly fashion.',
    category: 'fashion',
    status: 'active',
    deliverables: [
      {
        id: 'd6',
        platform: 'instagram',
        type: 'post',
        quantity: 3,
        specifications: 'Different outfit combinations from the collection',
      },
      {
        id: 'd7',
        platform: 'instagram',
        type: 'reel',
        quantity: 1,
        specifications: 'Styling tips and outfit transitions',
      },
    ],
    targetCreator: {
      niche: ['fashion', 'lifestyle'],
      minFollowers: 150000,
      platforms: ['instagram'],
      minEngagementRate: 4,
    },
    compensation: {
      type: 'paid',
      amount: 3200,
      productValue: 500,
      productDescription: 'Full outfit from our collection',
      negotiable: true,
    },
    deadline: '2025-11-25T23:59:59Z',
    guidelines: [
      'Highlight sustainable materials',
      'Share brand story',
      'Urban setting for photoshoot',
      'Mix and match pieces',
    ],
    hashtags: ['#UrbanThreads', '#SustainableFashion', '#EcoStyle', '#ad'],
    briefAttachments: [],
    createdAt: '2025-10-24T10:00:00Z',
    updatedAt: '2025-10-24T10:00:00Z',
    applicationsCount: 18,
    budget: 3200,
  },
  {
    id: 'camp-5',
    brandId: 'brand-5',
    brand: {
      name: 'TasteBud',
      logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=tastebud',
      ...brandUsers[4].brandProfile!,
    },
    title: 'Gourmet Snack Box Unboxing',
    description:
      'Create exciting unboxing content for our monthly gourmet snack subscription box. Perfect for food content creators.',
    category: 'food',
    status: 'active',
    deliverables: [
      {
        id: 'd8',
        platform: 'tiktok',
        type: 'video',
        quantity: 2,
        specifications: 'Unboxing and taste test',
      },
      {
        id: 'd9',
        platform: 'instagram',
        type: 'reel',
        quantity: 1,
        specifications: 'Quick highlights and favorites',
      },
    ],
    targetCreator: {
      niche: ['food', 'lifestyle'],
      minFollowers: 100000,
      platforms: ['tiktok', 'instagram'],
      minEngagementRate: 5,
    },
    compensation: {
      type: 'gifted',
      productValue: 150,
      productDescription: '3-month subscription box',
      negotiable: false,
    },
    deadline: '2025-11-12T23:59:59Z',
    guidelines: [
      'Show genuine reactions',
      'Describe taste and quality',
      'Highlight unique items',
      'Include discount code for followers',
    ],
    hashtags: ['#TasteBud', '#GourmetSnacks', '#Unboxing', '#gifted'],
    briefAttachments: [],
    createdAt: '2025-10-25T10:00:00Z',
    updatedAt: '2025-10-25T10:00:00Z',
    applicationsCount: 22,
  },
];

// Add more campaigns (6-30)
for (let i = 6; i <= 30; i++) {
  const brand = brandUsers[Math.floor(Math.random() * brandUsers.length)];
  const categories = ['beauty', 'fashion', 'tech', 'fitness', 'food', 'travel', 'lifestyle'];
  const category = categories[Math.floor(Math.random() * categories.length)];

  campaigns.push({
    id: `camp-${i}`,
    brandId: brand.id,
    brand: {
      name: brand.brandProfile!.businessName,
      logo: brand.brandProfile!.logo,
      ...brand.brandProfile!,
    },
    title: `${brand.brandProfile!.businessName} Campaign ${i}`,
    description: `Exciting campaign opportunity for ${category} creators`,
    category: category as any,
    status: Math.random() > 0.3 ? 'active' : 'completed',
    deliverables: [
      {
        id: `d-${i}`,
        platform: 'instagram',
        type: 'post',
        quantity: 1,
        specifications: 'High-quality content',
      },
    ],
    targetCreator: {
      niche: [category as any],
      minFollowers: 50000,
      platforms: ['instagram'],
      minEngagementRate: 3,
    },
    compensation: {
      type: Math.random() > 0.3 ? 'paid' : 'gifted',
      amount: Math.random() > 0.3 ? Math.floor(Math.random() * 5000) + 1000 : undefined,
      productValue: Math.random() > 0.3 ? undefined : Math.floor(Math.random() * 500) + 100,
      negotiable: true,
    },
    deadline: new Date(2025, 11, Math.floor(Math.random() * 28) + 1).toISOString(),
    guidelines: ['Create authentic content', 'Follow brand guidelines', 'Tag brand account'],
    hashtags: [`#${brand.brandProfile!.businessName.replace(/\s/g, '')}`, '#ad'],
    briefAttachments: [],
    createdAt: new Date(2025, 9, Math.floor(Math.random() * 28) + 1).toISOString(),
    updatedAt: new Date(2025, 9, Math.floor(Math.random() * 28) + 1).toISOString(),
    applicationsCount: Math.floor(Math.random() * 30) + 5,
    budget: Math.random() > 0.3 ? Math.floor(Math.random() * 5000) + 1000 : undefined,
  });
}

// ===================================
// APPLICATIONS
// ===================================

export const applications: Application[] = [
  {
    id: 'app-1',
    campaignId: 'camp-1',
    campaign: campaigns[0],
    creatorId: 'creator-1',
    creator: creatorUsers[0],
    status: 'pending',
    pitch:
      "I'd be perfect for this campaign! I've worked with several skincare brands and my audience loves authentic product reviews. My summer skincare content consistently gets 100k+ views.",
    proposedRate: 3500,
    sampleWork: creatorUsers[0].creatorProfile!.portfolio,
    createdAt: '2025-10-21T14:30:00Z',
    updatedAt: '2025-10-21T14:30:00Z',
  },
  {
    id: 'app-2',
    campaignId: 'camp-2',
    campaign: campaigns[1],
    creatorId: 'creator-2',
    creator: creatorUsers[1],
    status: 'accepted',
    pitch:
      'TechFlow looks amazing! I specialize in productivity app reviews and have a highly engaged audience of tech professionals. My in-depth reviews drive real conversions.',
    proposedRate: 8000,
    sampleWork: creatorUsers[1].creatorProfile!.portfolio,
    createdAt: '2025-10-22T16:00:00Z',
    updatedAt: '2025-10-23T10:00:00Z',
    acceptedAt: '2025-10-23T10:00:00Z',
  },
  {
    id: 'app-3',
    campaignId: 'camp-3',
    campaign: campaigns[2],
    creatorId: 'creator-3',
    creator: creatorUsers[2],
    status: 'pending',
    pitch:
      'Yoga is my passion! I create daily yoga content and my community trusts my equipment recommendations. Would love to showcase your premium mats.',
    proposedRate: 4200,
    sampleWork: [],
    createdAt: '2025-10-23T11:00:00Z',
    updatedAt: '2025-10-23T11:00:00Z',
  },
];

// ===================================
// NOTIFICATIONS
// ===================================

export const notifications: Notification[] = [
  {
    id: 'notif-1',
    userId: 'brand-1',
    type: 'application',
    title: 'New Application',
    message: 'Jessica Williams applied to your Summer Glow campaign',
    read: false,
    link: '/brand/applications',
    createdAt: '2025-10-21T14:30:00Z',
  },
  {
    id: 'notif-2',
    userId: 'creator-2',
    type: 'application',
    title: 'Application Accepted',
    message: 'Your application for TechFlow App Launch has been accepted!',
    read: false,
    link: '/creator/my-campaigns',
    createdAt: '2025-10-23T10:00:00Z',
  },
  {
    id: 'notif-3',
    userId: 'brand-2',
    type: 'message',
    title: 'New Message',
    message: 'Tom Anderson sent you a message',
    read: true,
    link: '/brand/messages',
    createdAt: '2025-10-23T15:00:00Z',
    readAt: '2025-10-23T15:30:00Z',
  },
];

// ===================================
// HELPER FUNCTIONS
// ===================================

export const getUserById = (id: string): User | undefined => {
  return allUsers.find((u) => u.id === id);
};

export const getCampaignById = (id: string): Campaign | undefined => {
  return campaigns.find((c) => c.id === id);
};

export const getCampaignsByBrandId = (brandId: string): Campaign[] => {
  return campaigns.filter((c) => c.brandId === brandId);
};

export const getApplicationsByCampaignId = (campaignId: string): Application[] => {
  return applications.filter((a) => a.campaignId === campaignId);
};

export const getApplicationsByCreatorId = (creatorId: string): Application[] => {
  return applications.filter((a) => a.creatorId === creatorId);
};

// ===================================
// CONVERSATIONS & MESSAGES
// ===================================

export const conversations = [
  {
    id: 'conv-1',
    brandId: 'brand-1',
    creatorId: 'creator-1',
    campaignId: 'campaign-1',
    campaignTitle: 'Summer Skincare Launch',
    lastMessage: {
      id: 'msg-1-5',
      senderId: 'creator-1',
      content: "Perfect! I'll have the draft ready by Friday.",
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      status: 'read' as const,
    },
    unreadCount: 0,
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'conv-2',
    brandId: 'brand-1',
    creatorId: 'creator-3',
    campaignId: 'campaign-2',
    campaignTitle: 'Fall Fashion Collection',
    lastMessage: {
      id: 'msg-2-3',
      senderId: 'brand-1',
      content: 'Great work on the last campaign! Are you available for another collaboration?',
      createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      status: 'delivered' as const,
    },
    unreadCount: 1,
    updatedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'conv-3',
    brandId: 'brand-2',
    creatorId: 'creator-1',
    campaignId: 'campaign-5',
    campaignTitle: 'Tech Gadget Review',
    lastMessage: {
      id: 'msg-3-2',
      senderId: 'creator-1',
      content: 'Thanks for the opportunity! When should I expect the product to arrive?',
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'read' as const,
    },
    unreadCount: 0,
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'conv-4',
    brandId: 'brand-1',
    creatorId: 'creator-5',
    campaignId: 'campaign-3',
    campaignTitle: 'Fitness App Launch',
    lastMessage: {
      id: 'msg-4-1',
      senderId: 'creator-5',
      content: 'Hi! I just submitted my application. Would love to discuss the campaign details.',
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'sent' as const,
    },
    unreadCount: 2,
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'conv-5',
    brandId: 'brand-3',
    creatorId: 'creator-2',
    campaignId: 'campaign-10',
    campaignTitle: 'Sustainable Fashion Line',
    lastMessage: {
      id: 'msg-5-4',
      senderId: 'brand-3',
      content: 'The campaign is going live next week. Excited to work with you!',
      createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
      status: 'read' as const,
    },
    unreadCount: 0,
    updatedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'conv-6',
    brandId: 'brand-1',
    creatorId: 'creator-2',
    campaignId: 'campaign-4',
    campaignTitle: 'Holiday Gift Guide',
    lastMessage: {
      id: 'msg-6-4',
      senderId: 'creator-2',
      content: 'Just finished editing the photos! They turned out amazing. Sending over the preview now.',
      createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      status: 'sent' as const,
    },
    unreadCount: 1,
    updatedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
  },
  {
    id: 'conv-7',
    brandId: 'brand-1',
    creatorId: 'creator-7',
    campaignId: 'campaign-6',
    campaignTitle: 'Glow Up Skincare Routine',
    lastMessage: {
      id: 'msg-7-6',
      senderId: 'brand-1',
      content: 'Love the energy in your content! The engagement has been incredible. Thank you!',
      createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
      status: 'read' as const,
    },
    unreadCount: 0,
    updatedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'conv-8',
    brandId: 'brand-1',
    creatorId: 'creator-10',
    campaignId: 'campaign-8',
    campaignTitle: 'Spring Makeup Trends',
    lastMessage: {
      id: 'msg-8-3',
      senderId: 'creator-10',
      content: 'Quick question - can I feature the products in my upcoming YouTube video as well?',
      createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
      status: 'sent' as const,
    },
    unreadCount: 1,
    updatedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'conv-9',
    brandId: 'brand-1',
    creatorId: 'creator-15',
    campaignId: 'campaign-12',
    campaignTitle: 'Self-Care Sunday Series',
    lastMessage: {
      id: 'msg-9-2',
      senderId: 'brand-1',
      content: "Hi Rachel! We'd love to have you as part of our Self-Care Sunday series. Are you available to start next week?",
      createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
      status: 'delivered' as const,
    },
    unreadCount: 0,
    updatedAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'conv-10',
    brandId: 'brand-1',
    creatorId: 'creator-4',
    campaignId: 'campaign-15',
    campaignTitle: 'Skincare Myths Debunked',
    lastMessage: {
      id: 'msg-10-5',
      senderId: 'creator-4',
      content: 'Perfect! I have some great ideas for the TikTok series. When can we schedule a call to discuss?',
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'read' as const,
    },
    unreadCount: 0,
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export const messages = [
  // Conversation 1: brand-1 <-> creator-1
  {
    id: 'msg-1-1',
    conversationId: 'conv-1',
    senderId: 'brand-1',
    content: "Hi Emma! We loved your application. Would you be interested in discussing the campaign details?",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },
  {
    id: 'msg-1-2',
    conversationId: 'conv-1',
    senderId: 'creator-1',
    content: "Hi Sarah! Absolutely, I'd love to learn more about the campaign. The Summer Skincare Launch sounds perfect for my audience.",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 30 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },
  {
    id: 'msg-1-3',
    conversationId: 'conv-1',
    senderId: 'brand-1',
    content: "Great! We're looking for 3 Instagram posts and 2 reels showcasing our new product line. The budget is $5,000. Does that work for you?",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 1 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },
  {
    id: 'msg-1-4',
    conversationId: 'conv-1',
    senderId: 'creator-1',
    content: "That sounds perfect! I can definitely deliver that. When would you need the content by?",
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },
  {
    id: 'msg-1-5',
    conversationId: 'conv-1',
    senderId: 'brand-1',
    content: "We'd need everything by the end of next week. Can you send over a draft by Friday for our review?",
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000 - 10 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },
  {
    id: 'msg-1-6',
    conversationId: 'conv-1',
    senderId: 'creator-1',
    content: "Perfect! I'll have the draft ready by Friday.",
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },

  // Conversation 2: brand-1 <-> creator-3
  {
    id: 'msg-2-1',
    conversationId: 'conv-2',
    senderId: 'creator-3',
    content: "Hi! Thanks for accepting my application. I'm excited to work on the Fall Fashion Collection!",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },
  {
    id: 'msg-2-2',
    conversationId: 'conv-2',
    senderId: 'brand-1',
    content: "We're excited too! The pieces will be shipped to you next week. Looking forward to seeing your creative vision!",
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },
  {
    id: 'msg-2-3',
    conversationId: 'conv-2',
    senderId: 'brand-1',
    content: "Great work on the last campaign! Are you available for another collaboration?",
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    status: 'delivered' as const,
  },

  // Conversation 3: brand-2 <-> creator-1
  {
    id: 'msg-3-1',
    conversationId: 'conv-3',
    senderId: 'brand-2',
    content: "Hi Emma! We'd love to have you review our latest tech gadget. Shipping details will be sent to your email.",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },
  {
    id: 'msg-3-2',
    conversationId: 'conv-3',
    senderId: 'creator-1',
    content: "Thanks for the opportunity! When should I expect the product to arrive?",
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },

  // Conversation 4: brand-1 <-> creator-5
  {
    id: 'msg-4-1',
    conversationId: 'conv-4',
    senderId: 'creator-5',
    content: "Hi! I just submitted my application. Would love to discuss the campaign details.",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'sent' as const,
  },
  {
    id: 'msg-4-2',
    conversationId: 'conv-4',
    senderId: 'brand-1',
    content: "Hi David! Thanks for your interest. We're reviewing applications now and will get back to you soon.",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'sent' as const,
  },

  // Conversation 5: brand-3 <-> creator-2
  {
    id: 'msg-5-1',
    conversationId: 'conv-5',
    senderId: 'brand-3',
    content: "Hi Sophia! We're thrilled to work with you on our Sustainable Fashion Line campaign.",
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },
  {
    id: 'msg-5-2',
    conversationId: 'conv-5',
    senderId: 'creator-2',
    content: "Thank you! I'm passionate about sustainable fashion and can't wait to showcase your pieces.",
    createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },
  {
    id: 'msg-5-3',
    conversationId: 'conv-5',
    senderId: 'creator-2',
    content: "Quick question - will the pieces need to be returned after the campaign?",
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },
  {
    id: 'msg-5-4',
    conversationId: 'conv-5',
    senderId: 'brand-3',
    content: "No need to return them! They're yours to keep. The campaign is going live next week. Excited to work with you!",
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },

  // Conversation 6: brand-1 <-> creator-2
  {
    id: 'msg-6-1',
    conversationId: 'conv-6',
    senderId: 'brand-1',
    content: "Hi Sophia! We loved your work on past campaigns. Would you be interested in our Holiday Gift Guide campaign?",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },
  {
    id: 'msg-6-2',
    conversationId: 'conv-6',
    senderId: 'creator-2',
    content: "Hi Sarah! Yes, absolutely! I'd love to be part of the Holiday Gift Guide. What's the timeline?",
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },
  {
    id: 'msg-6-3',
    conversationId: 'conv-6',
    senderId: 'brand-1',
    content: "Perfect! We need the content by the end of this week. We'll send over the products tomorrow. Can you create 5 posts featuring different gift ideas?",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },
  {
    id: 'msg-6-4',
    conversationId: 'conv-6',
    senderId: 'creator-2',
    content: 'Just finished editing the photos! They turned out amazing. Sending over the preview now.',
    createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    status: 'sent' as const,
  },

  // Conversation 7: brand-1 <-> creator-7
  {
    id: 'msg-7-1',
    conversationId: 'conv-7',
    senderId: 'creator-7',
    content: "Hey! Thanks for choosing me for the Glow Up campaign. I'm so excited!",
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },
  {
    id: 'msg-7-2',
    conversationId: 'conv-7',
    senderId: 'brand-1',
    content: "We're excited too! Your aesthetic is perfect for this campaign. We'll ship the products out today.",
    createdAt: new Date(Date.now() - 19 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },
  {
    id: 'msg-7-3',
    conversationId: 'conv-7',
    senderId: 'creator-7',
    content: "Got the package! Everything looks amazing. I'm planning a morning skincare routine video.",
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },
  {
    id: 'msg-7-4',
    conversationId: 'conv-7',
    senderId: 'creator-7',
    content: "Just posted the first reel! The lighting came out perfect. Check it out!",
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },
  {
    id: 'msg-7-5',
    conversationId: 'conv-7',
    senderId: 'brand-1',
    content: "WOW! The video is absolutely stunning. The engagement is already through the roof - 50K views in 2 hours!",
    createdAt: new Date(Date.now() - 13 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },
  {
    id: 'msg-7-6',
    conversationId: 'conv-7',
    senderId: 'brand-1',
    content: 'Love the energy in your content! The engagement has been incredible. Thank you!',
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },

  // Conversation 8: brand-1 <-> creator-10
  {
    id: 'msg-8-1',
    conversationId: 'conv-8',
    senderId: 'brand-1',
    content: "Hi Lisa! We're launching a Spring Makeup Trends campaign and think you'd be perfect. Interested?",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },
  {
    id: 'msg-8-2',
    conversationId: 'conv-8',
    senderId: 'creator-10',
    content: "Yes! I'm definitely interested. I've been following your brand for years. What are you thinking?",
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },
  {
    id: 'msg-8-3',
    conversationId: 'conv-8',
    senderId: 'creator-10',
    content: 'Quick question - can I feature the products in my upcoming YouTube video as well?',
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    status: 'sent' as const,
  },

  // Conversation 9: brand-1 <-> creator-15
  {
    id: 'msg-9-1',
    conversationId: 'conv-9',
    senderId: 'creator-15',
    content: "Hi! I saw your Self-Care Sunday campaign and I'm really interested in collaborating.",
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },
  {
    id: 'msg-9-2',
    conversationId: 'conv-9',
    senderId: 'brand-1',
    content: "Hi Rachel! We'd love to have you as part of our Self-Care Sunday series. Are you available to start next week?",
    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    status: 'delivered' as const,
  },

  // Conversation 10: brand-1 <-> creator-4
  {
    id: 'msg-10-1',
    conversationId: 'conv-10',
    senderId: 'brand-1',
    content: "Hi Olivia! We're doing a Skincare Myths Debunked series and your science-based approach would be perfect.",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },
  {
    id: 'msg-10-2',
    conversationId: 'conv-10',
    senderId: 'creator-4',
    content: "Love this concept! I've been wanting to do more myth-busting content. What myths are we tackling?",
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },
  {
    id: 'msg-10-3',
    conversationId: 'conv-10',
    senderId: 'brand-1',
    content: "We're thinking: 'Natural = Safe', 'Expensive = Better', 'You need a 10-step routine'. What do you think?",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },
  {
    id: 'msg-10-4',
    conversationId: 'conv-10',
    senderId: 'creator-4',
    content: "These are PERFECT! I have so much to say about the natural fallacy especially. My audience will love this.",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },
  {
    id: 'msg-10-5',
    conversationId: 'conv-10',
    senderId: 'creator-4',
    content: 'Perfect! I have some great ideas for the TikTok series. When can we schedule a call to discuss?',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'read' as const,
  },
];

// ===================================
// PAYMENT METHODS
// ===================================

export const paymentMethods: PaymentMethod[] = [
  // Creator 1 - Jessica Williams
  {
    id: 'pm-1',
    userId: 'creator-1',
    type: 'paypal',
    email: 'jessica.williams.payments@gmail.com',
    isDefault: true,
    isVerified: true,
    createdAt: '2024-02-15T10:00:00Z',
    verifiedAt: '2024-02-15T11:30:00Z',
  },
  {
    id: 'pm-2',
    userId: 'creator-1',
    type: 'bank_account',
    accountHolderName: 'Jessica Williams',
    accountNumber: '****1234',
    routingNumber: '****5678',
    bankName: 'Chase Bank',
    isDefault: false,
    isVerified: true,
    createdAt: '2024-03-20T10:00:00Z',
    verifiedAt: '2024-03-21T09:00:00Z',
  },
  // Creator 2 - Tom Rodriguez
  {
    id: 'pm-3',
    userId: 'creator-2',
    type: 'stripe',
    last4: '4242',
    brand: 'Visa',
    expiryMonth: '12',
    expiryYear: '2026',
    isDefault: true,
    isVerified: true,
    createdAt: '2024-01-20T10:00:00Z',
    verifiedAt: '2024-01-20T10:15:00Z',
  },
  {
    id: 'pm-4',
    userId: 'creator-2',
    type: 'paypal',
    email: 'tom.tech@paypal.com',
    isDefault: false,
    isVerified: true,
    createdAt: '2024-02-10T10:00:00Z',
    verifiedAt: '2024-02-10T11:00:00Z',
  },
  // Creator 3 - Sophia Anderson
  {
    id: 'pm-5',
    userId: 'creator-3',
    type: 'bank_account',
    accountHolderName: 'Sophia Anderson',
    accountNumber: '****9876',
    routingNumber: '****5432',
    bankName: 'Bank of America',
    isDefault: true,
    isVerified: true,
    createdAt: '2024-01-25T10:00:00Z',
    verifiedAt: '2024-01-26T14:00:00Z',
  },
  // Creator 4 - Olivia Parker
  {
    id: 'pm-6',
    userId: 'creator-4',
    type: 'paypal',
    email: 'olivia.parker.biz@gmail.com',
    isDefault: true,
    isVerified: true,
    createdAt: '2024-02-05T10:00:00Z',
    verifiedAt: '2024-02-05T10:30:00Z',
  },
  // Creator 5 - Marcus Thompson
  {
    id: 'pm-7',
    userId: 'creator-5',
    type: 'stripe',
    last4: '5555',
    brand: 'Mastercard',
    expiryMonth: '09',
    expiryYear: '2027',
    isDefault: true,
    isVerified: true,
    createdAt: '2024-03-01T10:00:00Z',
    verifiedAt: '2024-03-01T10:20:00Z',
  },
];

// ===================================
// CREATOR BALANCES
// ===================================

export const creatorBalances: CreatorBalance[] = [
  {
    userId: 'creator-1',
    available: 3450.00,
    pending: 2800.00,
    escrowed: 5500.00,
    lifetime: 47850.00,
    totalWithdrawn: 36000.00,
    lastPayoutDate: '2025-10-25T10:00:00Z',
    nextPayoutDate: '2025-11-15T10:00:00Z',
  },
  {
    userId: 'creator-2',
    available: 5200.00,
    pending: 4200.00,
    escrowed: 8500.00,
    lifetime: 89450.00,
    totalWithdrawn: 71550.00,
    lastPayoutDate: '2025-10-28T10:00:00Z',
  },
  {
    userId: 'creator-3',
    available: 2150.00,
    pending: 3100.00,
    escrowed: 4200.00,
    lifetime: 52300.00,
    totalWithdrawn: 43050.00,
    lastPayoutDate: '2025-10-20T10:00:00Z',
    nextPayoutDate: '2025-11-10T10:00:00Z',
  },
  {
    userId: 'creator-4',
    available: 890.50,
    pending: 1500.00,
    escrowed: 2800.00,
    lifetime: 28740.50,
    totalWithdrawn: 23550.00,
    lastPayoutDate: '2025-10-22T10:00:00Z',
  },
  {
    userId: 'creator-5',
    available: 6780.00,
    pending: 5400.00,
    escrowed: 12000.00,
    lifetime: 127890.00,
    totalWithdrawn: 103710.00,
    lastPayoutDate: '2025-10-30T10:00:00Z',
    nextPayoutDate: '2025-11-20T10:00:00Z',
  },
];

// ===================================
// TRANSACTIONS
// ===================================

export const transactions: Transaction[] = [
  // Creator 1 - Jessica Williams - Recent transactions
  {
    id: 'txn-1',
    type: 'payment',
    amount: 2250.00,
    status: 'completed',
    description: 'Payment received for Glossier Beauty campaign',
    createdAt: '2025-10-28T14:30:00Z',
    completedAt: '2025-10-28T14:30:00Z',
    relatedTo: {
      type: 'campaign',
      id: 'campaign-1',
      title: 'Summer Skincare Launch',
    },
  },
  {
    id: 'txn-2',
    type: 'fee',
    amount: -250.00,
    status: 'completed',
    description: 'Platform fee (10%)',
    createdAt: '2025-10-28T14:30:00Z',
    completedAt: '2025-10-28T14:30:00Z',
    relatedTo: {
      type: 'campaign',
      id: 'campaign-1',
      title: 'Summer Skincare Launch',
    },
  },
  {
    id: 'txn-3',
    type: 'withdrawal',
    amount: -1500.00,
    status: 'completed',
    description: 'Withdrawal to PayPal (jessica.williams.payments@gmail.com)',
    createdAt: '2025-10-25T09:15:00Z',
    completedAt: '2025-10-25T11:45:00Z',
    relatedTo: {
      type: 'withdrawal',
      id: 'wd-1',
    },
  },
  {
    id: 'txn-4',
    type: 'fee',
    amount: -2.50,
    status: 'completed',
    description: 'Withdrawal processing fee',
    createdAt: '2025-10-25T09:15:00Z',
    completedAt: '2025-10-25T09:15:00Z',
    relatedTo: {
      type: 'withdrawal',
      id: 'wd-1',
    },
  },
  {
    id: 'txn-5',
    type: 'release',
    amount: 3150.00,
    status: 'completed',
    description: 'Escrowed funds released for FitFusion campaign',
    createdAt: '2025-10-20T16:00:00Z',
    completedAt: '2025-10-20T16:00:00Z',
    relatedTo: {
      type: 'campaign',
      id: 'campaign-3',
      title: 'Wellness Journey Series',
    },
  },
  {
    id: 'txn-6',
    type: 'fee',
    amount: -350.00,
    status: 'completed',
    description: 'Platform fee (10%)',
    createdAt: '2025-10-20T16:00:00Z',
    completedAt: '2025-10-20T16:00:00Z',
    relatedTo: {
      type: 'campaign',
      id: 'campaign-3',
      title: 'Wellness Journey Series',
    },
  },
  {
    id: 'txn-7',
    type: 'escrow',
    amount: 2500.00,
    status: 'completed',
    description: 'Payment escrowed for Urban Threads campaign',
    createdAt: '2025-10-18T10:00:00Z',
    completedAt: '2025-10-18T10:00:00Z',
    relatedTo: {
      type: 'campaign',
      id: 'campaign-4',
      title: 'Street Style Collection',
    },
  },
  {
    id: 'txn-8',
    type: 'withdrawal',
    amount: -2000.00,
    status: 'completed',
    description: 'Withdrawal to Chase Bank (****1234)',
    createdAt: '2025-10-15T08:20:00Z',
    completedAt: '2025-10-17T14:30:00Z',
    relatedTo: {
      type: 'withdrawal',
      id: 'wd-2',
    },
  },
  {
    id: 'txn-9',
    type: 'fee',
    amount: -2.50,
    status: 'completed',
    description: 'Withdrawal processing fee',
    createdAt: '2025-10-15T08:20:00Z',
    completedAt: '2025-10-15T08:20:00Z',
    relatedTo: {
      type: 'withdrawal',
      id: 'wd-2',
    },
  },
  {
    id: 'txn-10',
    type: 'payment',
    amount: 1800.00,
    status: 'completed',
    description: 'Payment received for Glossier Beauty collaboration',
    createdAt: '2025-10-10T12:00:00Z',
    completedAt: '2025-10-10T12:00:00Z',
    relatedTo: {
      type: 'campaign',
      id: 'campaign-1',
      title: 'Summer Skincare Launch',
    },
  },
  {
    id: 'txn-11',
    type: 'fee',
    amount: -200.00,
    status: 'completed',
    description: 'Platform fee (10%)',
    createdAt: '2025-10-10T12:00:00Z',
    completedAt: '2025-10-10T12:00:00Z',
  },

  // Creator 2 - Tom Rodriguez - Tech campaigns
  {
    id: 'txn-12',
    type: 'payment',
    amount: 4500.00,
    status: 'completed',
    description: 'Payment received for TechFlow campaign',
    createdAt: '2025-10-29T15:00:00Z',
    completedAt: '2025-10-29T15:00:00Z',
    relatedTo: {
      type: 'campaign',
      id: 'campaign-2',
      title: 'TechFlow Product Launch',
    },
  },
  {
    id: 'txn-13',
    type: 'fee',
    amount: -500.00,
    status: 'completed',
    description: 'Platform fee (10%)',
    createdAt: '2025-10-29T15:00:00Z',
    completedAt: '2025-10-29T15:00:00Z',
  },
  {
    id: 'txn-14',
    type: 'withdrawal',
    amount: -3000.00,
    status: 'completed',
    description: 'Withdrawal to Visa card (****4242)',
    createdAt: '2025-10-28T10:30:00Z',
    completedAt: '2025-10-28T12:00:00Z',
    relatedTo: {
      type: 'withdrawal',
      id: 'wd-3',
    },
  },
  {
    id: 'txn-15',
    type: 'fee',
    amount: -2.50,
    status: 'completed',
    description: 'Withdrawal processing fee',
    createdAt: '2025-10-28T10:30:00Z',
    completedAt: '2025-10-28T10:30:00Z',
  },
  {
    id: 'txn-16',
    type: 'escrow',
    amount: 5000.00,
    status: 'completed',
    description: 'Payment escrowed for TechFlow Series',
    createdAt: '2025-10-25T09:00:00Z',
    completedAt: '2025-10-25T09:00:00Z',
    relatedTo: {
      type: 'campaign',
      id: 'campaign-2',
      title: 'TechFlow Product Launch',
    },
  },

  // Creator 3 - Sophia Anderson - Fitness
  {
    id: 'txn-17',
    type: 'release',
    amount: 2790.00,
    status: 'completed',
    description: 'Escrowed funds released for FitFusion campaign',
    createdAt: '2025-10-26T14:00:00Z',
    completedAt: '2025-10-26T14:00:00Z',
    relatedTo: {
      type: 'campaign',
      id: 'campaign-3',
      title: 'Wellness Journey Series',
    },
  },
  {
    id: 'txn-18',
    type: 'fee',
    amount: -310.00,
    status: 'completed',
    description: 'Platform fee (10%)',
    createdAt: '2025-10-26T14:00:00Z',
    completedAt: '2025-10-26T14:00:00Z',
  },
  {
    id: 'txn-19',
    type: 'withdrawal',
    amount: -1800.00,
    status: 'processing',
    description: 'Withdrawal to Bank of America (****9876)',
    createdAt: '2025-11-01T11:20:00Z',
    relatedTo: {
      type: 'withdrawal',
      id: 'wd-4',
    },
  },
  {
    id: 'txn-20',
    type: 'fee',
    amount: -2.50,
    status: 'completed',
    description: 'Withdrawal processing fee',
    createdAt: '2025-11-01T11:20:00Z',
    completedAt: '2025-11-01T11:20:00Z',
  },

  // Creator 4 - Olivia Parker
  {
    id: 'txn-21',
    type: 'payment',
    amount: 1350.00,
    status: 'completed',
    description: 'Payment received for Glossier Beauty campaign',
    createdAt: '2025-10-24T10:00:00Z',
    completedAt: '2025-10-24T10:00:00Z',
    relatedTo: {
      type: 'campaign',
      id: 'campaign-1',
      title: 'Summer Skincare Launch',
    },
  },
  {
    id: 'txn-22',
    type: 'fee',
    amount: -150.00,
    status: 'completed',
    description: 'Platform fee (10%)',
    createdAt: '2025-10-24T10:00:00Z',
    completedAt: '2025-10-24T10:00:00Z',
  },
  {
    id: 'txn-23',
    type: 'escrow',
    amount: 1500.00,
    status: 'pending',
    description: 'Payment being escrowed for TechFlow campaign',
    createdAt: '2025-11-02T09:00:00Z',
  },

  // Creator 5 - Marcus Thompson - Gaming
  {
    id: 'txn-24',
    type: 'payment',
    amount: 6120.00,
    status: 'completed',
    description: 'Payment received for gaming campaign',
    createdAt: '2025-10-30T16:00:00Z',
    completedAt: '2025-10-30T16:00:00Z',
    relatedTo: {
      type: 'campaign',
      id: 'campaign-5',
      title: 'Gaming Gear Review',
    },
  },
  {
    id: 'txn-25',
    type: 'fee',
    amount: -680.00,
    status: 'completed',
    description: 'Platform fee (10%)',
    createdAt: '2025-10-30T16:00:00Z',
    completedAt: '2025-10-30T16:00:00Z',
  },
  {
    id: 'txn-26',
    type: 'withdrawal',
    amount: -5000.00,
    status: 'completed',
    description: 'Withdrawal to Mastercard (****5555)',
    createdAt: '2025-10-27T13:00:00Z',
    completedAt: '2025-10-27T14:30:00Z',
    relatedTo: {
      type: 'withdrawal',
      id: 'wd-5',
    },
  },
  {
    id: 'txn-27',
    type: 'fee',
    amount: -2.50,
    status: 'completed',
    description: 'Withdrawal processing fee',
    createdAt: '2025-10-27T13:00:00Z',
    completedAt: '2025-10-27T13:00:00Z',
  },

  // Additional historical transactions for Creator 1
  {
    id: 'txn-28',
    type: 'payment',
    amount: 2700.00,
    status: 'completed',
    description: 'Payment received for beauty collaboration',
    createdAt: '2025-09-15T10:00:00Z',
    completedAt: '2025-09-15T10:00:00Z',
  },
  {
    id: 'txn-29',
    type: 'withdrawal',
    amount: -2500.00,
    status: 'completed',
    description: 'Withdrawal to PayPal',
    createdAt: '2025-09-10T09:00:00Z',
    completedAt: '2025-09-10T10:30:00Z',
  },
  {
    id: 'txn-30',
    type: 'payment',
    amount: 3200.00,
    status: 'completed',
    description: 'Payment received for sponsored content',
    createdAt: '2025-08-20T14:00:00Z',
    completedAt: '2025-08-20T14:00:00Z',
  },
];

// ===================================
// WITHDRAWAL REQUESTS
// ===================================

export const withdrawalRequests: WithdrawalRequest[] = [
  {
    id: 'wd-1',
    userId: 'creator-1',
    amount: 1500.00,
    paymentMethodId: 'pm-1',
    status: 'completed',
    requestedAt: '2025-10-25T09:15:00Z',
    processedAt: '2025-10-25T09:30:00Z',
    completedAt: '2025-10-25T11:45:00Z',
    transactionId: 'txn-3',
    processingFee: 2.50,
    netAmount: 1497.50,
  },
  {
    id: 'wd-2',
    userId: 'creator-1',
    amount: 2000.00,
    paymentMethodId: 'pm-2',
    status: 'completed',
    requestedAt: '2025-10-15T08:20:00Z',
    processedAt: '2025-10-15T10:00:00Z',
    completedAt: '2025-10-17T14:30:00Z',
    estimatedArrival: '2025-10-20T00:00:00Z',
    transactionId: 'txn-8',
    processingFee: 2.50,
    netAmount: 1997.50,
  },
  {
    id: 'wd-3',
    userId: 'creator-2',
    amount: 3000.00,
    paymentMethodId: 'pm-3',
    status: 'completed',
    requestedAt: '2025-10-28T10:30:00Z',
    processedAt: '2025-10-28T11:00:00Z',
    completedAt: '2025-10-28T12:00:00Z',
    transactionId: 'txn-14',
    processingFee: 2.50,
    netAmount: 2997.50,
  },
  {
    id: 'wd-4',
    userId: 'creator-3',
    amount: 1800.00,
    paymentMethodId: 'pm-5',
    status: 'processing',
    requestedAt: '2025-11-01T11:20:00Z',
    processedAt: '2025-11-01T12:00:00Z',
    estimatedArrival: '2025-11-06T00:00:00Z',
    transactionId: 'txn-19',
    processingFee: 2.50,
    netAmount: 1797.50,
  },
  {
    id: 'wd-5',
    userId: 'creator-5',
    amount: 5000.00,
    paymentMethodId: 'pm-7',
    status: 'completed',
    requestedAt: '2025-10-27T13:00:00Z',
    processedAt: '2025-10-27T13:30:00Z',
    completedAt: '2025-10-27T14:30:00Z',
    transactionId: 'txn-26',
    processingFee: 2.50,
    netAmount: 4997.50,
  },
  {
    id: 'wd-6',
    userId: 'creator-1',
    amount: 1200.00,
    paymentMethodId: 'pm-1',
    status: 'pending',
    requestedAt: '2025-11-03T14:00:00Z',
    processingFee: 2.50,
    netAmount: 1197.50,
  },
  {
    id: 'wd-7',
    userId: 'creator-2',
    amount: 800.00,
    paymentMethodId: 'pm-4',
    status: 'failed',
    requestedAt: '2025-10-20T16:00:00Z',
    processedAt: '2025-10-20T17:00:00Z',
    failedReason: 'Insufficient funds in account',
    processingFee: 2.50,
    netAmount: 797.50,
  },
  {
    id: 'wd-8',
    userId: 'creator-3',
    amount: 2500.00,
    paymentMethodId: 'pm-5',
    status: 'completed',
    requestedAt: '2025-09-25T10:00:00Z',
    processedAt: '2025-09-25T11:00:00Z',
    completedAt: '2025-09-28T15:00:00Z',
    estimatedArrival: '2025-09-30T00:00:00Z',
    processingFee: 2.50,
    netAmount: 2497.50,
  },
];

export const getConversationsByUserId = (userId: string, role: 'brand' | 'creator') => {
  if (role === 'brand') {
    return conversations.filter((c) => c.brandId === userId);
  }
  return conversations.filter((c) => c.creatorId === userId);
};

export const getMessagesByConversationId = (conversationId: string) => {
  return messages.filter((m) => m.conversationId === conversationId);
};

export const getConversationById = (id: string) => {
  return conversations.find((c) => c.id === id);
};

// Payment helper functions
export const getPaymentMethodsByUserId = (userId: string) => {
  return paymentMethods.filter((pm) => pm.userId === userId);
};

export const getBalanceByUserId = (userId: string) => {
  return creatorBalances.find((b) => b.userId === userId);
};

export const getTransactionsByUserId = (userId: string) => {
  // Get transactions based on campaign/collaboration relationships
  const userTransactions = transactions.filter((t) => {
    // For now, we'll filter by checking if transaction IDs match patterns
    // In a real app, this would join with collaborations table
    return t.id.startsWith('txn-');
  });
  return userTransactions;
};

export const getWithdrawalsByUserId = (userId: string) => {
  return withdrawalRequests.filter((wd) => wd.userId === userId);
};

export const getPaymentMethodById = (id: string) => {
  return paymentMethods.find((pm) => pm.id === id);
};

// Mock local storage helpers
export const mockLocalStorage = {
  getItem: (key: string): string | null => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(key);
  },
  setItem: (key: string, value: string): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(key, value);
  },
  removeItem: (key: string): void => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(key);
  },
};
