'use client';

import { Transaction } from '@/app/_lib/types';
import { TransactionCard } from './transaction-card';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, FileX } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { TRANSACTION_TYPES, TRANSACTION_STATUSES } from '@/app/_lib/constants';

interface TransactionListProps {
  transactions: Transaction[];
  filters: {
    transactionType?: string;
    transactionStatus?: string;
    searchQuery?: string;
  };
  onFilterChange: (filters: {
    transactionType?: string;
    transactionStatus?: string;
    searchQuery?: string;
  }) => void;
}

export function TransactionList({ transactions, filters, onFilterChange }: TransactionListProps) {
  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="grid gap-4 md:grid-cols-3">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search transactions..."
                value={filters.searchQuery || ''}
                onChange={(e) =>
                  onFilterChange({ ...filters, searchQuery: e.target.value })
                }
                className="pl-10"
              />
            </div>

            {/* Type Filter */}
            <Select
              value={filters.transactionType || 'all'}
              onValueChange={(value) =>
                onFilterChange({ ...filters, transactionType: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {TRANSACTION_TYPES.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Status Filter */}
            <Select
              value={filters.transactionStatus || 'all'}
              onValueChange={(value) =>
                onFilterChange({ ...filters, transactionStatus: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                {TRANSACTION_STATUSES.map((status) => (
                  <SelectItem key={status.value} value={status.value}>
                    {status.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Results Count */}
      {filters.searchQuery || filters.transactionType !== 'all' || filters.transactionStatus !== 'all' ? (
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Found {transactions.length} transaction{transactions.length !== 1 ? 's' : ''}
          </p>
          <button
            className="text-sm text-primary hover:underline"
            onClick={() =>
              onFilterChange({
                transactionType: 'all',
                transactionStatus: 'all',
                searchQuery: '',
              })
            }
          >
            Clear filters
          </button>
        </div>
      ) : null}

      {/* Transaction List */}
      {transactions.length > 0 ? (
        <div className="space-y-4">
          {transactions.map((transaction) => (
            <TransactionCard key={transaction.id} transaction={transaction} />
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-12">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="p-4 bg-muted rounded-full mb-4">
                <FileX className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-semibold text-lg mb-2">No transactions found</h3>
              <p className="text-sm text-muted-foreground max-w-sm">
                {filters.searchQuery || filters.transactionType !== 'all' || filters.transactionStatus !== 'all'
                  ? 'Try adjusting your filters to see more results'
                  : 'Your transactions will appear here once you start earning'}
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
