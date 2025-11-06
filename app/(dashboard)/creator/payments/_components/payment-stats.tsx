import { DollarSign, TrendingUp, Wallet, Calendar } from 'lucide-react';
import { StatCard } from '@/app/_components/stat-card';
import { formatCurrency, formatDate } from '@/app/_lib/utils';
import { CreatorBalance } from '@/app/_lib/types';
import { Badge } from '@/components/ui/badge';

interface PaymentStatsProps {
  balance: CreatorBalance;
  earningsTrend: number;
  withdrawalsTrend: number;
}

export function PaymentStats({ balance, earningsTrend, withdrawalsTrend }: PaymentStatsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Available Balance"
        value={formatCurrency(balance.available)}
        icon={Wallet}
        description="Ready to withdraw"
        trend={{
          value: Math.abs(earningsTrend),
          isPositive: earningsTrend >= 0,
        }}
      />

      <StatCard
        title="Pending Earnings"
        value={formatCurrency(balance.pending)}
        icon={DollarSign}
        description="In escrow/processing"
      />

      <StatCard
        title="Total Withdrawn"
        value={formatCurrency(balance.totalWithdrawn)}
        icon={TrendingUp}
        description="Lifetime withdrawals"
        trend={{
          value: Math.abs(withdrawalsTrend),
          isPositive: withdrawalsTrend >= 0,
        }}
      />

      <StatCard
        title="Next Payout"
        value={
          balance.nextPayoutDate ? (
            <span className="text-base">
              {formatDate(balance.nextPayoutDate)}
            </span>
          ) : (
            <Badge variant="default" className="text-sm">
              On Demand
            </Badge>
          )
        }
        icon={Calendar}
        description={balance.lastPayoutDate ? `Last: ${formatDate(balance.lastPayoutDate)}` : undefined}
      />
    </div>
  );
}
