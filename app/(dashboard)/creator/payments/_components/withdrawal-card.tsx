import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { WithdrawalRequest } from '@/app/_lib/types';
import { formatCurrency, formatDate, formatRelativeTime, getStatusColor } from '@/app/_lib/utils';
import { Building2, CreditCard, Mail, AlertCircle } from 'lucide-react';
import { cn } from '@/app/_lib/utils';

interface WithdrawalCardProps {
  withdrawal: WithdrawalRequest;
}

export function WithdrawalCard({ withdrawal }: WithdrawalCardProps) {
  const getIcon = () => {
    if (!withdrawal.paymentMethod) return null;

    switch (withdrawal.paymentMethod.type) {
      case 'paypal':
        return <Mail className="w-5 h-5" />;
      case 'bank_account':
        return <Building2 className="w-5 h-5" />;
      case 'stripe':
        return <CreditCard className="w-5 h-5" />;
    }
  };

  const getPaymentMethodLabel = () => {
    if (!withdrawal.paymentMethod) return 'Payment method removed';

    const pm = withdrawal.paymentMethod;
    switch (pm.type) {
      case 'paypal':
        return `PayPal - ${pm.email}`;
      case 'bank_account':
        return `${pm.bankName} - ****${pm.accountNumber}`;
      case 'stripe':
        return `${pm.brand} - ****${pm.last4}`;
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'completed':
        return 'default';
      case 'processing':
        return 'secondary';
      case 'pending':
        return 'secondary';
      case 'failed':
        return 'destructive';
      case 'cancelled':
        return 'secondary';
      default:
        return 'default';
    }
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          {/* Icon and Details */}
          <div className="flex items-start gap-4 flex-1 min-w-0">
            <div className="p-3 bg-muted rounded-lg flex-shrink-0">{getIcon()}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold">Withdrawal Request</h3>
                <Badge variant={getStatusBadgeVariant(withdrawal.status)} className="text-xs">
                  {withdrawal.status}
                </Badge>
              </div>

              <p className="text-sm text-muted-foreground truncate mb-3">
                {getPaymentMethodLabel()}
              </p>

              {/* Timeline */}
              <div className="space-y-1.5 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span className="font-medium">Requested:</span>
                  <span>{formatDate(withdrawal.requestedAt)}</span>
                </div>

                {withdrawal.processedAt && (
                  <div className="flex items-center gap-2">
                    <span className="font-medium">Processed:</span>
                    <span>{formatDate(withdrawal.processedAt)}</span>
                  </div>
                )}

                {withdrawal.completedAt && (
                  <div className="flex items-center gap-2">
                    <span className="font-medium">Completed:</span>
                    <span>{formatDate(withdrawal.completedAt)}</span>
                  </div>
                )}

                {withdrawal.estimatedArrival && !withdrawal.completedAt && (
                  <div className="flex items-center gap-2">
                    <span className="font-medium">Est. Arrival:</span>
                    <span>{formatDate(withdrawal.estimatedArrival)}</span>
                  </div>
                )}
              </div>

              {/* Failed Reason */}
              {withdrawal.status === 'failed' && withdrawal.failedReason && (
                <div className="mt-3 flex items-start gap-2 p-2 bg-destructive/10 rounded-md">
                  <AlertCircle className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-destructive">{withdrawal.failedReason}</p>
                </div>
              )}
            </div>
          </div>

          {/* Amount */}
          <div className="text-right flex-shrink-0">
            <p className="text-lg font-bold mb-1">{formatCurrency(withdrawal.amount)}</p>

            <div className="space-y-1 text-xs text-muted-foreground">
              <div>Fee: {formatCurrency(withdrawal.processingFee)}</div>
              <div className={cn(
                "font-semibold",
                withdrawal.status === 'completed' ? "text-green-600 dark:text-green-500" : ""
              )}>
                Net: {formatCurrency(withdrawal.netAmount)}
              </div>
            </div>

            {withdrawal.transactionId && (
              <p className="text-xs text-muted-foreground mt-2">
                ID: {withdrawal.transactionId}
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
