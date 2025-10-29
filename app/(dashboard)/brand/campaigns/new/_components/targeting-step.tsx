'use client';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { CATEGORIES, COUNTRIES } from '@/app/_lib/constants';
import { Category, Platform } from '@/app/_lib/types';
import { formatNumber } from '@/app/_lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface TargetingStepProps {
  formData: any;
  updateFormData: (data: any) => void;
}

export function TargetingStep({ formData, updateFormData }: TargetingStepProps) {
  const toggleNiche = (niche: Category) => {
    const niches = formData.targetNiche.includes(niche)
      ? formData.targetNiche.filter((n: Category) => n !== niche)
      : [...formData.targetNiche, niche];
    updateFormData({ targetNiche: niches });
  };

  const togglePlatform = (platform: Platform) => {
    const platforms = formData.platforms.includes(platform)
      ? formData.platforms.filter((p: Platform) => p !== platform)
      : [...formData.platforms, platform];
    updateFormData({ platforms });
  };

  const toggleLocation = (location: string) => {
    const locations = formData.locations.includes(location)
      ? formData.locations.filter((l: string) => l !== location)
      : [...formData.locations, location];
    updateFormData({ locations });
  };

  return (
    <div className="space-y-8">
      {/* Niche */}
      <div className="space-y-3">
        <Label>Target Niche (Select all that apply)</Label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.value}
              onClick={() => toggleNiche(cat.value)}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                formData.targetNiche.includes(cat.value)
                  ? 'border-primary bg-primary/5'
                  : 'border-muted hover:border-primary/50'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-2xl">{cat.icon}</span>
                <span className="font-medium">{cat.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Platforms */}
      <div className="space-y-3">
        <Label>Target Platforms</Label>
        <div className="grid grid-cols-2 gap-3">
          {['instagram', 'tiktok', 'youtube', 'twitter'].map((platform) => (
            <div
              key={platform}
              onClick={() => togglePlatform(platform as Platform)}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                formData.platforms.includes(platform)
                  ? 'border-primary bg-primary/5'
                  : 'border-muted hover:border-primary/50'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-xl">
                  {platform === 'instagram' && '📷'}
                  {platform === 'tiktok' && '🎵'}
                  {platform === 'youtube' && '▶️'}
                  {platform === 'twitter' && '🐦'}
                </span>
                <span className="font-medium capitalize">{platform}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Follower Range */}
      <div className="space-y-4">
        <Label>Follower Range</Label>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sm text-muted-foreground">Minimum</Label>
              <Input
                type="number"
                value={formData.minFollowers}
                onChange={(e) => updateFormData({ minFollowers: parseInt(e.target.value) })}
                min={0}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm text-muted-foreground">Maximum</Label>
              <Input
                type="number"
                value={formData.maxFollowers}
                onChange={(e) => updateFormData({ maxFollowers: parseInt(e.target.value) })}
                min={formData.minFollowers}
              />
            </div>
          </div>
          <div className="text-sm text-muted-foreground text-center">
            {formatNumber(formData.minFollowers)} - {formatNumber(formData.maxFollowers)} followers
          </div>
        </div>
      </div>

      {/* Engagement Rate */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label>Minimum Engagement Rate</Label>
          <span className="text-sm font-medium">{formData.minEngagementRate}%</span>
        </div>
        <Slider
          value={[formData.minEngagementRate]}
          onValueChange={([value]) => updateFormData({ minEngagementRate: value })}
          min={0}
          max={10}
          step={0.5}
        />
        <p className="text-xs text-muted-foreground">
          Higher engagement rates typically indicate a more active audience
        </p>
      </div>

      {/* Locations */}
      <div className="space-y-3">
        <Label>Target Locations (Optional)</Label>
        <div className="grid grid-cols-2 gap-2">
          {COUNTRIES.slice(0, 10).map((country) => (
            <div key={country} className="flex items-center space-x-2">
              <Checkbox
                id={country}
                checked={formData.locations.includes(country)}
                onCheckedChange={() => toggleLocation(country)}
              />
              <label
                htmlFor={country}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                {country}
              </label>
            </div>
          ))}
        </div>
        {formData.locations.length === 0 && (
          <p className="text-xs text-muted-foreground">No location restrictions</p>
        )}
      </div>
    </div>
  );
}
