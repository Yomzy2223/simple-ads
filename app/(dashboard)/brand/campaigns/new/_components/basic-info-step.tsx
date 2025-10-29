import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CATEGORIES } from '@/app/_lib/constants';

interface BasicInfoStepProps {
  formData: any;
  updateFormData: (data: any) => void;
}

export function BasicInfoStep({ formData, updateFormData }: BasicInfoStepProps) {
  return (
    <div className="space-y-6">
      {/* Campaign Title */}
      <div className="space-y-2">
        <Label htmlFor="title">
          Campaign Title <span className="text-red-500">*</span>
        </Label>
        <Input
          id="title"
          placeholder="e.g., Summer Skincare Launch Campaign"
          value={formData.title}
          onChange={(e) => updateFormData({ title: e.target.value })}
          required
        />
        <p className="text-xs text-muted-foreground">
          A clear, descriptive title that creators will see
        </p>
      </div>

      {/* Category */}
      <div className="space-y-2">
        <Label htmlFor="category">
          Category <span className="text-red-500">*</span>
        </Label>
        <Select value={formData.category} onValueChange={(value) => updateFormData({ category: value })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {CATEGORIES.map((cat) => (
              <SelectItem key={cat.value} value={cat.value}>
                {cat.icon} {cat.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Description */}
      <div className="space-y-2">
        <Label htmlFor="description">
          Campaign Description <span className="text-red-500">*</span>
        </Label>
        <Textarea
          id="description"
          placeholder="Describe your campaign, what you're promoting, and what you're looking for in a creator..."
          value={formData.description}
          onChange={(e) => updateFormData({ description: e.target.value })}
          rows={6}
          required
        />
        <p className="text-xs text-muted-foreground">
          {formData.description.length}/1000 characters
        </p>
      </div>

      {/* Deadline */}
      <div className="space-y-2">
        <Label htmlFor="deadline">
          Campaign Deadline <span className="text-red-500">*</span>
        </Label>
        <Input
          id="deadline"
          type="date"
          value={formData.deadline}
          onChange={(e) => updateFormData({ deadline: e.target.value })}
          min={new Date().toISOString().split('T')[0]}
          required
        />
        <p className="text-xs text-muted-foreground">
          When do you need the content delivered by?
        </p>
      </div>
    </div>
  );
}
