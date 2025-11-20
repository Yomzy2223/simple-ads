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
  ArrowRight,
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
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user.name}!</h1>
          <p className="text-muted-foreground mt-1">
            Here's what's happening with your campaigns today.
          </p>
        </div>
        <Button asChild size="lg" className="shadow-md">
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
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Campaigns */}
        <Card className="h-full flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <div className="space-y-1">
              <CardTitle>Recent Campaigns</CardTitle>
              <CardDescription>Your latest campaign activity</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild className="text-xs">
              <Link href="/brand/campaigns">
                View All <ArrowRight className="ml-1 w-3 h-3" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="flex-1">
            {recentCampaigns.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center py-12 text-muted-foreground border-2 border-dashed rounded-lg">
                <Megaphone className="w-12 h-12 mb-4 opacity-20" />
                <p className="text-sm font-medium">No campaigns yet</p>
                <Button asChild variant="link" className="mt-2">
                  <Link href="/brand/campaigns/new">Create your first campaign</Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {recentCampaigns.map((campaign) => (
                  <Link
                    key={campaign.id}
                    href={`/brand/campaigns/${campaign.id}`}
                    className="block p-4 rounded-lg border bg-card hover:bg-accent/50 hover:border-primary/50 transition-all duration-200"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="font-semibold truncate pr-4">{campaign.title}</h4>
                      <Badge variant={getStatusColor(campaign.status)} className="capitalize">
                        {campaign.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Eye className="w-3.5 h-3.5" />
                        {campaign.applicationsCount} applications
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {formatRelativeTime(campaign.createdAt)}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Applications */}
        <Card className="h-full flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <div className="space-y-1">
              <CardTitle>Recent Applications</CardTitle>
              <CardDescription>New creator applications</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild className="text-xs">
              <Link href="/brand/applications">
                View All <ArrowRight className="ml-1 w-3 h-3" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="flex-1">
            {recentApplications.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center py-12 text-muted-foreground border-2 border-dashed rounded-lg">
                <Users className="w-12 h-12 mb-4 opacity-20" />
                <p className="text-sm font-medium">No applications yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentApplications.map((application) => (
                  <Link
                    key={application.id}
                    href={`/brand/applications?campaign=${application.campaignId}`}
                    className="block p-4 rounded-lg border bg-card hover:bg-accent/50 hover:border-primary/50 transition-all duration-200"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold">{application.creator?.name}</h4>
                        <span className="text-muted-foreground">•</span>
                        <p className="text-xs text-muted-foreground truncate max-w-[150px]">
                          {application.campaign?.title}
                        </p>
                      </div>
                      <Badge variant={getStatusColor(application.status)} className="capitalize">
                        {application.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                      {application.pitch}
                    </p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatRelativeTime(application.createdAt)}
                    </p>
                  </Link>
                ))}
              </div>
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
            <Button asChild variant="outline" className="h-auto py-8 flex-col gap-3 hover:border-primary/50 hover:bg-accent/50 transition-all">
              <Link href="/brand/campaigns/new">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Megaphone className="w-6 h-6 text-primary" />
                </div>
                <div className="text-center">
                  <span className="font-semibold block mb-1">Create Campaign</span>
                  <span className="text-xs text-muted-foreground">Launch a new collaboration</span>
                </div>
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-auto py-8 flex-col gap-3 hover:border-primary/50 hover:bg-accent/50 transition-all">
              <Link href="/brand/applications">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div className="text-center">
                  <span className="font-semibold block mb-1">Review Applications</span>
                  <span className="text-xs text-muted-foreground">Find the perfect creator</span>
                </div>
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-auto py-8 flex-col gap-3 hover:border-primary/50 hover:bg-accent/50 transition-all">
              <Link href="/brand/messages">
                <div className="p-3 bg-primary/10 rounded-full">
                  <CheckCircle className="w-6 h-6 text-primary" />
                </div>
                <div className="text-center">
                  <span className="font-semibold block mb-1">Manage Projects</span>
                  <span className="text-xs text-muted-foreground">Track active collaborations</span>
                </div>
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
