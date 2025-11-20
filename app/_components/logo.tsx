import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { cn } from '@/app/_lib/utils';

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const sizeMap = {
  sm: { icon: 'w-5 h-5', text: 'text-lg' },
  md: { icon: 'w-6 h-6', text: 'text-xl' },
  lg: { icon: 'w-8 h-8', text: 'text-2xl' },
};

export function Logo({ className, showText = true, size = 'md' }: LogoProps) {
  const sizes = sizeMap[size];

  return (
    <Link href="/" className={cn('flex items-center gap-2 font-bold', className)}>
      <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
        <Sparkles className={cn('fill-current', sizes.icon)} />
      </div>
      {showText && <span className={cn('text-foreground tracking-tight', sizes.text)}>CreatorConnect</span>}
    </Link>
  );
}
