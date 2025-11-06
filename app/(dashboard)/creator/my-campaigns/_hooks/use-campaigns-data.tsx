'use client';

import { useMemo, useState } from 'react';
import { Application, Campaign, ApplicationStatus } from '@/app/_lib/types';
import { applications, campaigns } from '@/app/_lib/dummy-data';

interface UseCampaignsDataProps {
  userId: string;
}

interface FilterOptions {
  status?: ApplicationStatus | 'all';
  searchQuery?: string;
}

export const useCampaignsData = ({ userId }: UseCampaignsDataProps) => {
  const [filters, setFilters] = useState<FilterOptions>({
    status: 'all',
    searchQuery: '',
  });

  // Get user's applications
  const userApplications = useMemo<Application[]>(() => {
    return applications
      .filter((app) => app.creatorId === userId)
      .map((app) => ({
        ...app,
        campaign: campaigns.find((c) => c.id === app.campaignId),
      }))
      .sort((a, b) => {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }, [userId]);

  // Get filtered applications
  const filteredApplications = useMemo<Application[]>(() => {
    let filtered = [...userApplications];

    // Filter by status
    if (filters.status && filters.status !== 'all') {
      filtered = filtered.filter((app) => app.status === filters.status);
    }

    // Filter by search query
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      filtered = filtered.filter(
        (app) =>
          app.campaign?.title.toLowerCase().includes(query) ||
          app.campaign?.brand?.name.toLowerCase().includes(query) ||
          app.pitch.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [userApplications, filters]);

  // Get active campaigns (accepted applications)
  const activeCampaigns = useMemo<Application[]>(() => {
    return userApplications.filter((app) => app.status === 'accepted');
  }, [userApplications]);

  // Calculate stats
  const stats = useMemo(() => {
    const total = userApplications.length;
    const pending = userApplications.filter((app) => app.status === 'pending').length;
    const accepted = userApplications.filter((app) => app.status === 'accepted').length;
    const rejected = userApplications.filter((app) => app.status === 'rejected').length;

    const acceptanceRate = total > 0 ? (accepted / total) * 100 : 0;

    // Get recent applications (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const recentApplications = userApplications.filter((app) => {
      return new Date(app.createdAt) >= thirtyDaysAgo;
    }).length;

    return {
      total,
      pending,
      accepted,
      rejected,
      acceptanceRate,
      recentApplications,
    };
  }, [userApplications]);

  return {
    applications: filteredApplications,
    activeCampaigns,
    stats,
    filters,
    setFilters,
  };
};
