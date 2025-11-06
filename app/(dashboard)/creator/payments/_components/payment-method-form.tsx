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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { PaymentMethodType } from '@/app/_lib/types';
import { PAYMENT_METHOD_TYPES } from '@/app/_lib/constants';
import { Building2, CreditCard, Mail } from 'lucide-react';

interface PaymentMethodFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: PaymentMethodFormData) => void;
}

export interface PaymentMethodFormData {
  type: PaymentMethodType;
  // PayPal
  email?: string;
  // Bank Account
  accountHolderName?: string;
  accountNumber?: string;
  routingNumber?: string;
  bankName?: string;
  // Stripe
  cardNumber?: string;
  expiryMonth?: string;
  expiryYear?: string;
  cvv?: string;
}

export function PaymentMethodForm({ open, onOpenChange, onSubmit }: PaymentMethodFormProps) {
  const [type, setType] = useState<PaymentMethodType>('paypal');
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<PaymentMethodFormData>({
    type: 'paypal',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    onSubmit({ ...formData, type });
    setIsLoading(false);
    onOpenChange(false);

    // Reset form
    setFormData({ type: 'paypal' });
    setType('paypal');
  };

  const handleTypeChange = (newType: PaymentMethodType) => {
    setType(newType);
    setFormData({ type: newType });
  };

  const getIcon = (methodType: PaymentMethodType) => {
    switch (methodType) {
      case 'paypal':
        return <Mail className="w-5 h-5" />;
      case 'bank_account':
        return <Building2 className="w-5 h-5" />;
      case 'stripe':
        return <CreditCard className="w-5 h-5" />;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Add Payment Method</DialogTitle>
            <DialogDescription>
              Add a new payment method to receive your earnings
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-6">
            {/* Payment Method Type Selection */}
            <div className="space-y-3">
              <Label>Payment Method Type</Label>
              <RadioGroup value={type} onValueChange={handleTypeChange}>
                {PAYMENT_METHOD_TYPES.map((method) => (
                  <div
                    key={method.value}
                    className="flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:border-primary"
                    onClick={() => handleTypeChange(method.value as PaymentMethodType)}
                  >
                    <RadioGroupItem value={method.value} id={method.value} />
                    <div className="flex items-center gap-3 flex-1">
                      {getIcon(method.value as PaymentMethodType)}
                      <div className="flex-1">
                        <Label htmlFor={method.value} className="cursor-pointer font-semibold">
                          {method.label}
                        </Label>
                        <p className="text-sm text-muted-foreground">{method.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </RadioGroup>
            </div>

            {/* PayPal Form */}
            {type === 'paypal' && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">PayPal Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email || ''}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                  <p className="text-xs text-muted-foreground">
                    Enter the email associated with your PayPal account
                  </p>
                </div>
              </div>
            )}

            {/* Bank Account Form */}
            {type === 'bank_account' && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="accountHolderName">Account Holder Name</Label>
                  <Input
                    id="accountHolderName"
                    placeholder="John Doe"
                    value={formData.accountHolderName || ''}
                    onChange={(e) => setFormData({ ...formData, accountHolderName: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bankName">Bank Name</Label>
                  <Input
                    id="bankName"
                    placeholder="Chase Bank"
                    value={formData.bankName || ''}
                    onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="routingNumber">Routing Number</Label>
                    <Input
                      id="routingNumber"
                      placeholder="123456789"
                      value={formData.routingNumber || ''}
                      onChange={(e) => setFormData({ ...formData, routingNumber: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="accountNumber">Account Number</Label>
                    <Input
                      id="accountNumber"
                      placeholder="1234567890"
                      value={formData.accountNumber || ''}
                      onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Transfers typically take 3-5 business days
                </p>
              </div>
            )}

            {/* Stripe/Card Form */}
            {type === 'stripe' && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="cardNumber">Card Number</Label>
                  <Input
                    id="cardNumber"
                    placeholder="4242 4242 4242 4242"
                    value={formData.cardNumber || ''}
                    onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                    required
                  />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="expiryMonth">Month</Label>
                    <Input
                      id="expiryMonth"
                      placeholder="MM"
                      maxLength={2}
                      value={formData.expiryMonth || ''}
                      onChange={(e) => setFormData({ ...formData, expiryMonth: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="expiryYear">Year</Label>
                    <Input
                      id="expiryYear"
                      placeholder="YY"
                      maxLength={2}
                      value={formData.expiryYear || ''}
                      onChange={(e) => setFormData({ ...formData, expiryYear: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cvv">CVV</Label>
                    <Input
                      id="cvv"
                      placeholder="123"
                      maxLength={4}
                      value={formData.cvv || ''}
                      onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Fast transfer to your debit card (1-2 business days)
                </p>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Adding...' : 'Add Payment Method'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
