import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Transaction } from '@/app/_lib/types';
import { formatCurrency, formatRelativeTime, getStatusColor } from '@/app/_lib/utils';
import {
  ArrowDownLeft,
  ArrowUpRight,
  DollarSign,
  Lock,
  Unlock,
  Percent,
  RotateCcw,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/app/_lib/utils';
import Link from 'next/link';

interface TransactionCardProps {
  transaction: Transaction;
  onClick?: () => void;
}

export function TransactionCard({ transaction, onClick }: TransactionCardProps) {
  const getIcon = () => {
    switch (transaction.type) {
      case 'payment':
        return <ArrowDownLeft className="w-5 h-5 text-green-600" />;
      case 'withdrawal':
        return <ArrowUpRight className="w-5 h-5 text-blue-600" />;
      case 'escrow':
        return <Lock className="w-5 h-5 text-yellow-600" />;
      case 'release':
        return <Unlock className="w-5 h-5 text-green-600" />;
      case 'fee':
        return <Percent className="w-5 h-5 text-red-600" />;
      case 'refund':
        return <RotateCcw className="w-5 h-5 text-orange-600" />;
      default:
        return <DollarSign className="w-5 h-5" />;
    }
  };

  const getTypeLabel = () => {
    switch (transaction.type) {
      case 'payment':
        return 'Payment Received';
      case 'withdrawal':
        return 'Withdrawal';
      case 'escrow':
        return 'Escrowed';
      case 'release':
        return 'Released';
      case 'fee':
        return 'Platform Fee';
      case 'refund':
        return 'Refund';
      default:
        return transaction.type;
    }
  };

  const isPositive = transaction.amount > 0;
  const statusColor = getStatusColor(transaction.status);

  return (
    <Card
      className={cn(
        'transition-all hover:border-primary cursor-pointer',
        onClick && 'hover:shadow-sm'
      )}
      onClick={onClick}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          {/* Icon and Details */}
          <div className="flex items-start gap-4 flex-1 min-w-0">
            <div className="p-3 bg-muted rounded-lg flex-shrink-0">{getIcon()}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold truncate">{getTypeLabel()}</h3>
                <Badge variant={statusColor} className="text-xs flex-shrink-0">
                  {transaction.status}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground line-clamp-1 mb-2">
                {transaction.description}
              </p>

              {/* Campaign Link */}
              {transaction.relatedTo && transaction.relatedTo.type === 'campaign' && (
                <Link
                  href={`/creator/marketplace/${transaction.relatedTo.id}`}
                  className="text-xs text-primary hover:underline inline-flex items-center gap-1"
                  onClick={(e) => e.stopPropagation()}
                >
                  {transaction.relatedTo.title}
                  <ChevronRight className="w-3 h-3" />
                </Link>
              )}

              <p className="text-xs text-muted-foreground mt-2">
                {formatRelativeTime(transaction.createdAt)}
              </p>
            </div>
          </div>

          {/* Amount */}
          <div className="text-right flex-shrink-0">
            <p
              className={cn(
                'text-lg font-bold',
                isPositive
                  ? 'text-green-600 dark:text-green-500'
                  : 'text-red-600 dark:text-red-500'
              )}
            >
              {isPositive ? '+' : ''}
              {formatCurrency(transaction.amount)}
            </p>
            {transaction.completedAt && transaction.completedAt !== transaction.createdAt && (
              <p className="text-xs text-muted-foreground mt-1">
                Completed {formatRelativeTime(transaction.completedAt)}
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
