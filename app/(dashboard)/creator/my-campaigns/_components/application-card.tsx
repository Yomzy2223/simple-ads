import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Application } from '@/app/_lib/types';
import { formatCurrency, formatRelativeTime, getStatusColor } from '@/app/_lib/utils';
import { Building2, Calendar, DollarSign, Eye, ArrowRight } from 'lucide-react';
import { PlatformBadge } from '@/app/_components/platform-badge';
import Link from 'next/link';

interface ApplicationCardProps {
  application: Application;
  onViewDetails?: (application: Application) => void;
}

export function ApplicationCard({ application, onViewDetails }: ApplicationCardProps) {
  const campaign = application.campaign;

  if (!campaign) return null;

  const statusColor = getStatusColor(application.status);

  return (
    <Card className="hover:border-primary/50 hover:shadow-md transition-all duration-200 group">
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          {/* Brand Info */}
          <div className="flex items-start gap-4 flex-1 min-w-0">
            {campaign.brand?.logo ? (
              <div className="w-12 h-12 rounded-lg border bg-muted flex items-center justify-center flex-shrink-0 overflow-hidden">
                <img
                  src={campaign.brand.logo}
                  alt={campaign.brand.name}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="w-12 h-12 rounded-lg border bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary font-bold text-lg">
                {campaign.brand?.name.charAt(0)}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold truncate group-hover:text-primary transition-colors">{campaign.title}</h3>
                <Badge variant={statusColor} className="text-xs flex-shrink-0 capitalize">
                  {application.status}
                </Badge>
              </div>
              {campaign.brand && (
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-2">
                  <Building2 className="w-3.5 h-3.5" />
                  <span className="truncate">{campaign.brand.name}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Platform Badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          {campaign.deliverables.slice(0, 3).map((deliverable, idx) => (
            <PlatformBadge key={idx} platform={deliverable.platform} />
          ))}
          {campaign.deliverables.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{campaign.deliverables.length - 3} more
            </Badge>
          )}
        </div>

        {/* Details */}
        <div className="grid grid-cols-2 gap-4 py-4 border-t border-b mb-4 bg-muted/30 -mx-6 px-6">
          <div className="flex items-center gap-3 text-sm">
            <div className="p-2 bg-background rounded-full border">
              <DollarSign className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-muted-foreground text-xs font-medium">Compensation</p>
              <p className="font-semibold">
                {campaign.compensation.type === 'paid' && campaign.compensation.amount
                  ? formatCurrency(campaign.compensation.amount)
                  : campaign.compensation.type === 'gifted'
                  ? 'Product Gift'
                  : 'Commission'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="p-2 bg-background rounded-full border">
              <Calendar className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-muted-foreground text-xs font-medium">Applied</p>
              <p className="font-semibold">{formatRelativeTime(application.createdAt)}</p>
            </div>
          </div>
        </div>

        {/* Pitch Preview */}
        <div className="mb-4">
          <p className="text-xs font-medium text-muted-foreground mb-1 uppercase tracking-wider">Your Pitch</p>
          <p className="text-sm line-clamp-2 text-muted-foreground leading-relaxed">{application.pitch}</p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="flex-1 hover:bg-primary hover:text-primary-foreground transition-colors"
            onClick={() => onViewDetails?.(application)}
          >
            <Eye className="w-4 h-4 mr-2" />
            View Details
          </Button>
          <Button variant="ghost" className="flex-1" asChild>
            <Link href={`/creator/marketplace/${campaign.id}`}>
              View Campaign <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>

        {/* Acceptance/Rejection Info */}
        {application.acceptedAt && (
          <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-3 text-center font-medium bg-emerald-50 dark:bg-emerald-900/20 py-1.5 rounded-md">
            Accepted {formatRelativeTime(application.acceptedAt)}
          </p>
        )}
        {application.rejectedAt && (
          <p className="text-xs text-rose-600 dark:text-rose-400 mt-3 text-center font-medium bg-rose-50 dark:bg-rose-900/20 py-1.5 rounded-md">
            Rejected {formatRelativeTime(application.rejectedAt)}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
