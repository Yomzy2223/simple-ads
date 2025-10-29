'use client';

import { useAuth } from '@/app/_providers/auth-provider';
import { StatCard } from '@/app/_components/stat-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Megaphone,
  Users,
  DollarSign,
  TrendingUp,
  Plus,
  Eye,
  Clock,
  CheckCircle,
} from 'lucide-react';
import { campaigns, applications } from '@/app/_lib/dummy-data';
import { formatCurrency, formatRelativeTime, getStatusColor } from '@/app/_lib/utils';
import Link from 'next/link';

export default function BrandDashboardPage() {
  const { user } = useAuth();

  if (!user) return null;

  // Calculate stats
  const userCampaigns = campaigns.filter((c) => c.brandId === user.id);
  const activeCampaigns = userCampaigns.filter((c) => c.status === 'active').length;
  const totalSpent = userCampaigns.reduce((sum, c) => sum + (c.budget || 0), 0);
  const totalApplications = userCampaigns.reduce((sum, c) => sum + (c.applicationsCount || 0), 0);

  // Recent campaigns
  const recentCampaigns = userCampaigns
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  // Recent applications
  const recentApplications = applications
    .filter((app) => userCampaigns.some((c) => c.id === app.campaignId))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {user.name}!</h1>
          <p className="text-muted-foreground mt-1">
            Here's what's happening with your campaigns today.
          </p>
        </div>
        <Button asChild size="lg">
          <Link href="/brand/campaigns/new">
            <Plus className="mr-2 w-4 h-4" />
            New Campaign
          </Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Active Campaigns"
          value={activeCampaigns}
          icon={Megaphone}
          trend={{ value: 12, isPositive: true }}
          description="vs last month"
        />
        <StatCard
          title="Total Applications"
          value={totalApplications}
          icon={Users}
          trend={{ value: 8, isPositive: true }}
          description="vs last month"
        />
        <StatCard
          title="Total Spent"
          value={formatCurrency(totalSpent)}
          icon={DollarSign}
          description="across all campaigns"
        />
        <StatCard
          title="Success Rate"
          value="94%"
          icon={TrendingUp}
          trend={{ value: 2, isPositive: true }}
          description="campaign completion"
        />
      </div>

      {/* Content Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Recent Campaigns */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Campaigns</CardTitle>
            <CardDescription>Your latest campaign activity</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentCampaigns.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Megaphone className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p className="text-sm">No campaigns yet</p>
                <Button asChild variant="link" className="mt-2">
                  <Link href="/brand/campaigns/new">Create your first campaign</Link>
                </Button>
              </div>
            ) : (
              <>
                {recentCampaigns.map((campaign) => (
                  <Link
                    key={campaign.id}
                    href={`/brand/campaigns/${campaign.id}`}
                    className="block p-4 rounded-lg border hover:border-primary transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold">{campaign.title}</h4>
                      <Badge variant={getStatusColor(campaign.status)}>
                        {campaign.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {campaign.applicationsCount} applications
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {formatRelativeTime(campaign.createdAt)}
                      </span>
                    </div>
                  </Link>
                ))}
                <Button asChild variant="outline" className="w-full">
                  <Link href="/brand/campaigns">View All Campaigns</Link>
                </Button>
              </>
            )}
          </CardContent>
        </Card>

        {/* Recent Applications */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Applications</CardTitle>
            <CardDescription>New creator applications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentApplications.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p className="text-sm">No applications yet</p>
              </div>
            ) : (
              <>
                {recentApplications.map((application) => (
                  <Link
                    key={application.id}
                    href={`/brand/applications?campaign=${application.campaignId}`}
                    className="block p-4 rounded-lg border hover:border-primary transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold">{application.creator?.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {application.campaign?.title}
                        </p>
                      </div>
                      <Badge variant={getStatusColor(application.status)}>
                        {application.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {application.pitch}
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      {formatRelativeTime(application.createdAt)}
                    </p>
                  </Link>
                ))}
                <Button asChild variant="outline" className="w-full">
                  <Link href="/brand/applications">View All Applications</Link>
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <Button asChild variant="outline" className="h-auto py-6 flex-col gap-2">
              <Link href="/brand/campaigns/new">
                <Megaphone className="w-8 h-8" />
                <span className="font-semibold">Create Campaign</span>
                <span className="text-xs text-muted-foreground">Launch a new collaboration</span>
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-auto py-6 flex-col gap-2">
              <Link href="/brand/applications">
                <Users className="w-8 h-8" />
                <span className="font-semibold">Review Applications</span>
                <span className="text-xs text-muted-foreground">Find the perfect creator</span>
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-auto py-6 flex-col gap-2">
              <Link href="/brand/messages">
                <CheckCircle className="w-8 h-8" />
                <span className="font-semibold">Manage Projects</span>
                <span className="text-xs text-muted-foreground">Track active collaborations</span>
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
