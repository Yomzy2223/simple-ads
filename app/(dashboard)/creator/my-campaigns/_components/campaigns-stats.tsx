import { FileText, CheckCircle, Clock, XCircle } from 'lucide-react';
import { StatCard } from '@/app/_components/stat-card';

interface CampaignsStatsProps {
  stats: {
    total: number;
    pending: number;
    accepted: number;
    rejected: number;
    acceptanceRate: number;
    recentApplications: number;
  };
}

export function CampaignsStats({ stats }: CampaignsStatsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Total Applications"
        value={stats.total}
        icon={FileText}
        description={`${stats.recentApplications} in last 30 days`}
      />

      <StatCard
        title="Active Campaigns"
        value={stats.accepted}
        icon={CheckCircle}
        description={`${stats.acceptanceRate.toFixed(0)}% acceptance rate`}
        trend={
          stats.acceptanceRate > 0
            ? {
                value: stats.acceptanceRate,
                isPositive: stats.acceptanceRate >= 50,
              }
            : undefined
        }
      />

      <StatCard
        title="Pending"
        value={stats.pending}
        icon={Clock}
        description="Awaiting response"
      />

      <StatCard
        title="Rejected"
        value={stats.rejected}
        icon={XCircle}
        description="Not selected"
      />
    </div>
  );
}
