'use client';

import { useState } from 'react';
import { useAuth } from '@/app/_providers/auth-provider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import {
  User,
  Briefcase,
  Bell,
  Lock,
  Upload,
  Instagram,
  Twitter,
  Youtube,
  Music,
  Check,
  X,
  Plus,
  Pencil,
  Trash2,
  DollarSign,
  MapPin,
  LogOut,
  AlertTriangle,
} from 'lucide-react';
import { platforms, categories } from '@/app/_lib/constants';
import type { Platform, SocialAccount, Category } from '@/app/_lib/types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type PortfolioItem = {
  id: string;
  title: string;
  platform: Platform;
  url: string;
  views: number;
  engagement: number;
  thumbnail: string;
};

type PricingRate = {
  platform: Platform;
  postRate: number;
  storyRate: number;
  videoRate: number;
};

export default function CreatorSettingsPage() {
  const { user, updateUser, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [isSaving, setIsSaving] = useState(false);
  const [savedMessage, setSavedMessage] = useState(false);

  // Profile data
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: user?.creatorProfile?.bio || '',
    location: user?.creatorProfile?.location || '',
    niches: user?.creatorProfile?.niche || [],
  });

  // Portfolio data
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>([
    {
      id: '1',
      title: 'Summer Fashion Lookbook 2024',
      platform: 'instagram',
      url: 'https://instagram.com/p/example1',
      views: 125000,
      engagement: 8.5,
      thumbnail: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=400&fit=crop',
    },
    {
      id: '2',
      title: 'Skincare Routine Reveal',
      platform: 'tiktok',
      url: 'https://tiktok.com/@example/video/2',
      views: 850000,
      engagement: 12.3,
      thumbnail: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=400&fit=crop',
    },
    {
      id: '3',
      title: 'Day in My Life Vlog',
      platform: 'youtube',
      url: 'https://youtube.com/watch?v=example3',
      views: 45000,
      engagement: 6.8,
      thumbnail: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=400&h=400&fit=crop',
    },
  ]);
  const [isPortfolioDialogOpen, setIsPortfolioDialogOpen] = useState(false);
  const [editingPortfolio, setEditingPortfolio] = useState<PortfolioItem | null>(null);
  const [newPortfolioItem, setNewPortfolioItem] = useState<Partial<PortfolioItem>>({
    title: '',
    platform: 'instagram',
    url: '',
    views: 0,
    engagement: 0,
  });

  // Social accounts
  const [socialAccounts, setSocialAccounts] = useState(
    user?.creatorProfile?.socialAccounts || []
  );

  // Pricing rates
  const [pricingRates, setPricingRates] = useState<PricingRate[]>([
    { platform: 'instagram', postRate: 2500, storyRate: 1000, videoRate: 3500 },
    { platform: 'tiktok', postRate: 0, storyRate: 0, videoRate: 3000 },
    { platform: 'youtube', postRate: 0, storyRate: 0, videoRate: 5000 },
    { platform: 'twitter', postRate: 800, storyRate: 0, videoRate: 0 },
  ]);

  // Notifications
  const [notificationSettings, setNotificationSettings] = useState({
    emailCampaignMatches: true,
    emailApplicationUpdates: true,
    emailMessages: true,
    emailPayments: true,
    pushCampaignMatches: true,
    pushApplicationUpdates: true,
    pushMessages: true,
    pushPayments: false,
  });

  // Security
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleSaveProfile = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    updateUser({
      name: profileData.name,
      email: profileData.email,
      creatorProfile: {
        portfolio: [],
        socialAccounts: [],
        pricing: [],
        ...user?.creatorProfile,
        bio: profileData.bio,
        location: profileData.location,
        niche: profileData.niches,
      },
    });

    setIsSaving(false);
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 3000);
  };

  const handleSavePortfolio = () => {
    if (editingPortfolio) {
      setPortfolioItems((prev) =>
        prev.map((item) =>
          item.id === editingPortfolio.id
            ? { ...item, ...newPortfolioItem }
            : item
        )
      );
    } else {
      const newItem: PortfolioItem = {
        id: Date.now().toString(),
        title: newPortfolioItem.title || '',
        platform: newPortfolioItem.platform || 'instagram',
        url: newPortfolioItem.url || '',
        views: newPortfolioItem.views || 0,
        engagement: newPortfolioItem.engagement || 0,
        thumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=400&fit=crop',
      };
      setPortfolioItems((prev) => [...prev, newItem]);
    }
    setIsPortfolioDialogOpen(false);
    setEditingPortfolio(null);
    setNewPortfolioItem({
      title: '',
      platform: 'instagram',
      url: '',
      views: 0,
      engagement: 0,
    });
  };

  const handleDeletePortfolio = (id: string) => {
    setPortfolioItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleEditPortfolio = (item: PortfolioItem) => {
    setEditingPortfolio(item);
    setNewPortfolioItem(item);
    setIsPortfolioDialogOpen(true);
  };

  const handleConnectSocial = (platform: Platform) => {
    // Simulate OAuth connection
    const newAccount: SocialAccount = {
      platform,
      handle: `@demo_${platform}`,
      followers: Math.floor(Math.random() * 500000) + 50000,
      engagementRate: Math.floor(Math.random() * 8) + 3,
      verified: false,
      connectedAt: new Date().toISOString(),
    };

    setSocialAccounts((prev) => [...prev, newAccount]);
  };

  const handleDisconnectSocial = (platform: Platform) => {
    setSocialAccounts((prev) => prev.filter((acc) => acc.platform !== platform));
  };

  const isSocialConnected = (platform: Platform) => {
    return socialAccounts.some((acc) => acc.platform === platform);
  };

  const getSocialAccount = (platform: Platform) => {
    return socialAccounts.find((acc) => acc.platform === platform);
  };

  const handleSavePricing = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 3000);
  };

  const handleSaveNotifications = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 3000);
  };

  const handleChangePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 3000);
  };

  const toggleNiche = (niche: Category) => {
    setProfileData((prev) => ({
      ...prev,
      niches: prev.niches.includes(niche)
        ? prev.niches.filter((n) => n !== niche)
        : [...prev.niches, niche],
    }));
  };

  const getPlatformIcon = (platform: Platform) => {
    switch (platform) {
      case 'instagram':
        return <Instagram className="h-4 w-4" />;
      case 'tiktok':
        return <Music className="h-4 w-4" />;
      case 'youtube':
        return <Youtube className="h-4 w-4" />;
      case 'twitter':
        return <Twitter className="h-4 w-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground">
            Manage your account settings and preferences
          </p>
        </div>
        {savedMessage && (
          <div className="flex items-center gap-2 rounded-lg bg-green-50 dark:bg-green-950 px-4 py-2 text-green-700 dark:text-green-300">
            <Check className="h-4 w-4" />
            <span className="text-sm font-medium">Changes saved successfully</span>
          </div>
        )}
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList>
          <TabsTrigger value="profile" className="gap-2">
            <User className="h-4 w-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="portfolio" className="gap-2">
            <Briefcase className="h-4 w-4" />
            Portfolio
          </TabsTrigger>
          <TabsTrigger value="social" className="gap-2">
            <Instagram className="h-4 w-4" />
            Social Accounts
          </TabsTrigger>
          <TabsTrigger value="pricing" className="gap-2">
            <DollarSign className="h-4 w-4" />
            Pricing
          </TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2">
            <Bell className="h-4 w-4" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="security" className="gap-2">
            <Lock className="h-4 w-4" />
            Security
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>
                Update your personal information and preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <div className="h-24 w-24 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-3xl font-bold">
                    {profileData.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="absolute bottom-0 right-0 h-8 w-8 rounded-full p-0"
                  >
                    <Upload className="h-4 w-4" />
                  </Button>
                </div>
                <div>
                  <h3 className="font-semibold">{profileData.name}</h3>
                  <p className="text-sm text-muted-foreground">Creator Account</p>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={profileData.name}
                    onChange={(e) =>
                      setProfileData((prev) => ({ ...prev, name: e.target.value }))
                    }
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profileData.email}
                    onChange={(e) =>
                      setProfileData((prev) => ({ ...prev, email: e.target.value }))
                    }
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    rows={4}
                    placeholder="Tell brands about yourself..."
                    value={profileData.bio}
                    onChange={(e) =>
                      setProfileData((prev) => ({ ...prev, bio: e.target.value }))
                    }
                  />
                  <p className="text-sm text-muted-foreground">
                    {profileData.bio.length}/500 characters
                  </p>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="location">
                    <MapPin className="inline h-4 w-4 mr-1" />
                    Location
                  </Label>
                  <Input
                    id="location"
                    placeholder="Los Angeles, CA"
                    value={profileData.location}
                    onChange={(e) =>
                      setProfileData((prev) => ({ ...prev, location: e.target.value }))
                    }
                  />
                </div>

                <div className="grid gap-2">
                  <Label>Content Niches</Label>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                      <Badge
                        key={category.value}
                        variant={
                          profileData.niches.includes(category.value)
                            ? 'default'
                            : 'outline'
                        }
                        className="cursor-pointer"
                        onClick={() => toggleNiche(category.value)}
                      >
                        {category.label}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <Button onClick={handleSaveProfile} disabled={isSaving}>
                {isSaving ? 'Saving...' : 'Save Changes'}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Portfolio Tab */}
        <TabsContent value="portfolio" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Portfolio</CardTitle>
                  <CardDescription>
                    Showcase your best content to attract brands
                  </CardDescription>
                </div>
                <Button onClick={() => setIsPortfolioDialogOpen(true)} className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add Item
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {portfolioItems.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-4">
                      <div className="flex gap-4">
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          className="h-20 w-20 rounded-lg object-cover"
                        />
                        <div className="flex-1 space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-semibold line-clamp-2">{item.title}</h4>
                            <div className="flex gap-1">
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-8 w-8 p-0"
                                onClick={() => handleEditPortfolio(item)}
                              >
                                <Pencil className="h-3 w-3" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-8 w-8 p-0 text-destructive"
                                onClick={() => handleDeletePortfolio(item.id)}
                              >
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {getPlatformIcon(item.platform)}
                            <span className="text-xs text-muted-foreground capitalize">
                              {item.platform}
                            </span>
                          </div>
                          <div className="flex gap-4 text-sm">
                            <span className="text-muted-foreground">
                              {item.views.toLocaleString()} views
                            </span>
                            <span className="text-muted-foreground">
                              {item.engagement}% engagement
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Social Accounts Tab */}
        <TabsContent value="social" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Connected Accounts</CardTitle>
              <CardDescription>
                Link your social media accounts to verify your reach
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {platforms.map((platform) => {
                const isConnected = isSocialConnected(platform.value);
                const account = getSocialAccount(platform.value);

                return (
                  <div
                    key={platform.value}
                    className="flex items-center justify-between rounded-lg border p-4"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-lg"
                        style={{ backgroundColor: platform.color + '20' }}
                      >
                        {getPlatformIcon(platform.value)}
                      </div>
                      <div>
                        <h4 className="font-semibold capitalize">{platform.label}</h4>
                        {isConnected && account ? (
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{account.handle}</span>
                            <span>•</span>
                            <span>{account.followers.toLocaleString()} followers</span>
                            <span>•</span>
                            <span>{account.engagementRate}% engagement</span>
                          </div>
                        ) : (
                          <p className="text-sm text-muted-foreground">Not connected</p>
                        )}
                      </div>
                    </div>
                    {isConnected ? (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDisconnectSocial(platform.value)}
                        className="gap-2 text-destructive hover:text-destructive"
                      >
                        <X className="h-4 w-4" />
                        Disconnect
                      </Button>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleConnectSocial(platform.value)}
                        className="gap-2"
                      >
                        <Check className="h-4 w-4" />
                        Connect
                      </Button>
                    )}
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Pricing Tab */}
        <TabsContent value="pricing" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Pricing Rates</CardTitle>
              <CardDescription>
                Set your rates for different platforms and content types
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {pricingRates.map((rate) => (
                <div key={rate.platform} className="space-y-4 rounded-lg border p-4">
                  <div className="flex items-center gap-3">
                    {getPlatformIcon(rate.platform)}
                    <h4 className="font-semibold capitalize">{rate.platform}</h4>
                  </div>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="grid gap-2">
                      <Label htmlFor={`${rate.platform}-post`}>Post Rate</Label>
                      <Input
                        id={`${rate.platform}-post`}
                        type="number"
                        value={rate.postRate}
                        onChange={(e) =>
                          setPricingRates((prev) =>
                            prev.map((r) =>
                              r.platform === rate.platform
                                ? { ...r, postRate: Number(e.target.value) }
                                : r
                            )
                          )
                        }
                        placeholder="0"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor={`${rate.platform}-story`}>Story Rate</Label>
                      <Input
                        id={`${rate.platform}-story`}
                        type="number"
                        value={rate.storyRate}
                        onChange={(e) =>
                          setPricingRates((prev) =>
                            prev.map((r) =>
                              r.platform === rate.platform
                                ? { ...r, storyRate: Number(e.target.value) }
                                : r
                            )
                          )
                        }
                        placeholder="0"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor={`${rate.platform}-video`}>Video Rate</Label>
                      <Input
                        id={`${rate.platform}-video`}
                        type="number"
                        value={rate.videoRate}
                        onChange={(e) =>
                          setPricingRates((prev) =>
                            prev.map((r) =>
                              r.platform === rate.platform
                                ? { ...r, videoRate: Number(e.target.value) }
                                : r
                            )
                          )
                        }
                        placeholder="0"
                      />
                    </div>
                  </div>
                </div>
              ))}

              <Button onClick={handleSavePricing} disabled={isSaving}>
                {isSaving ? 'Saving...' : 'Save Pricing'}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Email Notifications</CardTitle>
              <CardDescription>
                Choose what updates you want to receive via email
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Campaign Matches</p>
                  <p className="text-sm text-muted-foreground">
                    Get notified about campaigns matching your profile
                  </p>
                </div>
                <Switch
                  checked={notificationSettings.emailCampaignMatches}
                  onCheckedChange={(checked) =>
                    setNotificationSettings((prev) => ({
                      ...prev,
                      emailCampaignMatches: checked,
                    }))
                  }
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Application Updates</p>
                  <p className="text-sm text-muted-foreground">
                    Updates on your campaign applications
                  </p>
                </div>
                <Switch
                  checked={notificationSettings.emailApplicationUpdates}
                  onCheckedChange={(checked) =>
                    setNotificationSettings((prev) => ({
                      ...prev,
                      emailApplicationUpdates: checked,
                    }))
                  }
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Messages</p>
                  <p className="text-sm text-muted-foreground">
                    New messages from brands
                  </p>
                </div>
                <Switch
                  checked={notificationSettings.emailMessages}
                  onCheckedChange={(checked) =>
                    setNotificationSettings((prev) => ({
                      ...prev,
                      emailMessages: checked,
                    }))
                  }
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Payments</p>
                  <p className="text-sm text-muted-foreground">
                    Payment confirmations and updates
                  </p>
                </div>
                <Switch
                  checked={notificationSettings.emailPayments}
                  onCheckedChange={(checked) =>
                    setNotificationSettings((prev) => ({
                      ...prev,
                      emailPayments: checked,
                    }))
                  }
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Push Notifications</CardTitle>
              <CardDescription>
                Real-time notifications for important updates
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Campaign Matches</p>
                  <p className="text-sm text-muted-foreground">
                    Instant alerts for new matching campaigns
                  </p>
                </div>
                <Switch
                  checked={notificationSettings.pushCampaignMatches}
                  onCheckedChange={(checked) =>
                    setNotificationSettings((prev) => ({
                      ...prev,
                      pushCampaignMatches: checked,
                    }))
                  }
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Application Updates</p>
                  <p className="text-sm text-muted-foreground">
                    Updates on your campaign applications
                  </p>
                </div>
                <Switch
                  checked={notificationSettings.pushApplicationUpdates}
                  onCheckedChange={(checked) =>
                    setNotificationSettings((prev) => ({
                      ...prev,
                      pushApplicationUpdates: checked,
                    }))
                  }
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Messages</p>
                  <p className="text-sm text-muted-foreground">
                    New messages from brands
                  </p>
                </div>
                <Switch
                  checked={notificationSettings.pushMessages}
                  onCheckedChange={(checked) =>
                    setNotificationSettings((prev) => ({
                      ...prev,
                      pushMessages: checked,
                    }))
                  }
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Payments</p>
                  <p className="text-sm text-muted-foreground">
                    Payment confirmations and updates
                  </p>
                </div>
                <Switch
                  checked={notificationSettings.pushPayments}
                  onCheckedChange={(checked) =>
                    setNotificationSettings((prev) => ({
                      ...prev,
                      pushPayments: checked,
                    }))
                  }
                />
              </div>
            </CardContent>
          </Card>

          <Button onClick={handleSaveNotifications} disabled={isSaving}>
            {isSaving ? 'Saving...' : 'Save Preferences'}
          </Button>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Change Password</CardTitle>
              <CardDescription>
                Update your password to keep your account secure
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="current-password">Current Password</Label>
                <Input
                  id="current-password"
                  type="password"
                  value={passwordData.currentPassword}
                  onChange={(e) =>
                    setPasswordData((prev) => ({
                      ...prev,
                      currentPassword: e.target.value,
                    }))
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="new-password">New Password</Label>
                <Input
                  id="new-password"
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(e) =>
                    setPasswordData((prev) => ({
                      ...prev,
                      newPassword: e.target.value,
                    }))
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="confirm-password">Confirm New Password</Label>
                <Input
                  id="confirm-password"
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={(e) =>
                    setPasswordData((prev) => ({
                      ...prev,
                      confirmPassword: e.target.value,
                    }))
                  }
                />
              </div>
              <Button onClick={handleChangePassword} disabled={isSaving}>
                {isSaving ? 'Updating...' : 'Update Password'}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Account Actions</CardTitle>
              <CardDescription>Manage your account</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                  <p className="font-medium">Logout</p>
                  <p className="text-sm text-muted-foreground">
                    Sign out of your account
                  </p>
                </div>
                <Button variant="outline" onClick={logout} className="gap-2">
                  <LogOut className="h-4 w-4" />
                  Logout
                </Button>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-destructive/50 bg-destructive/5 p-4">
                <div>
                  <p className="font-medium text-destructive">Delete Account</p>
                  <p className="text-sm text-muted-foreground">
                    Permanently delete your account and all data
                  </p>
                </div>
                <Button variant="destructive" className="gap-2">
                  <AlertTriangle className="h-4 w-4" />
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Portfolio Dialog */}
      <Dialog open={isPortfolioDialogOpen} onOpenChange={setIsPortfolioDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingPortfolio ? 'Edit Portfolio Item' : 'Add Portfolio Item'}
            </DialogTitle>
            <DialogDescription>
              Showcase your best content to attract more brands
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="portfolio-title">Title</Label>
              <Input
                id="portfolio-title"
                value={newPortfolioItem.title}
                onChange={(e) =>
                  setNewPortfolioItem((prev) => ({ ...prev, title: e.target.value }))
                }
                placeholder="e.g., Summer Fashion Lookbook 2024"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="portfolio-platform">Platform</Label>
              <Select
                value={newPortfolioItem.platform}
                onValueChange={(value) =>
                  setNewPortfolioItem((prev) => ({
                    ...prev,
                    platform: value as Platform,
                  }))
                }
              >
                <SelectTrigger id="portfolio-platform">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {platforms.map((platform) => (
                    <SelectItem key={platform.value} value={platform.value}>
                      <div className="flex items-center gap-2">
                        {getPlatformIcon(platform.value)}
                        {platform.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="portfolio-url">URL</Label>
              <Input
                id="portfolio-url"
                value={newPortfolioItem.url}
                onChange={(e) =>
                  setNewPortfolioItem((prev) => ({ ...prev, url: e.target.value }))
                }
                placeholder="https://..."
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="portfolio-views">Views</Label>
                <Input
                  id="portfolio-views"
                  type="number"
                  value={newPortfolioItem.views}
                  onChange={(e) =>
                    setNewPortfolioItem((prev) => ({
                      ...prev,
                      views: Number(e.target.value),
                    }))
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="portfolio-engagement">Engagement %</Label>
                <Input
                  id="portfolio-engagement"
                  type="number"
                  step="0.1"
                  value={newPortfolioItem.engagement}
                  onChange={(e) =>
                    setNewPortfolioItem((prev) => ({
                      ...prev,
                      engagement: Number(e.target.value),
                    }))
                  }
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsPortfolioDialogOpen(false);
                setEditingPortfolio(null);
                setNewPortfolioItem({
                  title: '',
                  platform: 'instagram',
                  url: '',
                  views: 0,
                  engagement: 0,
                });
              }}
            >
              Cancel
            </Button>
            <Button onClick={handleSavePortfolio}>
              {editingPortfolio ? 'Save Changes' : 'Add Item'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
