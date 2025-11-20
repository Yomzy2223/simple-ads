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
import { Building2, Calendar, DollarSign, Package, ArrowRight, MessageSquare } from 'lucide-react';
import { PlatformBadge } from '@/app/_components/platform-badge';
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
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto p-0 gap-0">
        <DialogHeader className="p-6 pb-4 border-b">
          <div className="flex items-start gap-4">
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
              <div className="flex items-center justify-between gap-2 mb-1">
                <DialogTitle className="text-xl truncate">{campaign.title}</DialogTitle>
                <Badge variant={statusColor} className="capitalize flex-shrink-0">{application.status}</Badge>
              </div>
              {campaign.brand && (
                <DialogDescription className="flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5" />
                  {campaign.brand.name}
                </DialogDescription>
              )}
            </div>
          </div>
        </DialogHeader>

        <div className="p-6 space-y-8">
          {/* Campaign Info */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Campaign Details</h3>
            <p className="text-sm leading-relaxed">{campaign.description}</p>

            <div className="grid grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg border">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-background rounded-full border">
                  <DollarSign className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium">Compensation</p>
                  <p className="font-semibold text-sm">
                    {campaign.compensation.type === 'paid' && campaign.compensation.amount
                      ? formatCurrency(campaign.compensation.amount)
                      : campaign.compensation.type === 'gifted'
                      ? `Gift - ${campaign.compensation.productDescription || 'Product'}`
                      : `${campaign.compensation.commissionRate}% Commission`}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-background rounded-full border">
                  <Calendar className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium">Deadline</p>
                  <p className="font-semibold text-sm">{formatDate(campaign.deadline)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Deliverables */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              Required Deliverables
            </h3>
            <div className="space-y-2">
              {campaign.deliverables.map((deliverable, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 border rounded-lg bg-card">
                  <div className="flex items-center gap-3">
                    <PlatformBadge platform={deliverable.platform} />
                    <div>
                      <p className="font-medium text-sm">
                        {deliverable.quantity}x {deliverable.type}
                      </p>
                      {deliverable.specifications && (
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {deliverable.specifications}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Your Application */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Your Application</h3>
            <div className="p-4 bg-muted/30 border rounded-lg space-y-4">
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1.5">Pitch</p>
                <p className="text-sm leading-relaxed">{application.pitch}</p>
              </div>

              {application.proposedRate && (
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1.5">Proposed Rate</p>
                  <p className="text-sm font-semibold text-primary">{formatCurrency(application.proposedRate)}</p>
                </div>
              )}

              <div>
                <p className="text-xs font-medium text-muted-foreground mb-2">Sample Work</p>
                <div className="flex flex-wrap gap-2">
                  {application.sampleWork.map((work, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs font-normal">
                      {work.title}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-border/50 text-xs text-muted-foreground flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                Applied {formatRelativeTime(application.createdAt)}
              </div>
            </div>
          </div>

          {/* Status Info */}
          {application.acceptedAt && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-lg">
              <p className="text-sm font-medium text-emerald-900 dark:text-emerald-100 mb-1">
                Application Accepted!
              </p>
              <p className="text-xs text-emerald-700 dark:text-emerald-300 leading-relaxed">
                Accepted on {formatDate(application.acceptedAt)}. You can now start working on this
                campaign.
              </p>
            </div>
          )}

          {application.rejectedAt && (
            <div className="p-4 bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800 rounded-lg">
              <p className="text-sm font-medium text-rose-900 dark:text-rose-100 mb-1">
                Application Not Selected
              </p>
              <p className="text-xs text-rose-700 dark:text-rose-300 leading-relaxed">
                Unfortunately, you were not selected for this campaign. Keep applying to other
                opportunities!
              </p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="p-6 pt-0 flex items-center gap-3">
          <Button variant="outline" className="flex-1" asChild>
            <Link href={`/creator/marketplace/${campaign.id}`}>
              View Campaign <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
          {application.status === 'accepted' && (
            <Button className="flex-1" asChild>
              <Link href="/creator/messages">
                <MessageSquare className="mr-2 w-4 h-4" />
                Message Brand
              </Link>
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
