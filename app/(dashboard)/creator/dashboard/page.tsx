'use client';

import { useAuth } from '@/app/_providers/auth-provider';
import { StatCard } from '@/app/_components/stat-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DollarSign,
  Briefcase,
  TrendingUp,
  Star,
  Search,
  Eye,
  Clock,
  Users,
} from 'lucide-react';
import { campaigns, applications } from '@/app/_lib/dummy-data';
import { formatCurrency, formatRelativeTime, getStatusColor, formatNumber } from '@/app/_lib/utils';
import Link from 'next/link';
import { PlatformBadge } from '@/app/_components/platform-badge';

export default function CreatorDashboardPage() {
  const { user } = useAuth();

  if (!user || !user.creatorProfile) return null;

  const creatorProfile = user.creatorProfile;

  // Calculate stats
  const myApplications = applications.filter((a) => a.creatorId === user.id);
  const acceptedApplications = myApplications.filter((a) => a.status === 'accepted');
  const pendingApplications = myApplications.filter((a) => a.status === 'pending');

  // Mock earnings
  const totalEarnings = 24750;
  const pendingEarnings = 3500;

  // Featured campaigns
  const featuredCampaigns = campaigns
    .filter((c) => c.status === 'active')
    .filter(
      (c) =>
        creatorProfile.niche.some((n) => c.targetCreator.niche.includes(n)) ||
        creatorProfile.socialAccounts.some((sa) => c.targetCreator.platforms.includes(sa.platform))
    )
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {user.name}!</h1>
          <p className="text-muted-foreground mt-1">
            Discover new opportunities and grow your creator business.
          </p>
        </div>
        <Button asChild size="lg">
          <Link href="/creator/marketplace">
            <Search className="mr-2 w-4 h-4" />
            Browse Campaigns
          </Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Earnings"
          value={formatCurrency(totalEarnings)}
          icon={DollarSign}
          trend={{ value: 15, isPositive: true }}
          description="vs last month"
        />
        <StatCard
          title="Active Campaigns"
          value={acceptedApplications.length}
          icon={Briefcase}
          description="ongoing collaborations"
        />
        <StatCard
          title="Pending Applications"
          value={pendingApplications.length}
          icon={Clock}
          description="awaiting response"
        />
        <StatCard
          title="Rating"
          value={creatorProfile.rating?.toFixed(1) || 'N/A'}
          icon={Star}
          description={`${creatorProfile.completedCampaigns || 0} campaigns`}
        />
      </div>

      {/* Content Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* My Applications */}
        <Card>
          <CardHeader>
            <CardTitle>My Applications</CardTitle>
            <CardDescription>Track your campaign applications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {myApplications.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Briefcase className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p className="text-sm">No applications yet</p>
                <Button asChild variant="link" className="mt-2">
                  <Link href="/creator/marketplace">Browse campaigns to apply</Link>
                </Button>
              </div>
            ) : (
              <>
                {myApplications.slice(0, 5).map((application) => (
                  <div
                    key={application.id}
                    className="p-4 rounded-lg border"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h4 className="font-semibold">{application.campaign?.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          {application.campaign?.brand?.name}
                        </p>
                      </div>
                      <Badge variant={getStatusColor(application.status)}>
                        {application.status}
                      </Badge>
                    </div>
                    {application.proposedRate && (
                      <p className="text-sm font-medium text-green-600 mb-2">
                        {formatCurrency(application.proposedRate)}
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground">
                      Applied {formatRelativeTime(application.createdAt)}
                    </p>
                  </div>
                ))}
                <Button asChild variant="outline" className="w-full">
                  <Link href="/creator/my-campaigns">View All Applications</Link>
                </Button>
              </>
            )}
          </CardContent>
        </Card>

        {/* Social Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Your Social Reach</CardTitle>
            <CardDescription>Connected platforms</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {creatorProfile.socialAccounts.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p className="text-sm">No social accounts connected</p>
                <Button asChild variant="link" className="mt-2">
                  <Link href="/creator/settings">Connect accounts</Link>
                </Button>
              </div>
            ) : (
              <>
                {creatorProfile.socialAccounts.map((account) => (
                  <div
                    key={account.platform}
                    className="flex items-center justify-between p-4 rounded-lg border"
                  >
                    <div className="flex items-center gap-3">
                      <PlatformBadge platform={account.platform} />
                      <div>
                        <p className="font-medium">{account.handle}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatNumber(account.followers)} followers
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{account.engagementRate.toFixed(1)}%</p>
                      <p className="text-xs text-muted-foreground">engagement</p>
                    </div>
                  </div>
                ))}
                <Button asChild variant="outline" className="w-full">
                  <Link href="/creator/settings">Manage Accounts</Link>
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Featured Campaigns */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recommended Campaigns</CardTitle>
              <CardDescription>Campaigns that match your profile</CardDescription>
            </div>
            <Button asChild variant="outline">
              <Link href="/creator/marketplace">View All</Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {featuredCampaigns.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p className="text-sm">No campaigns available right now</p>
              <p className="text-xs mt-2">Check back soon for new opportunities</p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {featuredCampaigns.map((campaign) => (
                <Link
                  key={campaign.id}
                  href={`/creator/marketplace/${campaign.id}`}
                  className="block p-4 rounded-lg border hover:border-primary transition-colors"
                >
                  <div className="flex items-start gap-3 mb-3">
                    {campaign.brand?.logo && (
                      <img
                        src={campaign.brand.logo}
                        alt={campaign.brand.name}
                        className="w-10 h-10 rounded"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold line-clamp-1">{campaign.title}</h4>
                      <p className="text-sm text-muted-foreground">{campaign.brand?.name}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    {campaign.deliverables.slice(0, 2).map((d) => (
                      <PlatformBadge key={d.id} platform={d.platform} />
                    ))}
                  </div>
                  {campaign.compensation.amount && (
                    <p className="text-lg font-bold text-green-600 mb-2">
                      {formatCurrency(campaign.compensation.amount)}
                    </p>
                  )}
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {campaign.applicationsCount} applied
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatRelativeTime(campaign.createdAt)}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
