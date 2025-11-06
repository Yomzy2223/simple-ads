'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Wallet, FileX } from 'lucide-react';
import { useAuth } from '@/app/_providers/auth-provider';
import { usePaymentData } from './_hooks/use-payment-data';
import { PaymentStats } from './_components/payment-stats';
import { BalanceOverview } from './_components/balance-overview';
import { PaymentMethodCard } from './_components/payment-method-card';
import { PaymentMethodForm, PaymentMethodFormData } from './_components/payment-method-form';
import { WithdrawalForm } from './_components/withdrawal-form';
import { WithdrawalCard } from './_components/withdrawal-card';
import { TransactionCard } from './_components/transaction-card';
import { TransactionList } from './_components/transaction-list';
import Link from 'next/link';
import { WITHDRAWAL_STATUSES } from '@/app/_lib/constants';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

export default function PaymentsPage() {
  const { user } = useAuth();
  const {
    balance,
    paymentMethods,
    defaultPaymentMethod,
    transactions,
    recentTransactions,
    withdrawals,
    stats,
    filters,
    setFilters,
  } = usePaymentData({ userId: user?.id || 'creator-1' });

  const [isPaymentMethodDialogOpen, setIsPaymentMethodDialogOpen] = useState(false);
  const [isWithdrawalDialogOpen, setIsWithdrawalDialogOpen] = useState(false);
  const [withdrawalStatusFilter, setWithdrawalStatusFilter] = useState('all');

  // Filter withdrawals by status
  const filteredWithdrawals = withdrawalStatusFilter === 'all'
    ? withdrawals
    : withdrawals.filter((wd) => wd.status === withdrawalStatusFilter);

  const handleAddPaymentMethod = (data: PaymentMethodFormData) => {
    console.log('Adding payment method:', data);
    // In production, this would make an API call
    // For demo, just show success message
    alert('Payment method added successfully!');
  };

  const handleSetDefaultPaymentMethod = (id: string) => {
    console.log('Setting default payment method:', id);
    alert('Payment method set as default!');
  };

  const handleDeletePaymentMethod = (id: string) => {
    if (confirm('Are you sure you want to delete this payment method?')) {
      console.log('Deleting payment method:', id);
      alert('Payment method deleted!');
    }
  };

  const handleWithdrawal = (data: { amount: number; paymentMethodId: string }) => {
    console.log('Requesting withdrawal:', data);
    alert(`Withdrawal request of $${data.amount} submitted successfully!`);
  };

  if (!balance) {
    return (
      <div className="container mx-auto p-6">
        <Alert>
          <AlertCircle className="w-4 h-4" />
          <AlertDescription>Loading payment information...</AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Payments & Withdrawals</h1>
          <p className="text-muted-foreground mt-1">
            Manage your earnings, payment methods, and withdrawal requests
          </p>
        </div>
        <Button onClick={() => setIsWithdrawalDialogOpen(true)} size="lg">
          <Wallet className="w-4 h-4 mr-2" />
          Request Withdrawal
        </Button>
      </div>

      {/* Stats */}
      <PaymentStats
        balance={balance}
        earningsTrend={stats.earningsTrend}
        withdrawalsTrend={stats.withdrawalsTrend}
      />

      {/* Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="methods">Payment Methods</TabsTrigger>
          <TabsTrigger value="withdrawals">Withdrawals</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Balance Overview */}
            <BalanceOverview balance={balance} />

            {/* Quick Withdraw */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Withdraw</CardTitle>
                <CardDescription>Request a withdrawal to your default payment method</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {defaultPaymentMethod ? (
                  <>
                    <div className="p-4 bg-muted rounded-lg">
                      <div className="text-sm text-muted-foreground mb-1">Default Payment Method</div>
                      <div className="font-semibold">
                        {defaultPaymentMethod.type === 'paypal' && `PayPal - ${defaultPaymentMethod.email}`}
                        {defaultPaymentMethod.type === 'bank_account' && `${defaultPaymentMethod.bankName} - ****${defaultPaymentMethod.accountNumber}`}
                        {defaultPaymentMethod.type === 'stripe' && `${defaultPaymentMethod.brand} - ****${defaultPaymentMethod.last4}`}
                      </div>
                    </div>
                    <Button
                      className="w-full"
                      onClick={() => setIsWithdrawalDialogOpen(true)}
                      disabled={balance.available === 0}
                    >
                      Withdraw {balance.available > 0 && `Available Balance`}
                    </Button>
                    {balance.available === 0 && (
                      <p className="text-xs text-muted-foreground text-center">
                        No funds available to withdraw
                      </p>
                    )}
                  </>
                ) : (
                  <Alert>
                    <AlertCircle className="w-4 h-4" />
                    <AlertDescription>
                      Please add a payment method to request withdrawals
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Recent Transactions */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Transactions</CardTitle>
                  <CardDescription>Your latest financial activity</CardDescription>
                </div>
                <Link href="#" onClick={(e) => {
                  e.preventDefault();
                  const tabsElement = document.querySelector('[value="transactions"]');
                  if (tabsElement) {
                    (tabsElement as HTMLElement).click();
                  }
                }}>
                  <Button variant="ghost" size="sm">View All</Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentTransactions.length > 0 ? (
                recentTransactions.slice(0, 5).map((transaction) => (
                  <TransactionCard key={transaction.id} transaction={transaction} />
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="p-4 bg-muted rounded-full mb-4">
                    <FileX className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">No transactions yet</h3>
                  <p className="text-sm text-muted-foreground max-w-sm">
                    Your transactions will appear here once you start earning from campaigns
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Payment Methods Tab */}
        <TabsContent value="methods" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Payment Methods</CardTitle>
                  <CardDescription>Manage how you receive your earnings</CardDescription>
                </div>
                <Button onClick={() => setIsPaymentMethodDialogOpen(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Method
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {paymentMethods.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {paymentMethods.map((method) => (
                    <PaymentMethodCard
                      key={method.id}
                      paymentMethod={method}
                      onSetDefault={handleSetDefaultPaymentMethod}
                      onDelete={handleDeletePaymentMethod}
                    />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="p-4 bg-muted rounded-full mb-4">
                    <Wallet className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">No payment methods yet</h3>
                  <p className="text-sm text-muted-foreground max-w-sm mb-4">
                    Add a payment method to receive your earnings
                  </p>
                  <Button onClick={() => setIsPaymentMethodDialogOpen(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Payment Method
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Withdrawals Tab */}
        <TabsContent value="withdrawals" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Withdrawal History</CardTitle>
                  <CardDescription>Track your withdrawal requests and their status</CardDescription>
                </div>
                <Button onClick={() => setIsWithdrawalDialogOpen(true)}>
                  <Wallet className="w-4 h-4 mr-2" />
                  New Withdrawal
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Status Filter */}
              <div className="flex items-center gap-4">
                <Select value={withdrawalStatusFilter} onValueChange={setWithdrawalStatusFilter}>
                  <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    {WITHDRAWAL_STATUSES.map((status) => (
                      <SelectItem key={status.value} value={status.value}>
                        {status.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {withdrawalStatusFilter !== 'all' && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setWithdrawalStatusFilter('all')}
                  >
                    Clear filter
                  </Button>
                )}
              </div>

              {/* Withdrawal List */}
              {filteredWithdrawals.length > 0 ? (
                <div className="space-y-4">
                  {filteredWithdrawals.map((withdrawal) => (
                    <WithdrawalCard key={withdrawal.id} withdrawal={withdrawal} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="p-4 bg-muted rounded-full mb-4">
                    <Wallet className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">No withdrawals found</h3>
                  <p className="text-sm text-muted-foreground max-w-sm mb-4">
                    {withdrawalStatusFilter !== 'all'
                      ? 'No withdrawals match the selected status filter'
                      : 'You haven\'t requested any withdrawals yet'}
                  </p>
                  {withdrawalStatusFilter === 'all' && (
                    <Button onClick={() => setIsWithdrawalDialogOpen(true)}>
                      <Wallet className="w-4 h-4 mr-2" />
                      Request Withdrawal
                    </Button>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Transactions Tab */}
        <TabsContent value="transactions" className="space-y-6">
          <TransactionList
            transactions={transactions}
            filters={filters}
            onFilterChange={setFilters}
          />
        </TabsContent>
      </Tabs>

      {/* Dialogs */}
      <PaymentMethodForm
        open={isPaymentMethodDialogOpen}
        onOpenChange={setIsPaymentMethodDialogOpen}
        onSubmit={handleAddPaymentMethod}
      />

      <WithdrawalForm
        open={isWithdrawalDialogOpen}
        onOpenChange={setIsWithdrawalDialogOpen}
        availableBalance={balance.available}
        paymentMethods={paymentMethods}
        onSubmit={handleWithdrawal}
      />
    </div>
  );
}
