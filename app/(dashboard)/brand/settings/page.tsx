'use client';

import { useState } from 'react';
import { useAuth } from '@/app/_providers/auth-provider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { UserAvatar } from '@/app/_components/user-avatar';
import { CATEGORIES } from '@/app/_lib/constants';
import {
  User,
  Building2,
  CreditCard,
  Bell,
  Shield,
  LogOut,
  Save,
  CheckCircle,
  Upload,
} from 'lucide-react';
import { Category } from '@/app/_lib/types';

export default function BrandSettingsPage() {
  const { user, updateUser, logout } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const [savedMessage, setSavedMessage] = useState(false);

  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    businessName: user?.brandProfile?.businessName || '',
    website: user?.brandProfile?.website || '',
    category: user?.brandProfile?.category || 'lifestyle',
    description: user?.brandProfile?.description || '',
    instagram: user?.brandProfile?.socialHandles?.instagram || '',
    twitter: user?.brandProfile?.socialHandles?.twitter || '',
    facebook: user?.brandProfile?.socialHandles?.facebook || '',
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailApplications: true,
    emailMessages: true,
    emailCampaigns: true,
    pushApplications: true,
    pushMessages: true,
  });

  const handleSaveProfile = async () => {
    setIsSaving(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    updateUser({
      name: profileData.name,
      email: profileData.email,
      brandProfile: {
        ...user?.brandProfile!,
        businessName: profileData.businessName,
        website: profileData.website,
        category: profileData.category as any,
        description: profileData.description,
        socialHandles: {
          instagram: profileData.instagram,
          twitter: profileData.twitter,
          facebook: profileData.facebook,
        },
      },
    });

    setIsSaving(false);
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 3000);
  };

  const handleLogout = () => {
    logout();
    window.location.href = '/auth/login';
  };

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account and preferences</p>
      </div>

      {/* Saved Message */}
      {savedMessage && (
        <div className="p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900 rounded-lg flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <p className="text-sm text-green-900 dark:text-green-100">Settings saved successfully!</p>
        </div>
      )}

      {/* Tabs */}
      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="profile">
            <User className="w-4 h-4 mr-2" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="business">
            <Building2 className="w-4 h-4 mr-2" />
            Business
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="w-4 h-4 mr-2" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="security">
            <Shield className="w-4 h-4 mr-2" />
            Security
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Update your personal details and avatar</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Avatar */}
              <div className="flex items-center gap-6">
                <UserAvatar user={user} size="xl" />
                <div className="flex-1">
                  <Button variant="outline" size="sm">
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Photo
                  </Button>
                  <p className="text-xs text-muted-foreground mt-2">
                    JPG, PNG or GIF. Max size 2MB.
                  </p>
                </div>
              </div>

              <Separator />

              {/* Name */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={profileData.name}
                    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSaveProfile} disabled={isSaving}>
                  {isSaving ? (
                    'Saving...'
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Business Tab */}
        <TabsContent value="business" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Business Information</CardTitle>
              <CardDescription>Manage your business profile and branding</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Business Name */}
              <div className="space-y-2">
                <Label htmlFor="businessName">Business Name</Label>
                <Input
                  id="businessName"
                  value={profileData.businessName}
                  onChange={(e) =>
                    setProfileData({ ...profileData, businessName: e.target.value })
                  }
                />
              </div>

              {/* Category */}
              <div className="space-y-2">
                <Label htmlFor="category">Industry Category</Label>
                <Select
                  value={profileData.category}
                  onValueChange={(value) => setProfileData({ ...profileData, category: value as Category })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {cat.icon} {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Website */}
              <div className="space-y-2">
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  type="url"
                  placeholder="https://example.com"
                  value={profileData.website}
                  onChange={(e) => setProfileData({ ...profileData, website: e.target.value })}
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Business Description</Label>
                <Textarea
                  id="description"
                  rows={4}
                  placeholder="Tell creators about your brand..."
                  value={profileData.description}
                  onChange={(e) =>
                    setProfileData({ ...profileData, description: e.target.value })
                  }
                />
              </div>

              <Separator />

              {/* Social Handles */}
              <div className="space-y-4">
                <Label>Social Media Handles</Label>

                <div className="space-y-2">
                  <Label htmlFor="instagram" className="text-sm text-muted-foreground">
                    Instagram
                  </Label>
                  <div className="flex gap-2">
                    <span className="flex items-center justify-center w-10 h-10 rounded-lg border bg-muted text-muted-foreground">
                      @
                    </span>
                    <Input
                      id="instagram"
                      placeholder="yourhandle"
                      value={profileData.instagram}
                      onChange={(e) =>
                        setProfileData({ ...profileData, instagram: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="twitter" className="text-sm text-muted-foreground">
                    Twitter
                  </Label>
                  <div className="flex gap-2">
                    <span className="flex items-center justify-center w-10 h-10 rounded-lg border bg-muted text-muted-foreground">
                      @
                    </span>
                    <Input
                      id="twitter"
                      placeholder="yourhandle"
                      value={profileData.twitter}
                      onChange={(e) =>
                        setProfileData({ ...profileData, twitter: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="facebook" className="text-sm text-muted-foreground">
                    Facebook
                  </Label>
                  <Input
                    id="facebook"
                    placeholder="Page name or URL"
                    value={profileData.facebook}
                    onChange={(e) =>
                      setProfileData({ ...profileData, facebook: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* Verification Status */}
              {user.brandProfile?.verified && (
                <div className="p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900 rounded-lg">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="text-sm font-medium text-green-900 dark:text-green-100">
                        Verified Business
                      </p>
                      <p className="text-xs text-green-700 dark:text-green-300">
                        Your business has been verified
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-end">
                <Button onClick={handleSaveProfile} disabled={isSaving}>
                  {isSaving ? (
                    'Saving...'
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Payment Methods */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Payment Methods
              </CardTitle>
              <CardDescription>Manage your payment methods for campaigns</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg border">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-400 rounded flex items-center justify-center text-white text-xs font-bold">
                    VISA
                  </div>
                  <div>
                    <p className="text-sm font-medium">•••• •••• •••• 4242</p>
                    <p className="text-xs text-muted-foreground">Expires 12/25</p>
                  </div>
                </div>
                <Badge variant="secondary">Default</Badge>
              </div>

              <Button variant="outline" className="w-full">
                Add Payment Method
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Choose how you want to be notified</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="text-sm font-medium">Email Notifications</h4>

                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <Label htmlFor="email-apps" className="font-normal">
                      New Applications
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      When creators apply to your campaigns
                    </p>
                  </div>
                  <Switch
                    id="email-apps"
                    checked={notificationSettings.emailApplications}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({ ...notificationSettings, emailApplications: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <Label htmlFor="email-messages" className="font-normal">
                      Messages
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      When you receive new messages from creators
                    </p>
                  </div>
                  <Switch
                    id="email-messages"
                    checked={notificationSettings.emailMessages}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({ ...notificationSettings, emailMessages: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <Label htmlFor="email-campaigns" className="font-normal">
                      Campaign Updates
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Campaign status changes and milestones
                    </p>
                  </div>
                  <Switch
                    id="email-campaigns"
                    checked={notificationSettings.emailCampaigns}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({ ...notificationSettings, emailCampaigns: checked })
                    }
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="text-sm font-medium">Push Notifications</h4>

                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <Label htmlFor="push-apps" className="font-normal">
                      New Applications
                    </Label>
                    <p className="text-sm text-muted-foreground">Instant notifications on your device</p>
                  </div>
                  <Switch
                    id="push-apps"
                    checked={notificationSettings.pushApplications}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({ ...notificationSettings, pushApplications: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <Label htmlFor="push-messages" className="font-normal">
                      Messages
                    </Label>
                    <p className="text-sm text-muted-foreground">When you receive new messages</p>
                  </div>
                  <Switch
                    id="push-messages"
                    checked={notificationSettings.pushMessages}
                    onCheckedChange={(checked) =>
                      setNotificationSettings({ ...notificationSettings, pushMessages: checked })
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Password</CardTitle>
              <CardDescription>Change your password</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="current-password">Current Password</Label>
                <Input id="current-password" type="password" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="new-password">New Password</Label>
                <Input id="new-password" type="password" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm New Password</Label>
                <Input id="confirm-password" type="password" />
              </div>

              <Button>Update Password</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-red-600">Danger Zone</CardTitle>
              <CardDescription>Irreversible actions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/20">
                <div>
                  <p className="text-sm font-medium">Log Out</p>
                  <p className="text-xs text-muted-foreground">Sign out of your account</p>
                </div>
                <Button variant="outline" onClick={handleLogout}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Log Out
                </Button>
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/20">
                <div>
                  <p className="text-sm font-medium text-red-600">Delete Account</p>
                  <p className="text-xs text-muted-foreground">
                    Permanently delete your account and all data
                  </p>
                </div>
                <Button variant="destructive">Delete Account</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
