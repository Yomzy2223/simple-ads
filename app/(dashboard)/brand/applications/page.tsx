'use client';

import { useState, useMemo } from 'react';
import { useAuth } from '@/app/_providers/auth-provider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SearchInput } from '@/app/_components/search-input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { campaigns, applications, getUserById } from '@/app/_lib/dummy-data';
import { formatRelativeTime, formatCurrency, getStatusColor, formatNumber } from '@/app/_lib/utils';
import { EmptyState } from '@/app/_components/empty-state';
import { UserAvatar } from '@/app/_components/user-avatar';
import { PlatformBadge } from '@/app/_components/platform-badge';
import { FileText, Star, Eye, CheckCircle, X, Filter } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

export default function ApplicationsPage() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [campaignFilter, setCampaignFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [selectedApplication, setSelectedApplication] = useState<any>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isRejectDialogOpen, setIsRejectDialogOpen] = useState(false);
  const [rejectionNote, setRejectionNote] = useState('');

  if (!user) return null;

  const userCampaigns = campaigns.filter((c) => c.brandId === user.id);
  const allApplications = applications.filter((a) =>
    userCampaigns.some((c) => c.id === a.campaignId)
  );

  // Enhanced applications with full data
  const enhancedApplications = allApplications.map((app) => {
    const campaign = campaigns.find((c) => c.id === app.campaignId);
    const creator = getUserById(app.creatorId);
    return {
      ...app,
      campaign,
      creator,
    };
  });

  // Filter applications
  const filteredApplications = useMemo(() => {
    let filtered = enhancedApplications;

    if (searchQuery) {
      filtered = filtered.filter(
        (a) =>
          a.creator?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.campaign?.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.pitch.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (campaignFilter !== 'all') {
      filtered = filtered.filter((a) => a.campaignId === campaignFilter);
    }

    // Sort
    switch (sortBy) {
      case 'recent':
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'followers':
        filtered.sort(
          (a, b) =>
            (b.creator?.creatorProfile?.socialAccounts[0]?.followers || 0) -
            (a.creator?.creatorProfile?.socialAccounts[0]?.followers || 0)
        );
        break;
      case 'rating':
        filtered.sort(
          (a, b) =>
            (b.creator?.creatorProfile?.rating || 0) - (a.creator?.creatorProfile?.rating || 0)
        );
        break;
    }

    return filtered;
  }, [enhancedApplications, searchQuery, campaignFilter, sortBy]);

  const pendingApplications = filteredApplications.filter((a) => a.status === 'pending');
  const acceptedApplications = filteredApplications.filter((a) => a.status === 'accepted');
  const rejectedApplications = filteredApplications.filter((a) => a.status === 'rejected');

  const handleAccept = (application: any) => {
    application.status = 'accepted';
    application.acceptedAt = new Date().toISOString();
    setIsDetailOpen(false);
  };

  const handleReject = (application: any) => {
    application.status = 'rejected';
    application.rejectedAt = new Date().toISOString();
    setIsRejectDialogOpen(false);
    setIsDetailOpen(false);
    setRejectionNote('');
  };

  const openDetail = (application: any) => {
    setSelectedApplication(application);
    setIsDetailOpen(true);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Applications</h1>
        <p className="text-muted-foreground mt-1">Review and manage creator applications</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-end md:items-center justify-between">
        <div className="w-full md:w-1/3">
          <SearchInput placeholder="Search applications..." onSearch={setSearchQuery} />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <Select value={campaignFilter} onValueChange={setCampaignFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="All Campaigns" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Campaigns</SelectItem>
              {userCampaigns.map((campaign) => (
                <SelectItem key={campaign.id} value={campaign.id}>
                  {campaign.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recent">Most Recent</SelectItem>
              <SelectItem value="followers">Most Followers</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
        <Card className="bg-card/50">
          <CardContent className="p-6">
            <div className="text-2xl font-bold tracking-tight">{allApplications.length}</div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mt-1">Total</p>
          </CardContent>
        </Card>
        <Card className="bg-yellow-50/50 dark:bg-yellow-900/10 border-yellow-200 dark:border-yellow-800">
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-500">{pendingApplications.length}</div>
            <p className="text-xs font-medium text-yellow-600/80 dark:text-yellow-500/80 uppercase tracking-wider mt-1">Pending</p>
          </CardContent>
        </Card>
        <Card className="bg-emerald-50/50 dark:bg-emerald-900/10 border-emerald-200 dark:border-emerald-800">
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-500">{acceptedApplications.length}</div>
            <p className="text-xs font-medium text-emerald-600/80 dark:text-emerald-500/80 uppercase tracking-wider mt-1">Accepted</p>
          </CardContent>
        </Card>
        <Card className="bg-rose-50/50 dark:bg-rose-900/10 border-rose-200 dark:border-rose-800">
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-rose-600 dark:text-rose-500">{rejectedApplications.length}</div>
            <p className="text-xs font-medium text-rose-600/80 dark:text-rose-500/80 uppercase tracking-wider mt-1">Rejected</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="bg-muted/50 p-1">
          <TabsTrigger value="all" className="data-[state=active]:bg-background data-[state=active]:shadow-sm">All ({filteredApplications.length})</TabsTrigger>
          <TabsTrigger value="pending" className="data-[state=active]:bg-background data-[state=active]:shadow-sm">Pending ({pendingApplications.length})</TabsTrigger>
          <TabsTrigger value="accepted" className="data-[state=active]:bg-background data-[state=active]:shadow-sm">Accepted ({acceptedApplications.length})</TabsTrigger>
          <TabsTrigger value="rejected" className="data-[state=active]:bg-background data-[state=active]:shadow-sm">Rejected ({rejectedApplications.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <ApplicationsList applications={filteredApplications} onViewDetail={openDetail} />
        </TabsContent>

        <TabsContent value="pending">
          <ApplicationsList applications={pendingApplications} onViewDetail={openDetail} />
        </TabsContent>

        <TabsContent value="accepted">
          <ApplicationsList applications={acceptedApplications} onViewDetail={openDetail} />
        </TabsContent>

        <TabsContent value="rejected">
          <ApplicationsList applications={rejectedApplications} onViewDetail={openDetail} />
        </TabsContent>
      </Tabs>

      {/* Detail Dialog */}
      {selectedApplication && (
        <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Application Details</DialogTitle>
              <DialogDescription>
                {selectedApplication.creator?.name} • {selectedApplication.campaign?.title}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6">
              {/* Creator Info */}
              <Card className="overflow-hidden">
                <CardHeader className="bg-muted/30 pb-4">
                  <CardTitle className="text-lg">Creator Profile</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div className="flex items-center gap-4">
                    <UserAvatar user={selectedApplication.creator} size="lg" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg">{selectedApplication.creator?.name}</h4>
                      {selectedApplication.creator?.creatorProfile?.rating && (
                        <div className="flex items-center gap-2 text-sm mt-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-medium">
                            {selectedApplication.creator.creatorProfile.rating.toFixed(1)}
                          </span>
                          <span className="text-muted-foreground">
                            ({selectedApplication.creator.creatorProfile.completedCampaigns || 0}{' '}
                            campaigns)
                          </span>
                        </div>
                      )}
                    </div>
                    <Badge variant={getStatusColor(selectedApplication.status)} className="capitalize">
                      {selectedApplication.status}
                    </Badge>
                  </div>

                  {/* Social Accounts */}
                  {selectedApplication.creator?.creatorProfile?.socialAccounts && (
                    <div className="space-y-3">
                      <p className="text-sm font-medium text-muted-foreground">Social Reach</p>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {selectedApplication.creator.creatorProfile.socialAccounts.map(
                          (account: any) => (
                            <div
                              key={account.platform}
                              className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                            >
                              <div className="flex items-center gap-3">
                                <PlatformBadge platform={account.platform} />
                                <div>
                                  <p className="text-sm font-medium">{account.handle}</p>
                                  <p className="text-xs text-muted-foreground">
                                    {formatNumber(account.followers)} followers
                                  </p>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="text-sm font-medium">
                                  {account.engagementRate.toFixed(1)}%
                                </p>
                                <p className="text-xs text-muted-foreground">engagement</p>
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Application Details */}
              <div className="space-y-4">
                <div>
                  <Label className="text-base">Pitch</Label>
                  <p className="text-sm mt-2 p-4 rounded-lg bg-muted/30 border leading-relaxed">
                    {selectedApplication.pitch}
                  </p>
                </div>

                {selectedApplication.proposedRate && (
                  <div>
                    <Label className="text-base">Proposed Rate</Label>
                    <p className="text-2xl font-bold text-primary mt-2 tracking-tight">
                      {formatCurrency(selectedApplication.proposedRate)}
                    </p>
                  </div>
                )}

                <div>
                  <Label className="text-base">Applied</Label>
                  <p className="text-sm text-muted-foreground mt-1">
                    {formatRelativeTime(selectedApplication.createdAt)}
                  </p>
                </div>
              </div>
            </div>

            {selectedApplication.status === 'pending' && (
              <DialogFooter className="gap-2 sm:gap-0">
                <Button
                  variant="outline"
                  className="w-full sm:w-auto"
                  onClick={() => {
                    setIsRejectDialogOpen(true);
                    setIsDetailOpen(false);
                  }}
                >
                  <X className="mr-2 w-4 h-4" />
                  Reject
                </Button>
                <Button className="w-full sm:w-auto" onClick={() => handleAccept(selectedApplication)}>
                  <CheckCircle className="mr-2 w-4 h-4" />
                  Accept Application
                </Button>
              </DialogFooter>
            )}
          </DialogContent>
        </Dialog>
      )}

      {/* Reject Dialog */}
      {selectedApplication && (
        <Dialog open={isRejectDialogOpen} onOpenChange={setIsRejectDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Reject Application</DialogTitle>
              <DialogDescription>
                Are you sure you want to reject {selectedApplication.creator?.name}'s application?
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="note">Rejection Note (Optional)</Label>
                <Textarea
                  id="note"
                  placeholder="Provide feedback to the creator..."
                  value={rejectionNote}
                  onChange={(e) => setRejectionNote(e.target.value)}
                  rows={4}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsRejectDialogOpen(false)}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={() => handleReject(selectedApplication)}>
                Reject Application
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

function ApplicationsList({
  applications,
  onViewDetail,
}: {
  applications: any[];
  onViewDetail: (app: any) => void;
}) {
  if (applications.length === 0) {
    return (
      <EmptyState
        icon={FileText}
        title="No applications"
        description="Applications will appear here when creators apply to your campaigns"
      />
    );
  }

  return (
    <div className="grid gap-4">
      {applications.map((application) => (
        <Card key={application.id} className="hover:border-primary/50 hover:shadow-md transition-all cursor-pointer group" onClick={() => onViewDetail(application)}>
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <UserAvatar user={application.creator} size="lg" className="border-2 border-background shadow-sm" />

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-lg group-hover:text-primary transition-colors">{application.creator?.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      Applied to: <span className="font-medium text-foreground">{application.campaign?.title}</span>
                    </p>
                  </div>
                  <Badge variant={getStatusColor(application.status)} className="capitalize">
                    {application.status}
                  </Badge>
                </div>

                <p className="text-sm mb-4 line-clamp-2 text-muted-foreground leading-relaxed">{application.pitch}</p>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                  {application.proposedRate && (
                    <span className="font-semibold text-primary">
                      {formatCurrency(application.proposedRate)}
                    </span>
                  )}
                  {application.creator?.creatorProfile?.socialAccounts[0] && (
                    <span className="flex items-center gap-1.5 text-muted-foreground">
                      <Eye className="w-4 h-4" />
                      {formatNumber(
                        application.creator.creatorProfile.socialAccounts[0].followers
                      )}{' '}
                      followers
                    </span>
                  )}
                  {application.creator?.creatorProfile?.rating && (
                    <span className="flex items-center gap-1.5 text-muted-foreground">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      {application.creator.creatorProfile.rating.toFixed(1)}
                    </span>
                  )}
                  <span className="text-muted-foreground ml-auto">
                    {formatRelativeTime(application.createdAt)}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
