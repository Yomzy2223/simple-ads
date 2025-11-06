import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Application } from '@/app/_lib/types';
import { formatCurrency, formatRelativeTime, getStatusColor } from '@/app/_lib/utils';
import { Building2, Calendar, DollarSign, Eye } from 'lucide-react';
import { PLATFORMS } from '@/app/_lib/constants';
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
    <Card className="hover:border-primary transition-all">
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          {/* Brand Info */}
          <div className="flex items-start gap-4 flex-1 min-w-0">
            {campaign.brand?.logo && (
              <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center flex-shrink-0 overflow-hidden">
                <img
                  src={campaign.brand.logo}
                  alt={campaign.brand.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold truncate">{campaign.title}</h3>
                <Badge variant={statusColor} className="text-xs flex-shrink-0">
                  {application.status}
                </Badge>
              </div>
              {campaign.brand && (
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-2">
                  <Building2 className="w-3.5 h-3.5" />
                  <span className="truncate">{campaign.brand.name}</span>
                </div>
              )}
              <p className="text-sm text-muted-foreground line-clamp-2">
                {campaign.description}
              </p>
            </div>
          </div>

          {/* Status Badge (Mobile) */}
          <Badge variant={statusColor} className="md:hidden text-xs">
            {application.status}
          </Badge>
        </div>

        {/* Platform Badges */}
        <div className="flex items-center gap-2 mb-4">
          {campaign.deliverables.slice(0, 3).map((deliverable, idx) => {
            const platform = PLATFORMS.find((p) => p.value === deliverable.platform);
            return (
              <Badge key={idx} variant="outline" className="text-xs">
                {platform?.icon} {platform?.label}
              </Badge>
            );
          })}
          {campaign.deliverables.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{campaign.deliverables.length - 3} more
            </Badge>
          )}
        </div>

        {/* Details */}
        <div className="grid grid-cols-2 gap-4 py-4 border-t border-b mb-4">
          <div className="flex items-center gap-2 text-sm">
            <DollarSign className="w-4 h-4 text-muted-foreground" />
            <div>
              <p className="text-muted-foreground text-xs">Compensation</p>
              <p className="font-semibold">
                {campaign.compensation.type === 'paid' && campaign.compensation.amount
                  ? formatCurrency(campaign.compensation.amount)
                  : campaign.compensation.type === 'gifted'
                  ? 'Product Gift'
                  : 'Commission'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <div>
              <p className="text-muted-foreground text-xs">Applied</p>
              <p className="font-semibold">{formatRelativeTime(application.createdAt)}</p>
            </div>
          </div>
        </div>

        {/* Pitch Preview */}
        <div className="mb-4">
          <p className="text-xs font-medium text-muted-foreground mb-1">Your Pitch</p>
          <p className="text-sm line-clamp-2">{application.pitch}</p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => onViewDetails?.(application)}
          >
            <Eye className="w-4 h-4 mr-2" />
            View Details
          </Button>
          <Link href={`/creator/marketplace/${campaign.id}`} className="flex-1">
            <Button variant="ghost" className="w-full">
              View Campaign
            </Button>
          </Link>
        </div>

        {/* Acceptance/Rejection Info */}
        {application.acceptedAt && (
          <p className="text-xs text-green-600 dark:text-green-500 mt-3 text-center">
            Accepted {formatRelativeTime(application.acceptedAt)}
          </p>
        )}
        {application.rejectedAt && (
          <p className="text-xs text-red-600 dark:text-red-500 mt-3 text-center">
            Rejected {formatRelativeTime(application.rejectedAt)}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
