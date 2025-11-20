import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, TrendingUp, Users, ShieldCheck } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32 lg:py-40">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary/20 opacity-20 blur-[100px]" />
      
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span className="text-sm font-medium text-primary">
              The #1 Platform for Professional Creators
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
            Scale Your Influence with
            <br />
            <span className="text-primary">Enterprise-Grade</span> Tools
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            Connect with world-class brands, manage campaigns efficiently, and get paid securely. The all-in-one workspace for modern creator marketing.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            <Button asChild size="lg" className="w-full sm:w-auto h-12 px-8 text-base shadow-lg shadow-primary/20">
              <Link href="/auth/register?role=brand">
                Start as a Brand
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto h-12 px-8 text-base bg-background/50 backdrop-blur-sm">
              <Link href="/auth/register?role=creator">
                Join as Creator
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto border-t pt-12 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-400">
            <div className="flex flex-col items-center p-4">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-5 h-5 text-primary" />
                <span className="text-3xl font-bold tracking-tight">20K+</span>
              </div>
              <p className="text-sm text-muted-foreground font-medium">Vetted Creators</p>
            </div>
            <div className="flex flex-col items-center p-4 border-t md:border-t-0 md:border-l border-border/50">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                <span className="text-3xl font-bold tracking-tight">$50M+</span>
              </div>
              <p className="text-sm text-muted-foreground font-medium">Creator Earnings</p>
            </div>
            <div className="flex flex-col items-center p-4 border-t md:border-t-0 md:border-l border-border/50">
              <div className="flex items-center gap-2 mb-2">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span className="text-3xl font-bold tracking-tight">100%</span>
              </div>
              <p className="text-sm text-muted-foreground font-medium">Secure Payments</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
