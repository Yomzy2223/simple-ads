import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { formatCurrency } from '@/app/_lib/utils';
import { CreatorBalance } from '@/app/_lib/types';
import { Info } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface BalanceOverviewProps {
  balance: CreatorBalance;
}

export function BalanceOverview({ balance }: BalanceOverviewProps) {
  const totalBalance = balance.available + balance.pending + balance.escrowed;
  const availablePercent = totalBalance > 0 ? (balance.available / totalBalance) * 100 : 0;
  const pendingPercent = totalBalance > 0 ? (balance.pending / totalBalance) * 100 : 0;
  const escrowedPercent = totalBalance > 0 ? (balance.escrowed / totalBalance) * 100 : 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Balance Breakdown</CardTitle>
        <CardDescription>Your earnings across different states</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Available Balance */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-sm font-medium">Available</span>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Info className="w-3.5 h-3.5 text-muted-foreground cursor-help" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="max-w-xs">Funds ready to be withdrawn to your account</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <span className="text-sm font-bold text-green-600 dark:text-green-500">
              {formatCurrency(balance.available)}
            </span>
          </div>
          <Progress value={availablePercent} className="h-2 bg-muted" indicatorClassName="bg-green-500" />
        </div>

        {/* Pending Earnings */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="text-sm font-medium">Pending</span>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Info className="w-3.5 h-3.5 text-muted-foreground cursor-help" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="max-w-xs">Funds being processed or under review</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <span className="text-sm font-bold text-yellow-600 dark:text-yellow-500">
              {formatCurrency(balance.pending)}
            </span>
          </div>
          <Progress value={pendingPercent} className="h-2 bg-muted" indicatorClassName="bg-yellow-500" />
        </div>

        {/* Escrowed Funds */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="text-sm font-medium">Escrowed</span>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Info className="w-3.5 h-3.5 text-muted-foreground cursor-help" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="max-w-xs">Funds held in escrow for active campaigns</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <span className="text-sm font-bold text-blue-600 dark:text-blue-500">
              {formatCurrency(balance.escrowed)}
            </span>
          </div>
          <Progress value={escrowedPercent} className="h-2 bg-muted" indicatorClassName="bg-blue-500" />
        </div>

        {/* Total Balance */}
        <div className="pt-4 border-t">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Total Balance</span>
            <span className="text-lg font-bold">{formatCurrency(totalBalance)}</span>
          </div>
        </div>

        {/* Lifetime Earnings */}
        <div className="pt-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Lifetime Earnings</span>
            <span className="text-base font-semibold text-primary">{formatCurrency(balance.lifetime)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
