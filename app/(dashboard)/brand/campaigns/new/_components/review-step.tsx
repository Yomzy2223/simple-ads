import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { PlatformBadge } from '@/app/_components/platform-badge';
import { formatCurrency, formatNumber } from '@/app/_lib/utils';
import { CATEGORIES } from '@/app/_lib/constants';
import { Calendar, DollarSign, Target, FileText, Hash } from 'lucide-react';

interface ReviewStepProps {
  formData: any;
}

export function ReviewStep({ formData }: ReviewStepProps) {
  const category = CATEGORIES.find((c) => c.value === formData.category);

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">
        Review your campaign details before publishing. You can edit after publishing.
      </p>

      {/* Basic Info */}
      <Card>
        <CardContent className="p-6 space-y-4">
          <h3 className="font-semibold flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Basic Information
          </h3>
          <Separator />

          <div>
            <p className="text-sm text-muted-foreground mb-1">Campaign Title</p>
            <p className="font-medium text-lg">{formData.title || 'Untitled Campaign'}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-1">Category</p>
            <Badge variant="secondary">
              {category?.icon} {category?.label}
            </Badge>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-1">Description</p>
            <p className="text-sm">{formData.description || 'No description provided'}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-1">Deadline</p>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <p className="text-sm">
                {formData.deadline
                  ? new Date(formData.deadline).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })
                  : 'No deadline set'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Deliverables */}
      <Card>
        <CardContent className="p-6 space-y-4">
          <h3 className="font-semibold">📦 Deliverables</h3>
          <Separator />

          {formData.deliverables.length === 0 ? (
            <p className="text-sm text-muted-foreground">No deliverables added</p>
          ) : (
            <div className="space-y-3">
              {formData.deliverables.map((deliverable: any) => (
                <div key={deliverable.id} className="p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-2 mb-2">
                    <PlatformBadge platform={deliverable.platform} />
                    <span className="font-medium capitalize">{deliverable.type}</span>
                    <Badge variant="outline">× {deliverable.quantity}</Badge>
                  </div>
                  {deliverable.specifications && (
                    <p className="text-sm text-muted-foreground">{deliverable.specifications}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Targeting */}
      <Card>
        <CardContent className="p-6 space-y-4">
          <h3 className="font-semibold flex items-center gap-2">
            <Target className="w-5 h-5" />
            Creator Targeting
          </h3>
          <Separator />

          <div>
            <p className="text-sm text-muted-foreground mb-2">Target Niches</p>
            <div className="flex flex-wrap gap-2">
              {formData.targetNiche.length === 0 ? (
                <span className="text-sm text-muted-foreground">No niches selected</span>
              ) : (
                formData.targetNiche.map((niche: string) => {
                  const cat = CATEGORIES.find((c) => c.value === niche);
                  return (
                    <Badge key={niche} variant="secondary">
                      {cat?.icon} {cat?.label}
                    </Badge>
                  );
                })
              )}
            </div>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-2">Platforms</p>
            <div className="flex flex-wrap gap-2">
              {formData.platforms.length === 0 ? (
                <span className="text-sm text-muted-foreground">No platforms selected</span>
              ) : (
                formData.platforms.map((platform: string) => (
                  <PlatformBadge key={platform} platform={platform as any} />
                ))
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Follower Range</p>
              <p className="text-sm font-medium">
                {formatNumber(formData.minFollowers)} - {formatNumber(formData.maxFollowers)}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Min. Engagement</p>
              <p className="text-sm font-medium">{formData.minEngagementRate}%</p>
            </div>
          </div>

          {formData.locations.length > 0 && (
            <div>
              <p className="text-sm text-muted-foreground mb-2">Target Locations</p>
              <div className="flex flex-wrap gap-2">
                {formData.locations.map((location: string) => (
                  <Badge key={location} variant="outline">
                    {location}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Compensation */}
      <Card>
        <CardContent className="p-6 space-y-4">
          <h3 className="font-semibold flex items-center gap-2">
            <DollarSign className="w-5 h-5" />
            Compensation
          </h3>
          <Separator />

          <div>
            <p className="text-sm text-muted-foreground mb-1">Type</p>
            <Badge variant="secondary" className="capitalize">
              {formData.compensationType === 'paid' && '💰 Paid'}
              {formData.compensationType === 'gifted' && '🎁 Product Gifting'}
              {formData.compensationType === 'commission' && '📈 Commission'}
            </Badge>
          </div>

          {formData.compensationType === 'paid' && formData.amount > 0 && (
            <div>
              <p className="text-sm text-muted-foreground mb-1">Amount</p>
              <p className="text-2xl font-bold text-green-600">{formatCurrency(formData.amount)}</p>
              {formData.negotiable && (
                <Badge variant="outline" className="mt-2">
                  Negotiable
                </Badge>
              )}
            </div>
          )}

          {formData.compensationType === 'gifted' && (
            <>
              {formData.productValue > 0 && (
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Product Value</p>
                  <p className="text-lg font-semibold">{formatCurrency(formData.productValue)}</p>
                </div>
              )}
              {formData.productDescription && (
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Product Description</p>
                  <p className="text-sm">{formData.productDescription}</p>
                </div>
              )}
            </>
          )}

          {formData.compensationType === 'commission' && formData.commissionRate > 0 && (
            <div>
              <p className="text-sm text-muted-foreground mb-1">Commission Rate</p>
              <p className="text-2xl font-bold">{formData.commissionRate}%</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Guidelines & Hashtags */}
      <Card>
        <CardContent className="p-6 space-y-4">
          <h3 className="font-semibold flex items-center gap-2">
            <Hash className="w-5 h-5" />
            Guidelines & Hashtags
          </h3>
          <Separator />

          <div>
            <p className="text-sm text-muted-foreground mb-2">Content Guidelines</p>
            {formData.guidelines.length === 0 ? (
              <p className="text-sm text-muted-foreground">No guidelines specified</p>
            ) : (
              <ul className="space-y-2">
                {formData.guidelines.map((guideline: string, index: number) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center mt-0.5">
                      {index + 1}
                    </span>
                    <span>{guideline}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-2">Required Hashtags</p>
            {formData.hashtags.length === 0 ? (
              <p className="text-sm text-muted-foreground">No hashtags required</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {formData.hashtags.map((hashtag: string, index: number) => (
                  <Badge key={index} variant="secondary">
                    {hashtag}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Ready to Publish */}
      <div className="p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900 rounded-lg">
        <p className="text-sm text-green-900 dark:text-green-100">
          ✨ <strong>Ready to publish!</strong> Your campaign will be visible to creators matching
          your criteria immediately.
        </p>
      </div>
    </div>
  );
}
