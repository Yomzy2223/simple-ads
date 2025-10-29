'use client';

import { useState, useMemo } from 'react';
import { useAuth } from '@/app/_providers/auth-provider';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SearchInput } from '@/app/_components/search-input';
import { campaigns } from '@/app/_lib/dummy-data';
import { formatCurrency, formatRelativeTime, getStatusColor } from '@/app/_lib/utils';
import { PlatformBadge } from '@/app/_components/platform-badge';
import { Plus, Eye, Clock, MoreVertical } from 'lucide-react';
import Link from 'next/link';
import { EmptyState } from '@/app/_components/empty-state';
import { Megaphone } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function BrandCampaignsPage() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  if (!user) return null;

  const userCampaigns = campaigns.filter((c) => c.brandId === user.id);

  // Filter campaigns
  const filteredCampaigns = useMemo(() => {
    let filtered = userCampaigns;

    if (searchQuery) {
      filtered = filtered.filter(
        (c) =>
          c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter((c) => c.status === statusFilter);
    }

    return filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [searchQuery, statusFilter, userCampaigns]);

  const activeCampaigns = filteredCampaigns.filter((c) => c.status === 'active');
  const completedCampaigns = filteredCampaigns.filter((c) => c.status === 'completed');
  const draftCampaigns = filteredCampaigns.filter((c) => c.status === 'draft');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Campaigns</h1>
          <p className="text-muted-foreground mt-1">Manage and track all your campaigns</p>
        </div>
        <Button asChild size="lg">
          <Link href="/brand/campaigns/new">
            <Plus className="mr-2 w-4 h-4" />
            New Campaign
          </Link>
        </Button>
      </div>

      {/* Search */}
      <SearchInput placeholder="Search campaigns..." onSearch={setSearchQuery} />

      {/* Tabs */}
      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">
            All ({filteredCampaigns.length})
          </TabsTrigger>
          <TabsTrigger value="active">
            Active ({activeCampaigns.length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Completed ({completedCampaigns.length})
          </TabsTrigger>
          <TabsTrigger value="draft">
            Drafts ({draftCampaigns.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {filteredCampaigns.length === 0 ? (
            <EmptyState
              icon={Megaphone}
              title="No campaigns yet"
              description="Create your first campaign to start collaborating with creators"
              action={{
                label: 'Create Campaign',
                onClick: () => window.location.href = '/brand/campaigns/new',
              }}
            />
          ) : (
            <div className="grid gap-4">
              {filteredCampaigns.map((campaign) => (
                <CampaignCard key={campaign.id} campaign={campaign} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="active" className="space-y-4">
          {activeCampaigns.length === 0 ? (
            <EmptyState
              icon={Megaphone}
              title="No active campaigns"
              description="Your active campaigns will appear here"
            />
          ) : (
            <div className="grid gap-4">
              {activeCampaigns.map((campaign) => (
                <CampaignCard key={campaign.id} campaign={campaign} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          {completedCampaigns.length === 0 ? (
            <EmptyState
              icon={Megaphone}
              title="No completed campaigns"
              description="Your completed campaigns will appear here"
            />
          ) : (
            <div className="grid gap-4">
              {completedCampaigns.map((campaign) => (
                <CampaignCard key={campaign.id} campaign={campaign} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="draft" className="space-y-4">
          {draftCampaigns.length === 0 ? (
            <EmptyState
              icon={Megaphone}
              title="No draft campaigns"
              description="Your draft campaigns will appear here"
            />
          ) : (
            <div className="grid gap-4">
              {draftCampaigns.map((campaign) => (
                <CampaignCard key={campaign.id} campaign={campaign} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function CampaignCard({ campaign }: { campaign: typeof campaigns[0] }) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="flex-1">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-lg mb-1">{campaign.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {campaign.description}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={getStatusColor(campaign.status)}>{campaign.status}</Badge>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>View Details</DropdownMenuItem>
                    <DropdownMenuItem>Edit Campaign</DropdownMenuItem>
                    <DropdownMenuItem>View Applications</DropdownMenuItem>
                    <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {campaign.deliverables.slice(0, 4).map((d) => (
                <PlatformBadge key={d.id} platform={d.platform} />
              ))}
            </div>

            <div className="flex items-center gap-6 text-sm">
              {campaign.budget && (
                <span className="font-semibold text-green-600">
                  {formatCurrency(campaign.budget)}
                </span>
              )}
              <span className="flex items-center gap-1 text-muted-foreground">
                <Eye className="w-4 h-4" />
                {campaign.applicationsCount} applications
              </span>
              <span className="flex items-center gap-1 text-muted-foreground">
                <Clock className="w-4 h-4" />
                {formatRelativeTime(campaign.createdAt)}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
