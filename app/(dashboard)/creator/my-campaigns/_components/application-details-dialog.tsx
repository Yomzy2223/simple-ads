'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Application } from '@/app/_lib/types';
import { formatCurrency, formatDate, formatRelativeTime, getStatusColor } from '@/app/_lib/utils';
import { Building2, Calendar, DollarSign, Package } from 'lucide-react';
import { PLATFORMS } from '@/app/_lib/constants';
import Link from 'next/link';

interface ApplicationDetailsDialogProps {
  application: Application | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ApplicationDetailsDialog({
  application,
  open,
  onOpenChange,
}: ApplicationDetailsDialogProps) {
  if (!application || !application.campaign) return null;

  const campaign = application.campaign;
  const statusColor = getStatusColor(application.status);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start gap-4 mb-2">
            {campaign.brand?.logo && (
              <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center overflow-hidden">
                <img
                  src={campaign.brand.logo}
                  alt={campaign.brand.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="flex-1">
              <DialogTitle className="text-xl">{campaign.title}</DialogTitle>
              {campaign.brand && (
                <DialogDescription className="flex items-center gap-1.5 mt-1">
                  <Building2 className="w-3.5 h-3.5" />
                  {campaign.brand.name}
                </DialogDescription>
              )}
            </div>
            <Badge variant={statusColor}>{application.status}</Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Campaign Info */}
          <div className="space-y-3">
            <h3 className="font-semibold">Campaign Details</h3>
            <p className="text-sm text-muted-foreground">{campaign.description}</p>

            <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Compensation</p>
                  <p className="font-semibold text-sm">
                    {campaign.compensation.type === 'paid' && campaign.compensation.amount
                      ? formatCurrency(campaign.compensation.amount)
                      : campaign.compensation.type === 'gifted'
                      ? `Gift - ${campaign.compensation.productDescription || 'Product'}`
                      : `${campaign.compensation.commissionRate}% Commission`}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Deadline</p>
                  <p className="font-semibold text-sm">{formatDate(campaign.deadline)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Deliverables */}
          <div className="space-y-3">
            <h3 className="font-semibold flex items-center gap-2">
              <Package className="w-4 h-4" />
              Required Deliverables
            </h3>
            <div className="space-y-2">
              {campaign.deliverables.map((deliverable, idx) => {
                const platform = PLATFORMS.find((p) => p.value === deliverable.platform);
                return (
                  <div key={idx} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Badge variant="outline">
                        {platform?.icon} {platform?.label}
                      </Badge>
                      <div>
                        <p className="font-medium text-sm">
                          {deliverable.quantity}x {deliverable.type}
                        </p>
                        {deliverable.specifications && (
                          <p className="text-xs text-muted-foreground">
                            {deliverable.specifications}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Your Application */}
          <div className="space-y-3">
            <h3 className="font-semibold">Your Application</h3>
            <div className="p-4 bg-muted rounded-lg space-y-3">
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Pitch</p>
                <p className="text-sm">{application.pitch}</p>
              </div>

              {application.proposedRate && (
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">Proposed Rate</p>
                  <p className="text-sm font-semibold">{formatCurrency(application.proposedRate)}</p>
                </div>
              )}

              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Sample Work</p>
                <div className="flex items-center gap-2">
                  {application.sampleWork.map((work, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs">
                      {work.title}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-border/50 text-xs text-muted-foreground">
                Applied {formatRelativeTime(application.createdAt)}
              </div>
            </div>
          </div>

          {/* Status Info */}
          {application.acceptedAt && (
            <div className="p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
              <p className="text-sm font-medium text-green-900 dark:text-green-100 mb-1">
                Application Accepted!
              </p>
              <p className="text-xs text-green-700 dark:text-green-300">
                Accepted on {formatDate(application.acceptedAt)}. You can now start working on this
                campaign.
              </p>
            </div>
          )}

          {application.rejectedAt && (
            <div className="p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg">
              <p className="text-sm font-medium text-red-900 dark:text-red-100 mb-1">
                Application Not Selected
              </p>
              <p className="text-xs text-red-700 dark:text-red-300">
                Unfortunately, you were not selected for this campaign. Keep applying to other
                opportunities!
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-2 pt-4 border-t">
            <Link href={`/creator/marketplace/${campaign.id}`} className="flex-1">
              <Button variant="outline" className="w-full">
                View Campaign
              </Button>
            </Link>
            {application.status === 'accepted' && (
              <Link href="/creator/messages" className="flex-1">
                <Button className="w-full">Message Brand</Button>
              </Link>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
