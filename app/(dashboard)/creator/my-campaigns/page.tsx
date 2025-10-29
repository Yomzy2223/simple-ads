'use client';

import { Card, CardContent } from '@/components/ui/card';
import { EmptyState } from '@/app/_components/empty-state';
import { Briefcase } from 'lucide-react';

export default function CreatorMyCampaignsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My Campaigns</h1>
        <p className="text-muted-foreground mt-1">Track your applications and active campaigns</p>
      </div>

      <Card>
        <CardContent className="p-12">
          <EmptyState
            icon={Briefcase}
            title="Campaign management"
            description="View all your applications, active campaigns, and deliverables in one place."
          />
        </CardContent>
      </Card>
    </div>
  );
}
