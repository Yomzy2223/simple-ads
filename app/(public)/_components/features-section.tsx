import {
  Search,
  MessageSquare,
  Shield,
  BarChart3,
  Zap,
  CheckCircle,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const features = [
  {
    icon: Search,
    title: 'Smart Marketplace',
    description: 'Find the perfect match with advanced filters for niche, audience size, engagement rate, and location.',
    color: 'from-purple-600 to-purple-500',
  },
  {
    icon: MessageSquare,
    title: 'Built-in Messaging',
    description: 'Communicate seamlessly with real-time chat, file sharing, and collaboration tools.',
    color: 'from-pink-600 to-pink-500',
  },
  {
    icon: Shield,
    title: 'Secure Escrow',
    description: 'Protected payments held in escrow until content is delivered and approved.',
    color: 'from-blue-600 to-blue-500',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description: 'Track campaign performance with detailed metrics and engagement insights.',
    color: 'from-green-600 to-green-500',
  },
  {
    icon: Zap,
    title: 'Automated Workflow',
    description: 'Auto-generated task checklists and reminders keep everyone on track.',
    color: 'from-orange-600 to-orange-500',
  },
  {
    icon: CheckCircle,
    title: 'Content Approval',
    description: 'Review and approve content before it goes live with revision requests.',
    color: 'from-indigo-600 to-indigo-500',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Everything you need to succeed
          </h2>
          <p className="text-lg text-muted-foreground">
            Powerful features that make influencer marketing simple, secure, and effective.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature) => (
            <Card key={feature.title} className="border-2 hover:border-primary/50 transition-colors">
              <CardContent className="p-6">
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${feature.color} mb-4`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
