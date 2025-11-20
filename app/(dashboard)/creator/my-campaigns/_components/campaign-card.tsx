import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Application } from '@/app/_lib/types';
import { formatCurrency, formatDate } from '@/app/_lib/utils';
import { Building2, Calendar, DollarSign, Package, MessageSquare, ArrowRight } from 'lucide-react';
import { PlatformBadge } from '@/app/_components/platform-badge';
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
    <Card className="hover:border-primary/50 hover:shadow-md transition-all duration-200 group flex flex-col h-full">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            {campaign.brand?.logo ? (
              <div className="w-10 h-10 rounded-lg border bg-muted flex items-center justify-center flex-shrink-0 overflow-hidden">
                <img
                  src={campaign.brand.logo}
                  alt={campaign.brand.name}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="w-10 h-10 rounded-lg border bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary font-bold">
                {campaign.brand?.name.charAt(0)}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <CardTitle className="text-base mb-1 truncate group-hover:text-primary transition-colors">{campaign.title}</CardTitle>
              {campaign.brand && (
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Building2 className="w-3 h-3" />
                  <span className="truncate">{campaign.brand.name}</span>
                </div>
              )}
            </div>
          </div>
          <Badge variant="default" className="flex-shrink-0 bg-emerald-600 hover:bg-emerald-700">
            Active
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 flex-1 flex flex-col">
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground font-medium text-xs uppercase tracking-wider">Progress</span>
            <span className="font-bold text-primary">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
          <p className="text-xs text-muted-foreground text-right">
            {completedDeliverables} of {totalDeliverables} deliverables completed
          </p>
        </div>

        {/* Platform Badges */}
        <div className="flex items-center gap-2 flex-wrap">
          {campaign.deliverables.slice(0, 4).map((deliverable, idx) => (
            <PlatformBadge key={idx} platform={deliverable.platform} />
          ))}
        </div>

        <div className="mt-auto pt-4 border-t space-y-4">
          {/* Info Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2 text-sm">
              <div className="p-1.5 bg-muted rounded-md">
                <DollarSign className="w-3.5 h-3.5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-muted-foreground text-[10px] uppercase tracking-wider">Payment</p>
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
              <div className="p-1.5 bg-muted rounded-md">
                <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-muted-foreground text-[10px] uppercase tracking-wider">Deadline</p>
                <p className="font-semibold text-sm">{formatDate(campaign.deadline)}</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" size="sm" className="w-full hover:bg-primary hover:text-primary-foreground transition-colors" asChild>
              <Link href={`/creator/marketplace/${campaign.id}`}>
                <Package className="w-3.5 h-3.5 mr-2" />
                Deliverables
              </Link>
            </Button>
            <Button variant="outline" size="sm" className="w-full hover:bg-primary hover:text-primary-foreground transition-colors" asChild>
              <Link href="/creator/messages">
                <MessageSquare className="w-3.5 h-3.5 mr-2" />
                Messages
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
