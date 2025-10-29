'use client';

import { use, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import {
  ArrowLeft,
  Calendar,
  DollarSign,
  MapPin,
  Users,
  Target,
  FileText,
  Hash,
  Send,
  CheckCircle,
} from 'lucide-react';
import { campaigns, applications } from '@/app/_lib/dummy-data';
import { formatCurrency, formatRelativeTime, formatNumber, generateId } from '@/app/_lib/utils';
import { PlatformBadge } from '@/app/_components/platform-badge';
import { CATEGORIES } from '@/app/_lib/constants';
import { useAuth } from '@/app/_providers/auth-provider';

export default function CampaignDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { user } = useAuth();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [applicationData, setApplicationData] = useState({
    pitch: '',
    proposedRate: 0,
  });

  const campaign = campaigns.find((c) => c.id === id);
  const existingApplication = applications.find(
    (a) => a.campaignId === id && a.creatorId === user?.id
  );

  if (!campaign) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-2">Campaign Not Found</h2>
          <p className="text-muted-foreground mb-6">
            The campaign you're looking for doesn't exist or has been removed.
          </p>
          <Button onClick={() => router.back()}>Go Back</Button>
        </div>
      </div>
    );
  }

  const category = CATEGORIES.find((c) => c.value === campaign.category);

  const handleApply = async () => {
    if (!user || !user.creatorProfile) return;

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const newApplication = {
      id: generateId(),
      campaignId: campaign.id,
      campaign,
      creatorId: user.id,
      creator: user,
      status: 'pending' as const,
      pitch: applicationData.pitch,
      proposedRate: campaign.compensation.negotiable ? applicationData.proposedRate : campaign.compensation.amount,
      sampleWork: user.creatorProfile.portfolio.slice(0, 2),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    applications.push(newApplication as any);
    campaign.applicationsCount = (campaign.applicationsCount || 0) + 1;

    setIsSubmitting(false);
    setIsDialogOpen(false);
    router.push('/creator/my-campaigns');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Back Button */}
      <Button variant="ghost" onClick={() => router.back()}>
        <ArrowLeft className="mr-2 w-4 h-4" />
        Back to Marketplace
      </Button>

      {/* Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-start gap-6">
            {/* Brand Logo */}
            {campaign.brand?.logo && (
              <img
                src={campaign.brand.logo}
                alt={campaign.brand.name}
                className="w-20 h-20 rounded-lg border"
              />
            )}

            {/* Campaign Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <Badge variant="secondary" className="mb-2">
                    {category?.icon} {category?.label}
                  </Badge>
                  <h1 className="text-3xl font-bold mb-1">{campaign.title}</h1>
                  <p className="text-lg text-muted-foreground">{campaign.brand?.name}</p>
                </div>
                {campaign.brand?.verified && (
                  <Badge variant="outline" className="gap-1">
                    <CheckCircle className="w-3 h-3" />
                    Verified
                  </Badge>
                )}
              </div>

              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span>Posted {formatRelativeTime(campaign.createdAt)}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span>{campaign.applicationsCount || 0} applications</span>
                </div>
                {campaign.deadline && (
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span>
                      Due{' '}
                      {new Date(campaign.deadline).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Description */}
          <Card>
            <CardHeader>
              <CardTitle>Campaign Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{campaign.description}</p>
            </CardContent>
          </Card>

          {/* Deliverables */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Deliverables
              </CardTitle>
              <CardDescription>What you need to create</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {campaign.deliverables.map((deliverable) => (
                <div key={deliverable.id} className="p-4 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3 mb-2">
                    <PlatformBadge platform={deliverable.platform} />
                    <span className="font-medium capitalize">{deliverable.type}</span>
                    <Badge variant="outline">× {deliverable.quantity}</Badge>
                  </div>
                  {deliverable.specifications && (
                    <p className="text-sm text-muted-foreground">{deliverable.specifications}</p>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Guidelines */}
          {campaign.guidelines.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Hash className="w-5 h-5" />
                  Content Guidelines
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {campaign.guidelines.map((guideline, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center mt-0.5">
                        {index + 1}
                      </span>
                      <span>{guideline}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Hashtags */}
          {campaign.hashtags.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Required Hashtags</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {campaign.hashtags.map((hashtag, index) => (
                    <Badge key={index} variant="secondary">
                      {hashtag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Compensation */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                Compensation
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {campaign.compensation.type === 'paid' && campaign.compensation.amount && (
                <div>
                  <p className="text-3xl font-bold text-green-600">
                    {formatCurrency(campaign.compensation.amount)}
                  </p>
                  {campaign.compensation.negotiable && (
                    <Badge variant="outline" className="mt-2">
                      Negotiable
                    </Badge>
                  )}
                </div>
              )}

              {campaign.compensation.type === 'gifted' && (
                <div>
                  <Badge variant="secondary" className="mb-3">
                    🎁 Product Gifting
                  </Badge>
                  {campaign.compensation.productValue && (
                    <p className="text-sm text-muted-foreground mb-2">
                      Value: {formatCurrency(campaign.compensation.productValue)}
                    </p>
                  )}
                  {campaign.compensation.productDescription && (
                    <p className="text-sm">{campaign.compensation.productDescription}</p>
                  )}
                </div>
              )}

              {campaign.compensation.type === 'commission' && campaign.compensation.commissionRate && (
                <div>
                  <Badge variant="secondary" className="mb-3">
                    📈 Commission
                  </Badge>
                  <p className="text-2xl font-bold">{campaign.compensation.commissionRate}%</p>
                  <p className="text-sm text-muted-foreground mt-2">of attributed sales</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Creator Criteria */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                Looking For
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Platforms */}
              <div>
                <p className="text-sm font-medium mb-2">Platforms</p>
                <div className="flex flex-wrap gap-2">
                  {campaign.targetCreator.platforms.map((platform) => (
                    <PlatformBadge key={platform} platform={platform} />
                  ))}
                </div>
              </div>

              {/* Follower Range */}
              {campaign.targetCreator.minFollowers && (
                <div>
                  <p className="text-sm font-medium mb-1">Followers</p>
                  <p className="text-sm text-muted-foreground">
                    {formatNumber(campaign.targetCreator.minFollowers)} -{' '}
                    {campaign.targetCreator.maxFollowers
                      ? formatNumber(campaign.targetCreator.maxFollowers)
                      : '∞'}
                  </p>
                </div>
              )}

              {/* Engagement */}
              {campaign.targetCreator.minEngagementRate && (
                <div>
                  <p className="text-sm font-medium mb-1">Min. Engagement</p>
                  <p className="text-sm text-muted-foreground">
                    {campaign.targetCreator.minEngagementRate}%
                  </p>
                </div>
              )}

              {/* Locations */}
              {campaign.targetCreator.locations && campaign.targetCreator.locations.length > 0 && (
                <div>
                  <p className="text-sm font-medium mb-2">Locations</p>
                  <div className="flex flex-wrap gap-1.5">
                    {campaign.targetCreator.locations.map((location) => (
                      <Badge key={location} variant="outline" className="text-xs">
                        <MapPin className="w-3 h-3 mr-1" />
                        {location}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Apply Button */}
          {user?.role === 'creator' && (
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  className="w-full"
                  size="lg"
                  disabled={!!existingApplication}
                >
                  {existingApplication ? 'Already Applied' : 'Apply Now'}
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Apply to Campaign</DialogTitle>
                  <DialogDescription>
                    Submit your application to {campaign.brand?.name}
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="pitch">Your Pitch</Label>
                    <Textarea
                      id="pitch"
                      placeholder="Explain why you'd be perfect for this campaign..."
                      value={applicationData.pitch}
                      onChange={(e) =>
                        setApplicationData({ ...applicationData, pitch: e.target.value })
                      }
                      rows={5}
                    />
                  </div>

                  {campaign.compensation.negotiable && campaign.compensation.type === 'paid' && (
                    <div className="space-y-2">
                      <Label htmlFor="rate">Your Proposed Rate (Optional)</Label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                          $
                        </span>
                        <Input
                          id="rate"
                          type="number"
                          placeholder={campaign.compensation.amount?.toString() || '0'}
                          value={applicationData.proposedRate || ''}
                          onChange={(e) =>
                            setApplicationData({
                              ...applicationData,
                              proposedRate: parseFloat(e.target.value),
                            })
                          }
                          className="pl-7"
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Original rate: {formatCurrency(campaign.compensation.amount || 0)}
                      </p>
                    </div>
                  )}

                  <Button
                    onClick={handleApply}
                    disabled={!applicationData.pitch.trim() || isSubmitting}
                    className="w-full"
                  >
                    {isSubmitting ? (
                      'Submitting...'
                    ) : (
                      <>
                        <Send className="mr-2 w-4 h-4" />
                        Submit Application
                      </>
                    )}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          )}

          {existingApplication && (
            <div className="p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900 rounded-lg">
              <p className="text-sm text-green-900 dark:text-green-100">
                ✅ You've already applied to this campaign
              </p>
              <Button
                variant="link"
                size="sm"
                className="p-0 h-auto mt-2"
                onClick={() => router.push('/creator/my-campaigns')}
              >
                View your application →
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
