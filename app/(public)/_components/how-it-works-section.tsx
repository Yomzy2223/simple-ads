import { UserPlus, Search, Handshake, Rocket, CheckCircle, DollarSign } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';

const brandSteps = [
  {
    icon: UserPlus,
    title: 'Create Your Profile',
    description: 'Sign up and set up your brand profile with logo, category, and payment information.',
  },
  {
    icon: Rocket,
    title: 'Launch a Campaign',
    description: 'Post your campaign with deliverables, target audience, budget, and guidelines.',
  },
  {
    icon: Search,
    title: 'Review Applications',
    description: 'Filter and review creator applications based on engagement, niche, and ratings.',
  },
  {
    icon: Handshake,
    title: 'Select & Collaborate',
    description: 'Choose your creator, secure payment in escrow, and collaborate using built-in chat.',
  },
  {
    icon: CheckCircle,
    title: 'Approve Content',
    description: 'Review and approve content before it goes live, request revisions if needed.',
  },
  {
    icon: DollarSign,
    title: 'Release Payment',
    description: 'Once satisfied, payment is released to the creator and both parties exchange ratings.',
  },
];

const creatorSteps = [
  {
    icon: UserPlus,
    title: 'Build Your Portfolio',
    description: 'Create your profile, link social accounts, showcase work, and set your rates.',
  },
  {
    icon: Search,
    title: 'Browse Campaigns',
    description: 'Explore campaigns filtered by category, platform, compensation type, and more.',
  },
  {
    icon: Handshake,
    title: 'Apply with Pitch',
    description: 'Submit applications with your pitch, portfolio samples, and proposed rate.',
  },
  {
    icon: CheckCircle,
    title: 'Get Accepted',
    description: 'Receive notification when approved, review terms, and accept the collaboration.',
  },
  {
    icon: Rocket,
    title: 'Create & Deliver',
    description: 'Upload content drafts for approval, make revisions, then post and share proof.',
  },
  {
    icon: DollarSign,
    title: 'Get Paid',
    description: 'Payment auto-releases after verification. Withdraw to your bank or PayPal.',
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            How it works
          </h2>
          <p className="text-lg text-muted-foreground">
            Simple steps to launch successful campaigns or start earning as a creator.
          </p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="brands" className="max-w-6xl mx-auto">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
            <TabsTrigger value="brands">For Brands</TabsTrigger>
            <TabsTrigger value="creators">For Creators</TabsTrigger>
          </TabsList>

          <TabsContent value="brands">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {brandSteps.map((step, index) => (
                <Card key={step.title} className="relative">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="relative">
                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 text-white font-bold text-lg">
                          {index + 1}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <step.icon className="w-5 h-5 text-purple-600" />
                          <h3 className="font-semibold">{step.title}</h3>
                        </div>
                        <p className="text-sm text-muted-foreground">{step.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="creators">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {creatorSteps.map((step, index) => (
                <Card key={step.title} className="relative">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="relative">
                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 text-white font-bold text-lg">
                          {index + 1}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <step.icon className="w-5 h-5 text-purple-600" />
                          <h3 className="font-semibold">{step.title}</h3>
                        </div>
                        <p className="text-sm text-muted-foreground">{step.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
