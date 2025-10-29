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
import { FileText, Star, Eye, CheckCircle, X } from 'lucide-react';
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
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Applications</h1>
        <p className="text-muted-foreground mt-1">Review and manage creator applications</p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="grid gap-4 md:grid-cols-3">
            <SearchInput placeholder="Search applications..." onSearch={setSearchQuery} />

            <Select value={campaignFilter} onValueChange={setCampaignFilter}>
              <SelectTrigger>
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
              <SelectTrigger>
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">Most Recent</SelectItem>
                <SelectItem value="followers">Most Followers</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="text-2xl font-bold">{allApplications.length}</div>
            <p className="text-xs text-muted-foreground">Total Applications</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-yellow-600">{pendingApplications.length}</div>
            <p className="text-xs text-muted-foreground">Pending Review</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-green-600">{acceptedApplications.length}</div>
            <p className="text-xs text-muted-foreground">Accepted</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-red-600">{rejectedApplications.length}</div>
            <p className="text-xs text-muted-foreground">Rejected</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">All ({filteredApplications.length})</TabsTrigger>
          <TabsTrigger value="pending">Pending ({pendingApplications.length})</TabsTrigger>
          <TabsTrigger value="accepted">Accepted ({acceptedApplications.length})</TabsTrigger>
          <TabsTrigger value="rejected">Rejected ({rejectedApplications.length})</TabsTrigger>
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
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Creator Profile</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4">
                    <UserAvatar user={selectedApplication.creator} size="lg" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg">{selectedApplication.creator?.name}</h4>
                      {selectedApplication.creator?.creatorProfile?.rating && (
                        <div className="flex items-center gap-2 text-sm">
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
                    <Badge variant={getStatusColor(selectedApplication.status)}>
                      {selectedApplication.status}
                    </Badge>
                  </div>

                  {/* Social Accounts */}
                  {selectedApplication.creator?.creatorProfile?.socialAccounts && (
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Social Reach</p>
                      <div className="grid gap-3">
                        {selectedApplication.creator.creatorProfile.socialAccounts.map(
                          (account: any) => (
                            <div
                              key={account.platform}
                              className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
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
                  <Label>Pitch</Label>
                  <p className="text-sm mt-2 p-4 rounded-lg bg-muted/50">
                    {selectedApplication.pitch}
                  </p>
                </div>

                {selectedApplication.proposedRate && (
                  <div>
                    <Label>Proposed Rate</Label>
                    <p className="text-2xl font-bold text-green-600 mt-2">
                      {formatCurrency(selectedApplication.proposedRate)}
                    </p>
                  </div>
                )}

                <div>
                  <Label>Applied</Label>
                  <p className="text-sm text-muted-foreground mt-1">
                    {formatRelativeTime(selectedApplication.createdAt)}
                  </p>
                </div>
              </div>
            </div>

            {selectedApplication.status === 'pending' && (
              <DialogFooter className="gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsRejectDialogOpen(true);
                    setIsDetailOpen(false);
                  }}
                >
                  <X className="mr-2 w-4 h-4" />
                  Reject
                </Button>
                <Button onClick={() => handleAccept(selectedApplication)}>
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
        <Card key={application.id} className="hover:border-primary transition-colors cursor-pointer" onClick={() => onViewDetail(application)}>
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <UserAvatar user={application.creator} size="lg" />

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-lg">{application.creator?.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      Applied to: {application.campaign?.title}
                    </p>
                  </div>
                  <Badge variant={getStatusColor(application.status)}>
                    {application.status}
                  </Badge>
                </div>

                <p className="text-sm mb-3 line-clamp-2">{application.pitch}</p>

                <div className="flex items-center gap-4 text-sm">
                  {application.proposedRate && (
                    <span className="font-medium text-green-600">
                      {formatCurrency(application.proposedRate)}
                    </span>
                  )}
                  {application.creator?.creatorProfile?.socialAccounts[0] && (
                    <span className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      {formatNumber(
                        application.creator.creatorProfile.socialAccounts[0].followers
                      )}{' '}
                      followers
                    </span>
                  )}
                  {application.creator?.creatorProfile?.rating && (
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      {application.creator.creatorProfile.rating.toFixed(1)}
                    </span>
                  )}
                  <span className="text-muted-foreground">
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
