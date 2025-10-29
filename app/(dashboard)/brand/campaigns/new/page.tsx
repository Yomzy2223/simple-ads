'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { BasicInfoStep } from './_components/basic-info-step';
import { DeliverablesStep } from './_components/deliverables-step';
import { TargetingStep } from './_components/targeting-step';
import { CompensationStep } from './_components/compensation-step';
import { GuidelinesStep } from './_components/guidelines-step';
import { ReviewStep } from './_components/review-step';
import { Category, Platform, DeliverableType, CompensationType } from '@/app/_lib/types';
import { useAuth } from '@/app/_providers/auth-provider';
import { generateId } from '@/app/_lib/utils';
import { campaigns } from '@/app/_lib/dummy-data';

interface Deliverable {
  id: string;
  platform: Platform;
  type: DeliverableType;
  quantity: number;
  specifications: string;
}

interface CampaignFormData {
  title: string;
  description: string;
  category: Category;
  deliverables: Deliverable[];
  targetNiche: Category[];
  minFollowers: number;
  maxFollowers: number;
  locations: string[];
  platforms: Platform[];
  minEngagementRate: number;
  compensationType: CompensationType;
  amount: number;
  productValue: number;
  productDescription: string;
  commissionRate: number;
  negotiable: boolean;
  deadline: string;
  guidelines: string[];
  hashtags: string[];
  briefFiles: File[];
}

const steps = [
  { id: 1, name: 'Basic Info', description: 'Campaign details' },
  { id: 2, name: 'Deliverables', description: 'Content requirements' },
  { id: 3, name: 'Targeting', description: 'Creator criteria' },
  { id: 4, name: 'Compensation', description: 'Budget & payment' },
  { id: 5, name: 'Guidelines', description: 'Rules & hashtags' },
  { id: 6, name: 'Review', description: 'Confirm & publish' },
];

export default function NewCampaignPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState<CampaignFormData>({
    title: '',
    description: '',
    category: 'lifestyle',
    deliverables: [],
    targetNiche: [],
    minFollowers: 10000,
    maxFollowers: 500000,
    locations: [],
    platforms: [],
    minEngagementRate: 3,
    compensationType: 'paid',
    amount: 0,
    productValue: 0,
    productDescription: '',
    commissionRate: 0,
    negotiable: true,
    deadline: '',
    guidelines: [],
    hashtags: [],
    briefFiles: [],
  });

  const updateFormData = (data: Partial<CampaignFormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Add to dummy data (in real app, this would be an API call)
    const newCampaign = {
      id: generateId(),
      brandId: user?.id || '',
      brand: {
        name: user?.name || '',
        logo: user?.brandProfile?.logo,
        ...user?.brandProfile!,
      },
      title: formData.title,
      description: formData.description,
      category: formData.category,
      status: 'active' as const,
      deliverables: formData.deliverables.map((d) => ({
        id: d.id,
        platform: d.platform,
        type: d.type,
        quantity: d.quantity,
        specifications: d.specifications,
      })),
      targetCreator: {
        niche: formData.targetNiche,
        minFollowers: formData.minFollowers,
        maxFollowers: formData.maxFollowers,
        locations: formData.locations,
        platforms: formData.platforms,
        minEngagementRate: formData.minEngagementRate,
      },
      compensation: {
        type: formData.compensationType,
        amount: formData.compensationType === 'paid' ? formData.amount : undefined,
        productValue: formData.compensationType === 'gifted' ? formData.productValue : undefined,
        productDescription:
          formData.compensationType === 'gifted' ? formData.productDescription : undefined,
        commissionRate:
          formData.compensationType === 'commission' ? formData.commissionRate : undefined,
        negotiable: formData.negotiable,
      },
      deadline: formData.deadline,
      guidelines: formData.guidelines,
      hashtags: formData.hashtags,
      briefAttachments: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      applicationsCount: 0,
      budget: formData.compensationType === 'paid' ? formData.amount : undefined,
    };

    campaigns.push(newCampaign as any);

    setIsSubmitting(false);
    router.push('/brand/campaigns');
  };

  const progress = (currentStep / steps.length) * 100;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Create New Campaign</h1>
          <p className="text-muted-foreground mt-1">
            Fill out the details to launch your campaign
          </p>
        </div>
      </div>

      {/* Progress */}
      <Card>
        <CardContent className="p-6">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">
                Step {currentStep} of {steps.length}
              </span>
              <span className="text-sm text-muted-foreground">{Math.round(progress)}% complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Steps */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
            {steps.map((step) => (
              <div
                key={step.id}
                className={`flex flex-col items-center text-center p-3 rounded-lg transition-colors ${
                  step.id === currentStep
                    ? 'bg-primary text-primary-foreground'
                    : step.id < currentStep
                    ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                    : 'bg-muted'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 ${
                    step.id === currentStep
                      ? 'bg-primary-foreground text-primary'
                      : step.id < currentStep
                      ? 'bg-green-600 text-white'
                      : 'bg-background'
                  }`}
                >
                  {step.id < currentStep ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <span className="text-sm font-semibold">{step.id}</span>
                  )}
                </div>
                <div className="text-xs font-medium">{step.name}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Step Content */}
      <Card>
        <CardHeader>
          <CardTitle>{steps[currentStep - 1].name}</CardTitle>
          <CardDescription>{steps[currentStep - 1].description}</CardDescription>
        </CardHeader>
        <CardContent>
          {currentStep === 1 && (
            <BasicInfoStep formData={formData} updateFormData={updateFormData} />
          )}
          {currentStep === 2 && (
            <DeliverablesStep formData={formData} updateFormData={updateFormData} />
          )}
          {currentStep === 3 && (
            <TargetingStep formData={formData} updateFormData={updateFormData} />
          )}
          {currentStep === 4 && (
            <CompensationStep formData={formData} updateFormData={updateFormData} />
          )}
          {currentStep === 5 && (
            <GuidelinesStep formData={formData} updateFormData={updateFormData} />
          )}
          {currentStep === 6 && <ReviewStep formData={formData} />}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={prevStep} disabled={currentStep === 1}>
          <ArrowLeft className="mr-2 w-4 h-4" />
          Previous
        </Button>

        {currentStep < steps.length ? (
          <Button onClick={nextStep}>
            Next
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        ) : (
          <Button onClick={handleSubmit} disabled={isSubmitting} size="lg">
            {isSubmitting ? 'Publishing...' : 'Publish Campaign'}
          </Button>
        )}
      </div>
    </div>
  );
}
