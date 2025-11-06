'use client';

import { useMemo, useState } from 'react';
import {
  Transaction,
  WithdrawalRequest,
  PaymentMethod,
  CreatorBalance,
} from '@/app/_lib/types';
import {
  transactions,
  withdrawalRequests,
  paymentMethods,
  creatorBalances,
} from '@/app/_lib/dummy-data';

interface UsePaymentDataProps {
  userId: string;
}

interface FilterOptions {
  transactionType?: string;
  transactionStatus?: string;
  withdrawalStatus?: string;
  searchQuery?: string;
}

export const usePaymentData = ({ userId }: UsePaymentDataProps) => {
  const [filters, setFilters] = useState<FilterOptions>({
    transactionType: 'all',
    transactionStatus: 'all',
    withdrawalStatus: 'all',
    searchQuery: '',
  });

  // Get user's balance
  const balance = useMemo<CreatorBalance | undefined>(() => {
    return creatorBalances.find((b) => b.userId === userId);
  }, [userId]);

  // Get user's payment methods
  const userPaymentMethods = useMemo<PaymentMethod[]>(() => {
    return paymentMethods.filter((pm) => pm.userId === userId);
  }, [userId]);

  // Get default payment method
  const defaultPaymentMethod = useMemo<PaymentMethod | undefined>(() => {
    return userPaymentMethods.find((pm) => pm.isDefault);
  }, [userPaymentMethods]);

  // Get all user transactions (for demo, showing all transactions)
  // In production, this would filter by userId through collaborations
  const userTransactions = useMemo<Transaction[]>(() => {
    // For demo: Creator-1 gets first 11 transactions, Creator-2 gets next 5, etc.
    const transactionMap: Record<string, Transaction[]> = {
      'creator-1': transactions.slice(0, 11).concat(transactions.slice(27, 30)),
      'creator-2': transactions.slice(11, 16).concat([transactions[26]]),
      'creator-3': transactions.slice(16, 20),
      'creator-4': transactions.slice(20, 23),
      'creator-5': transactions.slice(23, 27),
    };
    return transactionMap[userId] || [];
  }, [userId]);

  // Get filtered transactions
  const filteredTransactions = useMemo<Transaction[]>(() => {
    let filtered = [...userTransactions];

    // Filter by type
    if (filters.transactionType && filters.transactionType !== 'all') {
      filtered = filtered.filter((t) => t.type === filters.transactionType);
    }

    // Filter by status
    if (filters.transactionStatus && filters.transactionStatus !== 'all') {
      filtered = filtered.filter((t) => t.status === filters.transactionStatus);
    }

    // Filter by search query
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      filtered = filtered.filter(
        (t) =>
          t.description.toLowerCase().includes(query) ||
          t.id.toLowerCase().includes(query) ||
          t.relatedTo?.title?.toLowerCase().includes(query)
      );
    }

    // Sort by date (most recent first)
    filtered.sort((a, b) => {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    return filtered;
  }, [userTransactions, filters]);

  // Get user's withdrawal requests
  const userWithdrawals = useMemo<WithdrawalRequest[]>(() => {
    const withdrawals = withdrawalRequests.filter((wd) => wd.userId === userId);

    // Attach payment method details
    return withdrawals.map((wd) => ({
      ...wd,
      paymentMethod: paymentMethods.find((pm) => pm.id === wd.paymentMethodId),
    }));
  }, [userId]);

  // Get filtered withdrawals
  const filteredWithdrawals = useMemo<WithdrawalRequest[]>(() => {
    let filtered = [...userWithdrawals];

    // Filter by status
    if (filters.withdrawalStatus && filters.withdrawalStatus !== 'all') {
      filtered = filtered.filter((wd) => wd.status === filters.withdrawalStatus);
    }

    // Sort by date (most recent first)
    filtered.sort((a, b) => {
      return new Date(b.requestedAt).getTime() - new Date(a.requestedAt).getTime();
    });

    return filtered;
  }, [userWithdrawals, filters]);

  // Calculate stats
  const stats = useMemo(() => {
    const now = new Date();
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());

    // Calculate last month earnings for trend
    const lastMonthEarnings = userTransactions
      .filter((t) => {
        const txnDate = new Date(t.createdAt);
        return (
          t.type === 'payment' &&
          t.status === 'completed' &&
          txnDate >= lastMonth &&
          txnDate < now
        );
      })
      .reduce((sum, t) => sum + t.amount, 0);

    // Calculate previous month earnings for comparison
    const twoMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 2, now.getDate());
    const prevMonthEarnings = userTransactions
      .filter((t) => {
        const txnDate = new Date(t.createdAt);
        return (
          t.type === 'payment' &&
          t.status === 'completed' &&
          txnDate >= twoMonthsAgo &&
          txnDate < lastMonth
        );
      })
      .reduce((sum, t) => sum + t.amount, 0);

    const earningsTrend =
      prevMonthEarnings > 0
        ? ((lastMonthEarnings - prevMonthEarnings) / prevMonthEarnings) * 100
        : lastMonthEarnings > 0
        ? 100
        : 0;

    // Calculate total withdrawals trend
    const lastMonthWithdrawals = userWithdrawals.filter((wd) => {
      const wdDate = new Date(wd.requestedAt);
      return wd.status === 'completed' && wdDate >= lastMonth && wdDate < now;
    }).length;

    const prevMonthWithdrawals = userWithdrawals.filter((wd) => {
      const wdDate = new Date(wd.requestedAt);
      return wd.status === 'completed' && wdDate >= twoMonthsAgo && wdDate < lastMonth;
    }).length;

    const withdrawalsTrend =
      prevMonthWithdrawals > 0
        ? ((lastMonthWithdrawals - prevMonthWithdrawals) / prevMonthWithdrawals) * 100
        : lastMonthWithdrawals > 0
        ? 100
        : 0;

    return {
      available: balance?.available || 0,
      pending: balance?.pending || 0,
      totalWithdrawn: balance?.totalWithdrawn || 0,
      lifetime: balance?.lifetime || 0,
      earningsTrend,
      withdrawalsTrend,
    };
  }, [balance, userTransactions, userWithdrawals]);

  // Recent transactions (last 10)
  const recentTransactions = useMemo<Transaction[]>(() => {
    return filteredTransactions.slice(0, 10);
  }, [filteredTransactions]);

  return {
    balance,
    paymentMethods: userPaymentMethods,
    defaultPaymentMethod,
    transactions: filteredTransactions,
    recentTransactions,
    withdrawals: filteredWithdrawals,
    stats,
    filters,
    setFilters,
  };
};
