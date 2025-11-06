import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Application } from '@/app/_lib/types';
import { formatCurrency, formatDate } from '@/app/_lib/utils';
import { Building2, Calendar, DollarSign, Package, MessageSquare } from 'lucide-react';
import { PLATFORMS } from '@/app/_lib/constants';
import Link from 'next/link';

interface CampaignCardProps {
  application: Application;
}

export function CampaignCard({ application }: CampaignCardProps) {
  const campaign = application.campaign;

  if (!campaign) return null;

  // Calculate progress (dummy data - in real app would be based on deliverables)
  const totalDeliverables = campaign.deliverables.reduce((sum, d) => sum + d.quantity, 0);
  const completedDeliverables = Math.floor(totalDeliverables * 0.6); // Mock 60% completion
  const progress = (completedDeliverables / totalDeliverables) * 100;

  return (
    <Card className="hover:border-primary transition-all">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            {campaign.brand?.logo && (
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0 overflow-hidden">
                <img
                  src={campaign.brand.logo}
                  alt={campaign.brand.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <CardTitle className="text-base mb-1 truncate">{campaign.title}</CardTitle>
              {campaign.brand && (
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Building2 className="w-3 h-3" />
                  <span className="truncate">{campaign.brand.name}</span>
                </div>
              )}
            </div>
          </div>
          <Badge variant="default" className="flex-shrink-0">
            Active
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-semibold">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
          <p className="text-xs text-muted-foreground">
            {completedDeliverables} of {totalDeliverables} deliverables completed
          </p>
        </div>

        {/* Platform Badges */}
        <div className="flex items-center gap-2 flex-wrap">
          {campaign.deliverables.slice(0, 4).map((deliverable, idx) => {
            const platform = PLATFORMS.find((p) => p.value === deliverable.platform);
            return (
              <Badge key={idx} variant="outline" className="text-xs">
                {platform?.icon} {deliverable.quantity}x {deliverable.type}
              </Badge>
            );
          })}
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-3 pt-3 border-t">
          <div className="flex items-center gap-2 text-sm">
            <DollarSign className="w-4 h-4 text-muted-foreground" />
            <div>
              <p className="text-muted-foreground text-xs">Payment</p>
              <p className="font-semibold text-sm">
                {campaign.compensation.type === 'paid' && campaign.compensation.amount
                  ? formatCurrency(campaign.compensation.amount)
                  : campaign.compensation.type === 'gifted'
                  ? 'Gift'
                  : 'Commission'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <div>
              <p className="text-muted-foreground text-xs">Deadline</p>
              <p className="font-semibold text-sm">{formatDate(campaign.deadline)}</p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-2 pt-2">
          <Link href={`/creator/marketplace/${campaign.id}`}>
            <Button variant="outline" size="sm" className="w-full">
              <Package className="w-4 h-4 mr-2" />
              Deliverables
            </Button>
          </Link>
          <Link href="/creator/messages">
            <Button variant="outline" size="sm" className="w-full">
              <MessageSquare className="w-4 h-4 mr-2" />
              Messages
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
