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
