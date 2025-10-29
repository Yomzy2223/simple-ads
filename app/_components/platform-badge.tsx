import { Badge } from '@/components/ui/badge';
import { Instagram, Youtube, Music, Twitter } from 'lucide-react';
import { Platform } from '@/app/_lib/types';
import { cn } from '@/app/_lib/utils';

interface PlatformBadgeProps {
  platform: Platform;
  className?: string;
  showIcon?: boolean;
}

const platformConfig: Record<Platform, { icon: typeof Instagram; label: string; gradient: string }> = {
  instagram: {
    icon: Instagram,
    label: 'Instagram',
    gradient: 'from-purple-600 to-pink-600',
  },
  tiktok: {
    icon: Music,
    label: 'TikTok',
    gradient: 'from-black to-cyan-500',
  },
  youtube: {
    icon: Youtube,
    label: 'YouTube',
    gradient: 'from-red-600 to-red-700',
  },
  twitter: {
    icon: Twitter,
    label: 'Twitter',
    gradient: 'from-blue-400 to-blue-600',
  },
};

export function PlatformBadge({ platform, className, showIcon = true }: PlatformBadgeProps) {
  const config = platformConfig[platform];
  const Icon = config.icon;

  return (
    <Badge variant="secondary" className={cn('gap-1.5', className)}>
      {showIcon && <Icon className="w-3 h-3" />}
      <span>{config.label}</span>
    </Badge>
  );
}

export function PlatformIcon({ platform, className }: { platform: Platform; className?: string }) {
  const config = platformConfig[platform];
  const Icon = config.icon;

  return (
    <div className={cn('rounded-full bg-gradient-to-br p-1.5', config.gradient, className)}>
      <Icon className="w-4 h-4 text-white" />
    </div>
  );
}
