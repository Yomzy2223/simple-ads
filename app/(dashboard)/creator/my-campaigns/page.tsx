'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAuth } from '@/app/_providers/auth-provider';
import { useCampaignsData } from './_hooks/use-campaigns-data';
import { CampaignsStats } from './_components/campaigns-stats';
import { ApplicationCard } from './_components/application-card';
import { CampaignCard } from './_components/campaign-card';
import { ApplicationDetailsDialog } from './_components/application-details-dialog';
import { Search, FileX, Briefcase, ArrowRight } from 'lucide-react';
import { Application, ApplicationStatus } from '@/app/_lib/types';
import Link from 'next/link';

export default function CreatorMyCampaignsPage() {
  const { user } = useAuth();
  const { applications, activeCampaigns, stats, filters, setFilters } = useCampaignsData({
    userId: user?.id || 'creator-1',
  });

  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false);

  const handleViewDetails = (application: Application) => {
    setSelectedApplication(application);
    setIsDetailsDialogOpen(true);
  };

  const statusOptions: { value: ApplicationStatus | 'all'; label: string }[] = [
    { value: 'all', label: 'All Applications' },
    { value: 'pending', label: 'Pending' },
    { value: 'accepted', label: 'Accepted' },
    { value: 'rejected', label: 'Rejected' },
    { value: 'withdrawn', label: 'Withdrawn' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Campaigns</h1>
          <p className="text-muted-foreground mt-1">
            Track your applications and active campaigns.
          </p>
        </div>
        <Button asChild size="lg" className="shadow-md">
          <Link href="/creator/marketplace">
            <Search className="w-4 h-4 mr-2" />
            Browse Campaigns
          </Link>
        </Button>
      </div>

      {/* Stats */}
      <CampaignsStats stats={stats} />

      {/* Tabs */}
      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 lg:w-[400px]">
          <TabsTrigger value="all">All Applications</TabsTrigger>
          <TabsTrigger value="active">
            Active ({activeCampaigns.length})
          </TabsTrigger>
          <TabsTrigger value="pending">Pending ({stats.pending})</TabsTrigger>
        </TabsList>

        {/* All Applications Tab */}
        <TabsContent value="all" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                {/* Search */}
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search campaigns, brands..."
                    value={filters.searchQuery || ''}
                    onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
                    className="pl-10"
                  />
                </div>

                {/* Status Filter */}
                <Select
                  value={filters.status || 'all'}
                  onValueChange={(value) =>
                    setFilters({ ...filters, status: value as ApplicationStatus | 'all' })
                  }
                >
                  <SelectTrigger className="w-full md:w-[200px]">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Active Filters */}
              {(filters.searchQuery || filters.status !== 'all') && (
                <div className="flex items-center justify-between mt-4 pt-4 border-t">
                  <p className="text-sm text-muted-foreground">
                    Found {applications.length} application{applications.length !== 1 ? 's' : ''}
                  </p>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setFilters({ status: 'all', searchQuery: '' })}
                  >
                    Clear filters
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Applications List */}
          {applications.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {applications.map((application) => (
                <ApplicationCard
                  key={application.id}
                  application={application}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </div>
          ) : (
            <Card className="border-dashed">
              <CardContent className="p-12">
                <div className="flex flex-col items-center justify-center text-center">
                  <div className="p-4 bg-primary/10 rounded-full mb-4">
                    <FileX className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">No applications found</h3>
                  <p className="text-sm text-muted-foreground max-w-sm mb-6">
                    {filters.searchQuery || filters.status !== 'all'
                      ? 'Try adjusting your filters to see more results'
                      : "You haven't applied to any campaigns yet. Browse the marketplace to find opportunities!"}
                  </p>
                  {!filters.searchQuery && filters.status === 'all' && (
                    <Button asChild>
                      <Link href="/creator/marketplace">
                        <Search className="w-4 h-4 mr-2" />
                        Browse Campaigns
                      </Link>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Active Campaigns Tab */}
        <TabsContent value="active" className="space-y-6">
          {activeCampaigns.length > 0 ? (
            <>
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  {activeCampaigns.length} active campaign{activeCampaigns.length !== 1 ? 's' : ''}
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {activeCampaigns.map((application) => (
                  <CampaignCard key={application.id} application={application} />
                ))}
              </div>
            </>
          ) : (
            <Card className="border-dashed">
              <CardContent className="p-12">
                <div className="flex flex-col items-center justify-center text-center">
                  <div className="p-4 bg-primary/10 rounded-full mb-4">
                    <Briefcase className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">No active campaigns</h3>
                  <p className="text-sm text-muted-foreground max-w-sm mb-6">
                    Once your applications are accepted, your active campaigns will appear here.
                  </p>
                  <Button asChild>
                    <Link href="/creator/marketplace">
                      <Search className="w-4 h-4 mr-2" />
                      Browse Campaigns
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Pending Tab */}
        <TabsContent value="pending" className="space-y-6">
          {applications.filter((app) => app.status === 'pending').length > 0 ? (
            <>
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  {stats.pending} pending application{stats.pending !== 1 ? 's' : ''}
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {applications
                  .filter((app) => app.status === 'pending')
                  .map((application) => (
                    <ApplicationCard
                      key={application.id}
                      application={application}
                      onViewDetails={handleViewDetails}
                    />
                  ))}
              </div>
            </>
          ) : (
            <Card className="border-dashed">
              <CardContent className="p-12">
                <div className="flex flex-col items-center justify-center text-center">
                  <div className="p-4 bg-primary/10 rounded-full mb-4">
                    <FileX className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">No pending applications</h3>
                  <p className="text-sm text-muted-foreground max-w-sm mb-6">
                    All your applications have been reviewed. Check out new campaigns to apply to!
                  </p>
                  <Button asChild>
                    <Link href="/creator/marketplace">
                      <Search className="w-4 h-4 mr-2" />
                      Browse Campaigns
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {/* Application Details Dialog */}
      <ApplicationDetailsDialog
        application={selectedApplication}
        open={isDetailsDialogOpen}
        onOpenChange={setIsDetailsDialogOpen}
      />
    </div>
  );
}
