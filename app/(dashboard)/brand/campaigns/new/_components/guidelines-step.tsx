'use client';

import { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, X } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface GuidelinesStepProps {
  formData: any;
  updateFormData: (data: any) => void;
}

export function GuidelinesStep({ formData, updateFormData }: GuidelinesStepProps) {
  const [newGuideline, setNewGuideline] = useState('');
  const [newHashtag, setNewHashtag] = useState('');

  const addGuideline = () => {
    if (newGuideline.trim()) {
      updateFormData({
        guidelines: [...formData.guidelines, newGuideline.trim()],
      });
      setNewGuideline('');
    }
  };

  const removeGuideline = (index: number) => {
    updateFormData({
      guidelines: formData.guidelines.filter((_: any, i: number) => i !== index),
    });
  };

  const addHashtag = () => {
    const tag = newHashtag.trim().startsWith('#')
      ? newHashtag.trim()
      : `#${newHashtag.trim()}`;

    if (tag.length > 1) {
      updateFormData({
        hashtags: [...formData.hashtags, tag],
      });
      setNewHashtag('');
    }
  };

  const removeHashtag = (index: number) => {
    updateFormData({
      hashtags: formData.hashtags.filter((_: any, i: number) => i !== index),
    });
  };

  return (
    <div className="space-y-8">
      {/* Guidelines */}
      <div className="space-y-4">
        <div>
          <Label>Content Guidelines</Label>
          <p className="text-sm text-muted-foreground mt-1">
            Provide clear guidelines for creators to follow
          </p>
        </div>

        {/* Existing Guidelines */}
        {formData.guidelines.length > 0 && (
          <div className="space-y-2">
            {formData.guidelines.map((guideline: string, index: number) => (
              <div
                key={index}
                className="flex items-start gap-2 p-3 rounded-lg border bg-muted/50"
              >
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center mt-0.5">
                  {index + 1}
                </span>
                <span className="flex-1 text-sm">{guideline}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 flex-shrink-0"
                  onClick={() => removeGuideline(index)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        )}

        {/* Add Guideline */}
        <div className="flex gap-2">
          <Input
            placeholder="e.g., Must show product in natural lighting"
            value={newGuideline}
            onChange={(e) => setNewGuideline(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addGuideline()}
          />
          <Button onClick={addGuideline} disabled={!newGuideline.trim()}>
            <Plus className="w-4 h-4" />
          </Button>
        </div>

        {/* Suggested Guidelines */}
        {formData.guidelines.length === 0 && (
          <Card>
            <CardContent className="p-4">
              <p className="text-sm font-medium mb-3">💡 Suggested Guidelines:</p>
              <div className="space-y-2">
                {[
                  'Tag our brand account in the post',
                  'Include product demonstration',
                  'Use natural lighting',
                  'Avoid competitor mentions',
                  'Disclose sponsored content (#ad)',
                ].map((suggestion, i) => (
                  <Button
                    key={i}
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-left h-auto py-2"
                    onClick={() => {
                      updateFormData({
                        guidelines: [...formData.guidelines, suggestion],
                      });
                    }}
                  >
                    <Plus className="w-3 h-3 mr-2 flex-shrink-0" />
                    <span className="text-xs">{suggestion}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Hashtags */}
      <div className="space-y-4">
        <div>
          <Label>Required Hashtags</Label>
          <p className="text-sm text-muted-foreground mt-1">
            Hashtags creators must include in their posts
          </p>
        </div>

        {/* Existing Hashtags */}
        {formData.hashtags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {formData.hashtags.map((hashtag: string, index: number) => (
              <Badge key={index} variant="secondary" className="pl-3 pr-1 py-1.5 gap-2">
                <span>{hashtag}</span>
                <button
                  onClick={() => removeHashtag(index)}
                  className="hover:bg-muted rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
          </div>
        )}

        {/* Add Hashtag */}
        <div className="flex gap-2">
          <Input
            placeholder="e.g., #YourBrand or YourBrand"
            value={newHashtag}
            onChange={(e) => setNewHashtag(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addHashtag()}
          />
          <Button onClick={addHashtag} disabled={!newHashtag.trim()}>
            <Plus className="w-4 h-4" />
          </Button>
        </div>

        <p className="text-xs text-muted-foreground">
          Press Enter or click + to add. The # symbol will be added automatically.
        </p>
      </div>

      {/* Additional Notes */}
      <div className="p-4 bg-muted rounded-lg space-y-2">
        <p className="text-sm font-medium">📋 Best Practices</p>
        <ul className="text-xs text-muted-foreground space-y-1">
          <li>• Be specific but not overly restrictive</li>
          <li>• Allow creative freedom within guidelines</li>
          <li>• Include brand safety requirements</li>
          <li>• Specify disclosure requirements (#ad, #sponsored)</li>
          <li>• Mention any prohibited content or topics</li>
        </ul>
      </div>
    </div>
  );
}
