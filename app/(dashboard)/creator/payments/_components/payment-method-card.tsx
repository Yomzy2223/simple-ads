import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PaymentMethod } from '@/app/_lib/types';
import { Building2, CreditCard, Mail, MoreVertical, Check } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface PaymentMethodCardProps {
  paymentMethod: PaymentMethod;
  onSetDefault?: (id: string) => void;
  onEdit?: (paymentMethod: PaymentMethod) => void;
  onDelete?: (id: string) => void;
}

export function PaymentMethodCard({
  paymentMethod,
  onSetDefault,
  onEdit,
  onDelete,
}: PaymentMethodCardProps) {
  const getIcon = () => {
    switch (paymentMethod.type) {
      case 'paypal':
        return <Mail className="w-5 h-5" />;
      case 'bank_account':
        return <Building2 className="w-5 h-5" />;
      case 'stripe':
        return <CreditCard className="w-5 h-5" />;
    }
  };

  const getDisplayInfo = () => {
    switch (paymentMethod.type) {
      case 'paypal':
        return {
          title: 'PayPal',
          subtitle: paymentMethod.email,
          badge: 'Instant',
        };
      case 'bank_account':
        return {
          title: paymentMethod.bankName || 'Bank Account',
          subtitle: `****${paymentMethod.accountNumber}`,
          badge: '3-5 days',
        };
      case 'stripe':
        return {
          title: `${paymentMethod.brand} ****${paymentMethod.last4}`,
          subtitle: `Expires ${paymentMethod.expiryMonth}/${paymentMethod.expiryYear}`,
          badge: '1-2 days',
        };
    }
  };

  const info = getDisplayInfo();

  return (
    <Card className={paymentMethod.isDefault ? 'border-primary' : ''}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-muted rounded-lg">{getIcon()}</div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold">{info.title}</h3>
                {paymentMethod.isDefault && (
                  <Badge variant="default" className="text-xs">
                    Default
                  </Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground">{info.subtitle}</p>
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {!paymentMethod.isDefault && onSetDefault && (
                <DropdownMenuItem onClick={() => onSetDefault(paymentMethod.id)}>
                  <Check className="w-4 h-4 mr-2" />
                  Set as Default
                </DropdownMenuItem>
              )}
              {onEdit && (
                <DropdownMenuItem onClick={() => onEdit(paymentMethod)}>
                  Edit
                </DropdownMenuItem>
              )}
              {onDelete && (
                <DropdownMenuItem
                  className="text-destructive"
                  onClick={() => onDelete(paymentMethod.id)}
                >
                  Delete
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex items-center justify-between pt-3 border-t">
          <div className="flex items-center gap-2">
            <Badge variant={paymentMethod.isVerified ? 'default' : 'secondary'} className="text-xs">
              {paymentMethod.isVerified ? 'Verified' : 'Pending'}
            </Badge>
            <Badge variant="outline" className="text-xs">
              {info.badge}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
