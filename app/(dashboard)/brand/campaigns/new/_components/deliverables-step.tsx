'use client';

import { useState } from 'react';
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
import { Card, CardContent } from '@/components/ui/card';
import { Plus, Trash2 } from 'lucide-react';
import { Platform, DeliverableType } from '@/app/_lib/types';
import { DELIVERABLE_TYPES } from '@/app/_lib/constants';
import { PlatformBadge } from '@/app/_components/platform-badge';
import { generateId } from '@/app/_lib/utils';
import { Textarea } from '@/components/ui/textarea';

interface DeliverablesStepProps {
  formData: any;
  updateFormData: (data: any) => void;
}

export function DeliverablesStep({ formData, updateFormData }: DeliverablesStepProps) {
  const [newDeliverable, setNewDeliverable] = useState({
    platform: 'instagram' as Platform,
    type: 'post' as DeliverableType,
    quantity: 1,
    specifications: '',
  });

  const addDeliverable = () => {
    const deliverable = {
      id: generateId(),
      ...newDeliverable,
    };

    updateFormData({
      deliverables: [...formData.deliverables, deliverable],
    });

    setNewDeliverable({
      platform: 'instagram' as Platform,
      type: 'post' as DeliverableType,
      quantity: 1,
      specifications: '',
    });
  };

  const removeDeliverable = (id: string) => {
    updateFormData({
      deliverables: formData.deliverables.filter((d: any) => d.id !== id),
    });
  };

  const availableTypes = DELIVERABLE_TYPES[newDeliverable.platform] || [];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold mb-2">Content Requirements</h3>
        <p className="text-sm text-muted-foreground">
          Specify what content you need creators to produce
        </p>
      </div>

      {/* Existing Deliverables */}
      {formData.deliverables.length > 0 && (
        <div className="space-y-3">
          {formData.deliverables.map((deliverable: any) => (
            <Card key={deliverable.id}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <PlatformBadge platform={deliverable.platform} />
                      <span className="font-medium capitalize">{deliverable.type}</span>
                      <span className="text-sm text-muted-foreground">× {deliverable.quantity}</span>
                    </div>
                    {deliverable.specifications && (
                      <p className="text-sm text-muted-foreground">{deliverable.specifications}</p>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeDeliverable(deliverable.id)}
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Add New Deliverable */}
      <Card>
        <CardContent className="p-6 space-y-4">
          <h4 className="font-medium">Add Deliverable</h4>

          <div className="grid grid-cols-2 gap-4">
            {/* Platform */}
            <div className="space-y-2">
              <Label>Platform</Label>
              <Select
                value={newDeliverable.platform}
                onValueChange={(value: Platform) => {
                  setNewDeliverable({
                    ...newDeliverable,
                    platform: value,
                    type: DELIVERABLE_TYPES[value][0].value as DeliverableType,
                  });
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="instagram">📷 Instagram</SelectItem>
                  <SelectItem value="tiktok">🎵 TikTok</SelectItem>
                  <SelectItem value="youtube">▶️ YouTube</SelectItem>
                  <SelectItem value="twitter">🐦 Twitter</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Type */}
            <div className="space-y-2">
              <Label>Content Type</Label>
              <Select
                value={newDeliverable.type}
                onValueChange={(value: DeliverableType) =>
                  setNewDeliverable({ ...newDeliverable, type: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {availableTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Quantity */}
          <div className="space-y-2">
            <Label>Quantity</Label>
            <Input
              type="number"
              min={1}
              value={newDeliverable.quantity}
              onChange={(e) =>
                setNewDeliverable({ ...newDeliverable, quantity: parseInt(e.target.value) })
              }
            />
          </div>

          {/* Specifications */}
          <div className="space-y-2">
            <Label>Specifications (Optional)</Label>
            <Textarea
              placeholder="e.g., 30-60 seconds, show product in use, natural lighting..."
              value={newDeliverable.specifications}
              onChange={(e) =>
                setNewDeliverable({ ...newDeliverable, specifications: e.target.value })
              }
              rows={3}
            />
          </div>

          <Button onClick={addDeliverable} className="w-full">
            <Plus className="mr-2 w-4 h-4" />
            Add Deliverable
          </Button>
        </CardContent>
      </Card>

      {formData.deliverables.length === 0 && (
        <p className="text-sm text-muted-foreground text-center py-4">
          Add at least one deliverable to continue
        </p>
      )}
    </div>
  );
}
