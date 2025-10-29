import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Marketing Director at Glossier',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    content: 'CreatorConnect transformed how we run influencer campaigns. The escrow system gives us peace of mind, and the quality of creators is outstanding.',
    rating: 5,
  },
  {
    name: 'Jessica Williams',
    role: 'Beauty Content Creator',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica',
    content: "I've doubled my income since joining. The platform makes it easy to find brands I love, and I always get paid on time. Highly recommend!",
    rating: 5,
  },
  {
    name: 'Alex Martinez',
    role: 'Founder of TechFlow',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    content: "Best ROI we've seen from any influencer marketing platform. The analytics and campaign management tools are top-notch.",
    rating: 5,
  },
  {
    name: 'Tom Anderson',
    role: 'Tech YouTuber',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Tom',
    content: 'Finally, a platform that treats creators professionally. Clear expectations, fair payments, and brands that respect our creative process.',
    rating: 5,
  },
  {
    name: 'Emma Davis',
    role: 'CMO at FitFusion',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
    content: "The built-in messaging and content approval workflow saves us hours every week. Couldn't imagine running campaigns without it now.",
    rating: 5,
  },
  {
    name: 'Sophia Martinez',
    role: 'Fitness Influencer',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sophia',
    content: "Love the transparency and professionalism. Every brand I've worked with has been amazing, and the payment system is seamless.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Loved by brands and creators
          </h2>
          <p className="text-lg text-muted-foreground">
            Join thousands of successful collaborations happening every day.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="border-2">
              <CardContent className="p-6">
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-muted-foreground mb-6">{testimonial.content}</p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-sm">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
