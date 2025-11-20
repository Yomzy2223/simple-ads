'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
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
import { campaigns } from '@/app/_lib/dummy-data';
import { formatCurrency, formatRelativeTime } from '@/app/_lib/utils';
import { PlatformBadge } from '@/app/_components/platform-badge';
import { Eye, Clock, MapPin, Filter, Search, ArrowRight } from 'lucide-react';
import { CATEGORIES, COMPENSATION_TYPES } from '@/app/_lib/constants';
import Link from 'next/link';
import { EmptyState } from '@/app/_components/empty-state';

export default function MarketplacePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [compensationFilter, setCompensationFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('recent');

  // Filter and sort campaigns
  const filteredCampaigns = useMemo(() => {
    let filtered = campaigns.filter((c) => c.status === 'active');

    // Search
    if (searchQuery) {
      filtered = filtered.filter(
        (c) =>
          c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.brand?.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (categoryFilter !== 'all') {
      filtered = filtered.filter((c) => c.category === categoryFilter);
    }

    // Compensation filter
    if (compensationFilter !== 'all') {
      filtered = filtered.filter((c) => c.compensation.type === compensationFilter);
    }

    // Sort
    switch (sortBy) {
      case 'recent':
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'budget-high':
        filtered.sort((a, b) => (b.budget || 0) - (a.budget || 0));
        break;
      case 'budget-low':
        filtered.sort((a, b) => (a.budget || 0) - (b.budget || 0));
        break;
      case 'popular':
        filtered.sort((a, b) => (b.applicationsCount || 0) - (a.applicationsCount || 0));
        break;
    }

    return filtered;
  }, [searchQuery, categoryFilter, compensationFilter, sortBy]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Campaign Marketplace</h1>
        <p className="text-muted-foreground">
          Discover and apply to campaigns that match your profile.
        </p>
      </div>

      {/* Filters */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <SearchInput
            placeholder="Search campaigns..."
            onSearch={setSearchQuery}
            className="flex-1"
          />
          <div className="flex flex-wrap gap-2">
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {CATEGORIES.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    <span className="flex items-center gap-2">
                      {cat.icon} {cat.label}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={compensationFilter} onValueChange={setCompensationFilter}>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Compensation" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {COMPENSATION_TYPES.map((comp) => (
                  <SelectItem key={comp.value} value={comp.value}>
                    {comp.label}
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
                <SelectItem value="budget-high">Budget: High to Low</SelectItem>
                <SelectItem value="budget-low">Budget: Low to High</SelectItem>
                <SelectItem value="popular">Most Popular</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Active Filters */}
        {(categoryFilter !== 'all' || compensationFilter !== 'all' || searchQuery) && (
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Active filters:</span>
            {searchQuery && (
              <Badge variant="secondary" className="gap-1">
                Search: {searchQuery}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-3 w-3 p-0 hover:bg-transparent"
                  onClick={() => setSearchQuery('')}
                >
                  <span className="sr-only">Remove</span>
                  &times;
                </Button>
              </Badge>
            )}
            {categoryFilter !== 'all' && (
              <Badge variant="secondary" className="gap-1">
                {CATEGORIES.find((c) => c.value === categoryFilter)?.label}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-3 w-3 p-0 hover:bg-transparent"
                  onClick={() => setCategoryFilter('all')}
                >
                  <span className="sr-only">Remove</span>
                  &times;
                </Button>
              </Badge>
            )}
            {compensationFilter !== 'all' && (
              <Badge variant="secondary" className="gap-1">
                {COMPENSATION_TYPES.find((c) => c.value === compensationFilter)?.label}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-3 w-3 p-0 hover:bg-transparent"
                  onClick={() => setCompensationFilter('all')}
                >
                  <span className="sr-only">Remove</span>
                  &times;
                </Button>
              </Badge>
            )}
            <Button
              variant="ghost"
              size="sm"
              className="text-xs h-6"
              onClick={() => {
                setSearchQuery('');
                setCategoryFilter('all');
                setCompensationFilter('all');
              }}
            >
              Clear all
            </Button>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground font-medium">
          {filteredCampaigns.length} {filteredCampaigns.length === 1 ? 'campaign' : 'campaigns'} found
        </p>
      </div>

      {/* Campaign Grid */}
      {filteredCampaigns.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No campaigns found"
          description="Try adjusting your filters or check back later for new opportunities"
          action={{
            label: "Clear Filters",
            onClick: () => {
              setSearchQuery('');
              setCategoryFilter('all');
              setCompensationFilter('all');
            }
          }}
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCampaigns.map((campaign) => (
            <Card key={campaign.id} className="group hover:shadow-md hover:border-primary/50 transition-all duration-200 flex flex-col">
              <CardContent className="p-6 flex-1 flex flex-col">
                {/* Brand Header */}
                <div className="flex items-start gap-3 mb-4">
                  {campaign.brand?.logo ? (
                    <img
                      src={campaign.brand.logo}
                      alt={campaign.brand.name}
                      className="w-12 h-12 rounded object-cover border"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                      {campaign.brand?.name.charAt(0)}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold line-clamp-1">{campaign.brand?.name}</h3>
                    <Badge variant="secondary" className="mt-1 text-xs font-normal">
                      {CATEGORIES.find((c) => c.value === campaign.category)?.icon}{' '}
                      {CATEGORIES.find((c) => c.value === campaign.category)?.label}
                    </Badge>
                  </div>
                </div>

                {/* Campaign Title */}
                <h4 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  {campaign.title}
                </h4>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3 flex-1 leading-relaxed">
                  {campaign.description}
                </p>

                {/* Platforms */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {campaign.deliverables.slice(0, 3).map((d) => (
                    <PlatformBadge key={d.id} platform={d.platform} />
                  ))}
                  {campaign.deliverables.length > 3 && (
                    <Badge variant="secondary" className="text-xs">+{campaign.deliverables.length - 3}</Badge>
                  )}
                </div>

                <div className="mt-auto pt-4 border-t">
                  <div className="flex items-center justify-between mb-4">
                    {/* Compensation */}
                    {campaign.compensation.amount ? (
                      <div>
                        <p className="text-xl font-bold text-primary tracking-tight">
                          {formatCurrency(campaign.compensation.amount)}
                        </p>
                        {campaign.compensation.negotiable && (
                          <p className="text-xs text-muted-foreground">Negotiable</p>
                        )}
                      </div>
                    ) : campaign.compensation.type === 'gifted' ? (
                      <div>
                        <Badge variant="outline" className="border-primary/20 text-primary bg-primary/5">Product Gifting</Badge>
                        {campaign.compensation.productValue && (
                          <p className="text-xs text-muted-foreground mt-1">
                            Value: {formatCurrency(campaign.compensation.productValue)}
                          </p>
                        )}
                      </div>
                    ) : null}
                  </div>

                  {/* Meta Info */}
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {campaign.applicationsCount} applied
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatRelativeTime(campaign.createdAt)}
                    </span>
                  </div>

                  {/* Apply Button */}
                  <Button asChild className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Link href={`/creator/marketplace/${campaign.id}`}>
                      View Details <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
