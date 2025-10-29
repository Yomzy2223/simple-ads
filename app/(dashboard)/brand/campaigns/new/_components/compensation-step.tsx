import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { CompensationType } from '@/app/_lib/types';
import { formatCurrency } from '@/app/_lib/utils';

interface CompensationStepProps {
  formData: any;
  updateFormData: (data: any) => void;
}

export function CompensationStep({ formData, updateFormData }: CompensationStepProps) {
  return (
    <div className="space-y-8">
      {/* Compensation Type */}
      <div className="space-y-4">
        <Label>Compensation Type</Label>
        <RadioGroup
          value={formData.compensationType}
          onValueChange={(value: CompensationType) => updateFormData({ compensationType: value })}
        >
          <div className="space-y-3">
            {/* Paid */}
            <div
              className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                formData.compensationType === 'paid'
                  ? 'border-primary bg-primary/5'
                  : 'border-muted hover:border-primary/50'
              }`}
              onClick={() => updateFormData({ compensationType: 'paid' })}
            >
              <div className="flex items-start gap-3">
                <RadioGroupItem value="paid" id="paid" />
                <div className="flex-1">
                  <Label htmlFor="paid" className="cursor-pointer">
                    💰 Paid Campaign
                  </Label>
                  <p className="text-sm text-muted-foreground mt-1">
                    Pay creators a fixed amount for their work
                  </p>
                </div>
              </div>
            </div>

            {/* Gifted */}
            <div
              className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                formData.compensationType === 'gifted'
                  ? 'border-primary bg-primary/5'
                  : 'border-muted hover:border-primary/50'
              }`}
              onClick={() => updateFormData({ compensationType: 'gifted' })}
            >
              <div className="flex items-start gap-3">
                <RadioGroupItem value="gifted" id="gifted" />
                <div className="flex-1">
                  <Label htmlFor="gifted" className="cursor-pointer">
                    🎁 Product Gifting
                  </Label>
                  <p className="text-sm text-muted-foreground mt-1">
                    Send products or services in exchange for content
                  </p>
                </div>
              </div>
            </div>

            {/* Commission */}
            <div
              className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                formData.compensationType === 'commission'
                  ? 'border-primary bg-primary/5'
                  : 'border-muted hover:border-primary/50'
              }`}
              onClick={() => updateFormData({ compensationType: 'commission' })}
            >
              <div className="flex items-start gap-3">
                <RadioGroupItem value="commission" id="commission" />
                <div className="flex-1">
                  <Label htmlFor="commission" className="cursor-pointer">
                    📈 Commission-Based
                  </Label>
                  <p className="text-sm text-muted-foreground mt-1">
                    Pay creators a percentage of sales they generate
                  </p>
                </div>
              </div>
            </div>
          </div>
        </RadioGroup>
      </div>

      {/* Paid Amount */}
      {formData.compensationType === 'paid' && (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="amount">
              Payment Amount <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                $
              </span>
              <Input
                id="amount"
                type="number"
                placeholder="0"
                value={formData.amount || ''}
                onChange={(e) => updateFormData({ amount: parseFloat(e.target.value) })}
                className="pl-7"
                min={0}
                step={100}
              />
            </div>
            {formData.amount > 0 && (
              <p className="text-sm text-green-600 font-medium">
                {formatCurrency(formData.amount)}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div>
              <Label htmlFor="negotiable">Negotiable Rate</Label>
              <p className="text-xs text-muted-foreground mt-1">
                Allow creators to propose different rates
              </p>
            </div>
            <Switch
              id="negotiable"
              checked={formData.negotiable}
              onCheckedChange={(checked) => updateFormData({ negotiable: checked })}
            />
          </div>
        </div>
      )}

      {/* Product Gifting */}
      {formData.compensationType === 'gifted' && (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="productValue">
              Estimated Product Value <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                $
              </span>
              <Input
                id="productValue"
                type="number"
                placeholder="0"
                value={formData.productValue || ''}
                onChange={(e) => updateFormData({ productValue: parseFloat(e.target.value) })}
                className="pl-7"
                min={0}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="productDescription">
              Product Description <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="productDescription"
              placeholder="Describe what products/services you'll provide..."
              value={formData.productDescription}
              onChange={(e) => updateFormData({ productDescription: e.target.value })}
              rows={4}
            />
          </div>
        </div>
      )}

      {/* Commission Rate */}
      {formData.compensationType === 'commission' && (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="commissionRate">
              Commission Rate (%) <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <Input
                id="commissionRate"
                type="number"
                placeholder="0"
                value={formData.commissionRate || ''}
                onChange={(e) => updateFormData({ commissionRate: parseFloat(e.target.value) })}
                min={0}
                max={100}
                step={1}
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                %
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Percentage of sales attributed to the creator
            </p>
          </div>

          <div className="p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900 rounded-lg">
            <p className="text-sm text-blue-900 dark:text-blue-100">
              💡 <strong>Tip:</strong> Make sure you have tracking in place to measure conversions
              from each creator's unique link or code.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
