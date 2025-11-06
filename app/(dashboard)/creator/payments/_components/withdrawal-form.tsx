'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PaymentMethod } from '@/app/_lib/types';
import { formatCurrency } from '@/app/_lib/utils';
import { MINIMUM_WITHDRAWAL_AMOUNT, WITHDRAWAL_PROCESSING_FEE } from '@/app/_lib/constants';
import { AlertCircle, Building2, CreditCard, Mail } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface WithdrawalFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  availableBalance: number;
  paymentMethods: PaymentMethod[];
  onSubmit: (data: { amount: number; paymentMethodId: string }) => void;
}

export function WithdrawalForm({
  open,
  onOpenChange,
  availableBalance,
  paymentMethods,
  onSubmit,
}: WithdrawalFormProps) {
  const [amount, setAmount] = useState('');
  const [paymentMethodId, setPaymentMethodId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const numAmount = parseFloat(amount) || 0;
  const processingFee = numAmount > 0 ? WITHDRAWAL_PROCESSING_FEE : 0;
  const netAmount = numAmount - processingFee;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (numAmount < MINIMUM_WITHDRAWAL_AMOUNT) {
      setError(`Minimum withdrawal amount is ${formatCurrency(MINIMUM_WITHDRAWAL_AMOUNT)}`);
      return;
    }

    if (numAmount > availableBalance) {
      setError('Insufficient balance');
      return;
    }

    if (!paymentMethodId) {
      setError('Please select a payment method');
      return;
    }

    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    onSubmit({ amount: numAmount, paymentMethodId });
    setIsLoading(false);
    onOpenChange(false);

    // Reset form
    setAmount('');
    setPaymentMethodId('');
    setError('');
  };

  const getPaymentMethodIcon = (type: string) => {
    switch (type) {
      case 'paypal':
        return <Mail className="w-4 h-4" />;
      case 'bank_account':
        return <Building2 className="w-4 h-4" />;
      case 'stripe':
        return <CreditCard className="w-4 h-4" />;
    }
  };

  const getPaymentMethodLabel = (pm: PaymentMethod) => {
    switch (pm.type) {
      case 'paypal':
        return `PayPal - ${pm.email}`;
      case 'bank_account':
        return `${pm.bankName} - ****${pm.accountNumber}`;
      case 'stripe':
        return `${pm.brand} - ****${pm.last4}`;
    }
  };

  // Set default payment method on open
  const defaultMethod = paymentMethods.find((pm) => pm.isDefault);
  if (open && !paymentMethodId && defaultMethod) {
    setPaymentMethodId(defaultMethod.id);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Request Withdrawal</DialogTitle>
            <DialogDescription>
              Transfer your available earnings to your payment method
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-6">
            {/* Available Balance */}
            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">Available Balance</span>
                <span className="text-2xl font-bold">{formatCurrency(availableBalance)}</span>
              </div>
            </div>

            {/* Amount Input */}
            <div className="space-y-2">
              <Label htmlFor="amount">Withdrawal Amount</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  min={MINIMUM_WITHDRAWAL_AMOUNT}
                  max={availableBalance}
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="pl-7"
                  required
                />
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Minimum: {formatCurrency(MINIMUM_WITHDRAWAL_AMOUNT)}</span>
                <button
                  type="button"
                  className="text-primary hover:underline"
                  onClick={() => setAmount(availableBalance.toString())}
                >
                  Withdraw all
                </button>
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="space-y-2">
              <Label htmlFor="paymentMethod">Payment Method</Label>
              {paymentMethods.length > 0 ? (
                <Select value={paymentMethodId} onValueChange={setPaymentMethodId} required>
                  <SelectTrigger id="paymentMethod">
                    <SelectValue placeholder="Select payment method" />
                  </SelectTrigger>
                  <SelectContent>
                    {paymentMethods.map((pm) => (
                      <SelectItem key={pm.id} value={pm.id}>
                        <div className="flex items-center gap-2">
                          {getPaymentMethodIcon(pm.type)}
                          {getPaymentMethodLabel(pm)}
                          {pm.isDefault && (
                            <span className="text-xs text-muted-foreground">(Default)</span>
                          )}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <Alert>
                  <AlertCircle className="w-4 h-4" />
                  <AlertDescription>
                    Please add a payment method before requesting a withdrawal
                  </AlertDescription>
                </Alert>
              )}
            </div>

            {/* Breakdown */}
            {numAmount > 0 && (
              <div className="space-y-3 p-4 bg-muted rounded-lg">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Withdrawal Amount</span>
                  <span className="font-medium">{formatCurrency(numAmount)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Processing Fee</span>
                  <span className="font-medium">-{formatCurrency(processingFee)}</span>
                </div>
                <div className="pt-3 border-t border-border flex items-center justify-between">
                  <span className="font-semibold">You'll Receive</span>
                  <span className="text-lg font-bold text-green-600 dark:text-green-500">
                    {formatCurrency(netAmount)}
                  </span>
                </div>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="w-4 h-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {/* Info */}
            <p className="text-xs text-muted-foreground">
              Withdrawals are typically processed within 1-5 business days depending on your payment
              method. You'll receive an email confirmation once the withdrawal is complete.
            </p>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                onOpenChange(false);
                setError('');
              }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading || paymentMethods.length === 0 || numAmount === 0}
            >
              {isLoading ? 'Processing...' : 'Request Withdrawal'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
